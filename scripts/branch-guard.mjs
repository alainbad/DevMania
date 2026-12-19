// Only the production branch may be built for Cloudflare.
// Workers Builds sets WORKERS_CI_BRANCH on every build. A build of any other
// branch fails here, before anything is uploaded, so a branch push can never
// replace the live site. Local builds (no WORKERS_CI_BRANCH) are unaffected.
export const productionBranch = 'main';
const branch = process.env.WORKERS_CI_BRANCH;
if (branch && branch !== productionBranch) {
  console.error(`Stopped: "${branch}" is not ${productionBranch}. Only ${productionBranch} is built and deployed to dev-mania.com. Merge into ${productionBranch} to publish.`);
  process.exit(1);
}
