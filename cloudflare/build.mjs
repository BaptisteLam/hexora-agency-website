// Commande de build unique (npm run build) :
// - sur Netlify et en local : next build, comme avant ;
// - sur Cloudflare Workers Builds (WORKERS_CI=1) ou avec --cloudflare : next build + adaptateur OpenNext,
//   puis copie des pages pré-rendues dans les fichiers statiques, pour que la commande de déploiement
//   par défaut de Cloudflare (npx wrangler deploy) suffise.
// Seule la branche de production (main) peut être indexée : les previews restent en noindex.
import { spawnSync } from "node:child_process";

// OpenNext relance lui-même npm run build : HEXORA_NEXT_ONLY évite la boucle.
const cloudflare =
  !process.env.HEXORA_NEXT_ONLY && (process.env.WORKERS_CI === "1" || process.argv.includes("--cloudflare"));

function run(args, env = process.env) {
  const { status } = spawnSync("npx", args, { stdio: "inherit", env });
  if (status !== 0) process.exit(status ?? 1);
}

if (!cloudflare) {
  run(["next", "build"]);
  process.exit(0);
}

const branch = process.env.WORKERS_CI_BRANCH;
const env = { ...process.env, HEXORA_NEXT_ONLY: "1" };
env.NEXT_PUBLIC_SITE_URL ||= "https://www.hexora.agency";
// Comme la production Netlify : main est indexable par défaut, les autres branches jamais.
if (branch === "main") env.NEXT_PUBLIC_SITE_INDEXABLE ||= "true";
else if (branch) env.NEXT_PUBLIC_SITE_INDEXABLE = "false";

console.log(`Build Cloudflare : branche ${branch ?? "locale"}, indexable=${env.NEXT_PUBLIC_SITE_INDEXABLE ?? "false"}.`);
run(["opennextjs-cloudflare", "build"], env);
run(["opennextjs-cloudflare", "populateCache", "local"], env);
