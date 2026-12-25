// Where public/welcome/track.js counts visits. The token can only send, and
// every visitor's browser sees it. Empty (so nothing is counted) without it.
export const GET = () => {
  const token = process.env.POSTHOG_PROJECT_TOKEN?.trim();
  return Response.json(token ? { token, host: 'https://us.i.posthog.com' } : {});
};
