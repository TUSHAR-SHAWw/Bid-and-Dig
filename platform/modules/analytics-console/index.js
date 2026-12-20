/* module: analytics-console - copy this file as a template for a real analytics SDK (GameAnalytics, Firebase...). */
Platform.register({
  id: 'analytics-console', name: 'Console analytics', priority: 0,
  provides: { on: { track(name, params) { try { console.log('[track]', name, JSON.stringify(params)); } catch (e) {} } } }
});
