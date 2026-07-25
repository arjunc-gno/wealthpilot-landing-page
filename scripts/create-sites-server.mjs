import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';

await mkdir('dist/server', { recursive: true });
await mkdir('dist/.openai', { recursive: true });
await mkdir('dist/net-worth-tracker', { recursive: true });
await copyFile('.openai/hosting.json', 'dist/.openai/hosting.json');

const indexHtml = await readFile('dist/index.html', 'utf8');
const starterHtml = indexHtml
  .replace(
    '<title>WealthPilot — Your Personal Net Worth Tracker</title>',
    '<title>GnosisWorks Net Worth Starter Kit — Free Private Net Worth Tracker</title>',
  )
  .replace(
    'A private, local-first net worth dashboard for tracking assets, debts, goals, and monthly progress without bank sync or cloud storage.',
    'A free local-first net worth starter kit for seeing your private net worth number, monthly trend, and backup-ready path into WealthPilot.',
  )
  .replace(
    '<meta property="og:title" content="WealthPilot — Your Personal Net Worth Tracker" />',
    '<meta property="og:title" content="GnosisWorks Net Worth Starter Kit — Free Private Net Worth Tracker" />',
  )
  .replace(
    'Track your net worth privately with a local-first monthly review dashboard. No login, no Plaid, no cloud database.',
    'See your net worth privately in 15 minutes with a free local-first Starter Kit. No login, no bank sync, no cloud database.',
  )
  .replace(
    '<meta property="og:image" content="/images/wealthpilot-cover.png" />',
    '<meta property="og:image" content="/images/networth-starter-app.png" />',
  );

await writeFile('dist/net-worth-tracker/index.html', starterHtml);

await writeFile(
  'dist/server/index.js',
  `export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const assetResponse = await env.ASSETS.fetch(request);

    if (assetResponse.status !== 404) {
      return assetResponse;
    }

    url.pathname = '/index.html';
    return env.ASSETS.fetch(new Request(url, request));
  },
};
`,
);
