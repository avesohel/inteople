/* Remember campaign tags for the visit, so they survive moving between pages. */
const KEYS = ["utm_source", "utm_medium", "utm_campaign"];
const STORE = "careersUtm";

export function campaignTags() {
  const query = new URLSearchParams(location.search);
  const fromUrl = Object.fromEntries(
    KEYS.filter((k) => query.get(k)).map((k) => [k, query.get(k).slice(0, 100)])
  );
  try {
    if (Object.keys(fromUrl).length)
      sessionStorage.setItem(STORE, JSON.stringify(fromUrl));
    return JSON.parse(sessionStorage.getItem(STORE)) || fromUrl;
  } catch {
    return fromUrl; // Storage can be blocked; the URL still works.
  }
}
