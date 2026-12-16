// Where the globe's live data comes from (handoff package, 15 Dec 2026).
// - watchtower: Watchtower's public feeds (CORS open). Used directly until the optional summary route exists.
// - threats: Watchtower's /api/globe-threats.json summary route. Not deployed yet, so it is off ('').
// - news: Perspective's /api/globe-news function. Not deployed yet, so it is off ('') and the globe shows the bundled
//   15 Dec 2026 snapshot labelled "Snapshot · <date>", never "Live".
// To switch one on, put its URL here, e.g. 'https://watchtower-web-rust.vercel.app/api/globe-threats.json'.
export const LIVE_CONFIG = {
  threats: '',
  watchtower: 'https://watchtower-web-rust.vercel.app',
  news: '',
};
