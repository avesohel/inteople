/*
 * Keeps deploy previews and branch deploys (name--site.netlify.app) out of
 * search results. Done here because the site has no build step.
 */
if (/--[^.]+\.netlify\.app$/.test(location.hostname)) {
  const meta = document.createElement("meta");
  meta.name = "robots";
  meta.content = "noindex";
  document.head.append(meta);
}
