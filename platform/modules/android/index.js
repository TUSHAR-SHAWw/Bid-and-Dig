/* module: android - Capacitor native adapter. Only active inside the installed app (Capacitor.isNativePlatform()).
   Plugins are reached through window.Capacitor.Plugins, so no bundler is needed. */
(function () {
  let Plug = {}, cfg = {}, adsOn = false, privacyNeeded = false;
  const TEST = { interstitial: 'ca-app-pub-3940256099942544/1033173712', rewarded: 'ca-app-pub-3940256099942544/5224354917' };
  const once = (plugin, ev, fn) => { let h; const p = plugin.addListener(ev, e => { try { h && h.remove && h.remove(); } catch (x) {} fn(e); }); Promise.resolve(p).then(x => { h = x; }); return p; };

  Platform.register({
    id: 'android', name: 'Android (Capacitor)', priority: 60, timeoutMs: 15000,
    detect() { const C = window.Capacitor; return !!(C && C.isNativePlatform && C.isNativePlatform() && C.getPlatform() === 'android'); },
    async init(ctx) {
      Plug = window.Capacitor.Plugins || {}; cfg = ctx.config.android || {};
      if (Plug.StatusBar) { try { await Plug.StatusBar.hide(); } catch (e) {} }
      if (Plug.App) {
        Plug.App.addListener('backButton', () => ctx.backPressed());
        Plug.App.addListener('appStateChange', s => (s && s.isActive ? ctx.resume() : ctx.pause()));
        Plug.App.addListener('pause', () => ctx.pause());
      }
      // Ads are optional: failure here must never block the game.
      (async () => {
        try {
          const A = Plug.AdMob; if (!A) return;
          try {   // Google UMP consent (needed for EU/UK users)
            let info = await A.requestConsentInfo();
            if (info && info.isConsentFormAvailable && info.status === 'REQUIRED') info = await A.showConsentForm();
            privacyNeeded = !!(info && info.privacyOptionsRequirementStatus === 'REQUIRED');
          } catch (e) { ctx.log('consent step failed', e && e.message); }
          await A.initialize({ initializeForTesting: !!cfg.testMode });
          adsOn = true; ctx.log('AdMob ready');
        } catch (e) { ctx.log('AdMob init failed', e && e.message); }
      })();
    },
    provides: {
      storage: {
        get: async k => { const r = await Plug.Preferences.get({ key: k }); return r ? r.value : null; },
        set: (k, v) => Plug.Preferences.set({ key: k, value: v }),
        remove: k => Plug.Preferences.remove({ key: k })
      },
      privacy: {
        required: () => privacyNeeded,
        show: () => Plug.AdMob.showPrivacyOptionsForm().catch(() => {})
      },
      exit: { exit: () => Plug.App && Plug.App.exitApp() },
      ads: {
        rewardedReady: () => adsOn && !!Plug.AdMob,
        midgame: (ctx) => new Promise(async res => {
          if (!adsOn) return res('unavailable');
          const A = Plug.AdMob, id = cfg.testMode ? TEST.interstitial : cfg.interstitialId;
          if (!id) return res('unavailable');
          try {
            await A.prepareInterstitial({ adId: id, isTesting: !!cfg.testMode });
            let done = false; const end = r => { if (done) return; done = true; ctx.adEnded(); res(r); };
            once(A, 'interstitialAdShowed', () => {}); 
            once(A, 'interstitialAdDismissed', () => end('shown'));
            once(A, 'interstitialAdFailedToShow', () => end('error'));
            ctx.adStarted();
            await A.showInterstitial();
          } catch (e) { res('unavailable'); }
        }),
        rewarded: (ctx) => new Promise(async res => {
          if (!adsOn) return res('unavailable');
          const A = Plug.AdMob, id = cfg.testMode ? TEST.rewarded : cfg.rewardedId;
          if (!id) return res('unavailable');
          try {
            await A.prepareRewardVideoAd({ adId: id, isTesting: !!cfg.testMode });
          } catch (e) { return res('unavailable'); }
          let earned = false, done = false; const end = r => { if (done) return; done = true; ctx.adEnded(); res(r); };
          once(A, 'onRewardedVideoAdReward', () => { earned = true; });
          once(A, 'onRewardedVideoAdDismissed', () => end(earned ? 'rewarded' : 'dismissed'));
          once(A, 'onRewardedVideoAdFailedToShow', () => end('error'));
          ctx.adStarted();
          // resolves when the reward is earned, rejects if closed early or if showing fails
          try { await A.showRewardVideoAd(); earned = true; }
          catch (e) { end(e && e.code === 'REWARDED_AD_CANCELLED' ? 'dismissed' : 'error'); }
        })
      }
    }
  });
})();
