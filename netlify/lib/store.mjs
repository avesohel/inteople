import { randomBytes } from "node:crypto";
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

/** A random key, created on first use and kept in the private store. */
export async function privateSecret(store, name) {
  const fresh = randomBytes(32).toString("hex");
  await store.set(`meta/${name}`, fresh, { onlyIfNew: true });
  return store.get(`meta/${name}`);
}
