import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Toutes les pages sont pré-rendues au build : elles sont servies depuis les fichiers statiques,
// sans démarrer Next.js (interception du cache). Seules les routes /api/* exécutent le serveur.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
