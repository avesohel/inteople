import { getDeployStore, getStore } from "@netlify/blobs";

/**
 * Blobs stores are private: only functions (and the site owner) can read them.
 * Deploy previews and local dev get their own store, so test applications
 * never mix with real ones.
 */
export function applicationStore(context) {
  const options = { name: "careers-2027", consistency: "strong" };
  return context?.deploy?.context === "production"
    ? getStore(options)
    : getDeployStore(options);
}
