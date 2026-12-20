/* module: web - baseline browser behaviour. Safe to include in every target. */
Platform.register({
  id: 'web', name: 'Plain web', priority: 0,
  init(ctx) {
    document.addEventListener('visibilitychange', () => (document.hidden ? ctx.pause() : ctx.resume()));
    window.addEventListener('pagehide', () => ctx.pause());
  }
});
