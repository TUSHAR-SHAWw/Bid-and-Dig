/* Bid and Dig - platform core.
   The ONLY thing the game talks to is `window.Platform`. Platform SDKs live in
   platform/modules/<id>/ and plug in through Platform.register(). If a module is
   missing, fails to detect its environment, or throws during init, it is skipped and
   the game runs on the built-in fallbacks (localStorage, no ads, no-op hooks).

   Module contract:
     Platform.register({
       id, name, priority (higher wins an exclusive capability), timeoutMs,
       detect(ctx) -> bool                  optional; false = skip silently
       init(ctx)   -> Promise               optional; reject = skip
       provides: {
         storage: {get(key)->string|null|Promise, set(key,val), remove(key)},
         ads:     {midgame(ctx,placement)->Promise<'shown'|'unavailable'|'error'>,
                   rewarded(ctx,placement)->Promise<'rewarded'|'dismissed'|'unavailable'|'error'>,
                   rewardedReady?()->bool},
         exit:    {exit()},
         on:      {loadingStart, loadingStop, gameplay(bool), happytime, track(name,params)}  // fan-out to ALL modules
       }
     })
   ctx: {config, adStarted(), adEnded(), setMuted(bool), pause(), resume(), backPressed(), log(...)} */
(function (g) {
  'use strict';
  const DEFAULTS = {
    debug: false,
    ads: { midgameCooldownMs: 0, firstAdGraceMs: 0, timeoutMs: 180000,
           placements: { nextUnit: true, toHq: true, xray: true } },
    android: {}, crazygames: {}
  };
  function merge(a, b) {
    for (const k in b) { if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k])) a[k] = merge(a[k] && typeof a[k] === 'object' ? a[k] : {}, b[k]); else a[k] = b[k]; }
    return a;
  }
  const config = merge(JSON.parse(JSON.stringify(DEFAULTS)), g.PLATFORM_CONFIG || {});
  const log = (...a) => { if (config.debug) try { console.log('[Platform]', ...a); } catch (e) {} };
  const warn = (...a) => { try { console.warn('[Platform]', ...a); } catch (e) {} };
  const safe = (fn, ...a) => { try { return fn(...a); } catch (e) { warn('adapter error', e && e.message); } };
  const withTimeout = (p, ms, tag) => new Promise((res, rej) => {
    const t = setTimeout(() => rej(new Error((tag || 'op') + ' timed out')), ms);
    Promise.resolve(p).then(v => { clearTimeout(t); res(v); }, e => { clearTimeout(t); rej(e); });
  });

  const registered = [], active = [], listeners = {};
  let initP = null, ready = false, adDepth = 0, hostMuted = false, lastAdAt = 0;
  const P = { version: 1, config, ready: false, debugLog: log };

  /* ---------- events: 'ready' 'pause' 'resume' 'audio' ---------- */
  P.on = (ev, fn) => { (listeners[ev] = listeners[ev] || []).push(fn); return () => { listeners[ev] = (listeners[ev] || []).filter(f => f !== fn); }; };
  const emit = (ev, a) => (listeners[ev] || []).slice().forEach(f => safe(f, a));

  /* ---------- state the game reads ---------- */
  Object.defineProperty(P, 'adActive', { get: () => adDepth > 0 });
  Object.defineProperty(P, 'audioMuted', { get: () => adDepth > 0 || hostMuted });

  const ctx = {
    config, log,
    adStarted() { adDepth++; emit('audio'); emit('adstart'); },
    adEnded() { if (adDepth > 0) adDepth--; if (!adDepth) { lastAdAt = Date.now(); emit('adend'); } emit('audio'); },
    setMuted(m) { m = !!m; if (m !== hostMuted) { hostMuted = m; emit('audio'); } },
    pause() { emit('pause'); }, resume() { emit('resume'); },
    backPressed() { return P.backPressed(); }
  };

  /* ---------- registry ---------- */
  P.register = function (def) {
    if (!def || !def.id) return;
    if (registered.some(m => m.id === def.id)) return;
    registered.push(def); log('registered', def.id);
  };
  const byPriority = () => active.slice().sort((a, b) => (b.priority || 0) - (a.priority || 0));
  const pick = cap => byPriority().find(m => m.provides && m.provides[cap]);
  const fan = (hook, ...a) => active.forEach(m => { const h = m.provides && m.provides.on && m.provides.on[hook]; if (h) safe(h.bind(m.provides.on), ...a); });
  P.modules = () => active.map(m => m.id);
  P.has = cap => !!pick(cap);

  /* ---------- storage (synchronous API, hydrated during init) ---------- */
  const cache = {};
  const ls = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }, del: k => { try { localStorage.removeItem(k); } catch (e) {} } };
  P.storage = {
    getItem(k) { return k in cache ? cache[k] : ls.get(k); },
    setItem(k, v) { v = String(v); cache[k] = v; ls.set(k, v); const m = pick('storage'); if (m) safe(() => Promise.resolve(m.provides.storage.set(k, v)).catch(e => warn('storage set', e && e.message))); },
    removeItem(k) { delete cache[k]; ls.del(k); const m = pick('storage'); if (m) safe(() => Promise.resolve(m.provides.storage.remove(k)).catch(() => {})); }
  };
  async function hydrate(keys) {
    const m = pick('storage'); if (!m) return;
    for (const k of keys || []) {
      try {
        const v = await withTimeout(m.provides.storage.get(k), 4000, 'storage.get');
        if (v !== null && v !== undefined) { cache[k] = String(v); ls.set(k, String(v)); }
        else { const local = ls.get(k); if (local !== null) { cache[k] = local; safe(() => m.provides.storage.set(k, local)); } } // migrate local -> platform
      } catch (e) { warn('hydrate failed for', k, e && e.message); }
    }
  }

  /* ---------- loading / gameplay / happytime / track ---------- */
  let loadQ = [];
  P.loading = {
    start() { ready ? fan('loadingStart') : loadQ.push('loadingStart'); },
    stop() { ready ? fan('loadingStop') : loadQ.push('loadingStop'); }
  };
  let gpWant = false, gpSusp = false, gpState = false;
  const gpApply = () => { const eff = gpWant && !gpSusp && ready; if (eff !== gpState) { gpState = eff; fan('gameplay', eff); } };
  P.gameplay = {
    set(b) { gpWant = !!b; gpApply(); },
    suspended(b) { gpSusp = !!b; gpApply(); }   // modal open / portrait / etc.
  };
  P.happytime = () => fan('happytime');
  P.track = (name, params) => fan('track', name, params || {});

  /* ---------- ads ---------- */
  const placementOn = p => config.ads.placements[p] !== false;
  function runAd(kind, placement) {
    const m = pick('ads');
    if (!m || !m.provides.ads[kind]) return Promise.resolve('unavailable');
    if (adDepth > 0) return Promise.resolve('unavailable');
    return withTimeout(Promise.resolve(m.provides.ads[kind](ctx, placement)), config.ads.timeoutMs, 'ad')
      .catch(e => { warn('ad failed', e && e.message); return 'error'; })
      .then(r => { while (adDepth > 0) ctx.adEnded(); return r; }); // never leave the game muted/paused
  }
  P.ads = {
    midgameReady(placement) { return ready && !!pick('ads') && placementOn(placement) && Date.now() - lastAdAt >= config.ads.midgameCooldownMs; },
    showMidgame(placement) {
      if (!P.ads.midgameReady(placement)) return Promise.resolve(false);
      lastAdAt = Date.now(); // count the attempt so a failing network can't spam requests
      return runAd('midgame', placement).then(r => r === 'shown');
    },
    rewardedAvailable(placement) {
      const m = pick('ads'); if (!ready || !m || !m.provides.ads.rewarded || !placementOn(placement || 'xray')) return false;
      const f = m.provides.ads.rewardedReady; return f ? !!safe(f.bind(m.provides.ads)) : true;
    },
    showRewarded(placement) { return runAd('rewarded', placement); }   // 'rewarded' | 'dismissed' | 'unavailable' | 'error'
  };

  /* ---------- back button / exit ---------- */
  let backH = null;
  /* ad privacy choices (consent form). required() is false on targets without it. */
  P.privacy = {
    required() { const m = pick('privacy'); return !!(m && safe(() => m.provides.privacy.required())); },
    show() { const m = pick('privacy'); return m ? Promise.resolve(safe(() => m.provides.privacy.show())) : Promise.resolve(); }
  };
  P.back = { set(fn) { backH = fn; } };
  P.backPressed = function () {
    let handled = false; if (backH) handled = !!safe(backH);
    if (!handled) { const m = pick('exit'); if (m) safe(() => m.provides.exit.exit()); }
    return handled;
  };

  /* ---------- init ---------- */
  P.init = function (opts) {
    if (initP) return initP;
    opts = opts || {};
    initP = (async () => {
      const cands = registered.slice().sort((a, b) => (b.priority || 0) - (a.priority || 0));
      await Promise.all(cands.map(async m => {
        try {
          if (m.detect && !m.detect(ctx)) { log('skip (not this environment):', m.id); return; }
          if (m.init) await withTimeout(m.init(ctx), m.timeoutMs || 8000, m.id + '.init');
          active.push(m); log('active', m.id);
        } catch (e) { warn('module "' + m.id + '" disabled:', e && e.message); }
      }));
      await hydrate(opts.storageKeys);
      lastAdAt = Date.now() - Math.max(0, config.ads.midgameCooldownMs - config.ads.firstAdGraceMs);
      ready = true; P.ready = true;
      loadQ.forEach(h => fan(h)); loadQ = [];
      gpApply(); emit('ready');
      return P.modules();
    })().catch(e => { warn('init failed', e && e.message); ready = true; P.ready = true; return []; });
    return initP;
  };

  g.Platform = P;
})(window);
