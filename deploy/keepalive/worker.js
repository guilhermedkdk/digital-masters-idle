// Wakes the free Render service before a player has to: Render puts it to sleep after 15 minutes
// without a request, and waking takes about a minute. Waiting on the fetch costs no Worker CPU.
export default {
  async scheduled(_event, env, ctx) {
    ctx.waitUntil(fetch(`${env.SITE}/api/health`, { headers: { accept: 'application/json' } }))
  },
}
