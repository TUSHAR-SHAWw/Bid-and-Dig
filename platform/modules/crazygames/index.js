/* module: crazygames - CrazyGames HTML5 SDK v3 adapter.
   Only active when the SDK script loaded AND SDK.environment is 'crazygames' or 'local'.
   On any other host (itch, your own site, the Play Store wrapper) it is skipped and the game is unaffected. */
(function () {
  let SDK = null;
  const call = (fn) => { try { const r = fn(); if (r && r.catch) r.catch(() => {}); } catch (e) {} };
  Platform.register({
    id: 'crazygames', name: 'CrazyGames', priority: 50, timeoutMs: 10000,
    detect() { return !!(window.CrazyGames && window.CrazyGames.SDK); },
    async init(ctx) {
      SDK = window.CrazyGames.SDK;
      await SDK.init();
      if (SDK.environment !== 'crazygames' && SDK.environment !== 'local') throw new Error('SDK environment is "' + SDK.environment + '"');
      // CrazyGames asks games not to scroll the page with the wheel / arrow keys / space.
      window.addEventListener('wheel', e => e.preventDefault(), { passive: false });
      window.addEventListener('keydown', e => { if (['ArrowUp', 'ArrowDown', ' ', 'Space'].includes(e.key) || e.code === 'Space') e.preventDefault(); });
      // Optional: honour the portal's audio setting when the SDK exposes it (checked defensively).
      try {
        const st = SDK.game && SDK.game.settings;
        if (st && typeof st.muteAudio === 'boolean') ctx.setMuted(st.muteAudio);
        if (SDK.game && typeof SDK.game.addSettingsChangeListener === 'function')
          SDK.game.addSettingsChangeListener(s => ctx.setMuted(s && s.muteAudio));
      } catch (e) {}
    },
    provides: {
      storage: {   // CrazyGames data module: string values, synchronous API
        get: k => SDK.data.getItem(k),
        set: (k, v) => SDK.data.setItem(k, v),
        remove: k => SDK.data.removeItem(k)
      },
      ads: {
        midgame: (ctx, placement) => new Promise(res => {
          SDK.ad.requestAd('midgame', {
            adStarted: () => ctx.adStarted(),
            adFinished: () => { ctx.adEnded(); res('shown'); },
            adError: () => { ctx.adEnded(); res('unavailable'); }   // 'unfilled' etc. - just carry on
          });
        }),
        rewarded: (ctx, placement) => new Promise(res => {
          let started = false;
          SDK.ad.requestAd('rewarded', {
            adStarted: () => { started = true; ctx.adStarted(); },
            adFinished: () => { ctx.adEnded(); res('rewarded'); },
            adError: () => { if (started) ctx.adEnded(); res(started ? 'dismissed' : 'unavailable'); }
          });
        })
      },
      on: {
        loadingStart: () => call(() => SDK.game.loadingStart()),
        loadingStop: () => call(() => SDK.game.loadingStop()),
        gameplay: on => call(() => on ? SDK.game.gameplayStart() : SDK.game.gameplayStop()),
        happytime: () => call(() => SDK.game.happytime && SDK.game.happytime())
      }
    }
  });
})();
