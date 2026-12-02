const path = require('node:path');
const root = path.resolve(__dirname, '..');
const dotenv = require(path.join(root, 'apps/api/node_modules/dotenv'));
const result = dotenv.config({ path: path.join(root, '.env'), processEnv: {} });
if (result.error) throw result.error;
const values = result.parsed;
// Never send backend secrets to the Next.js process.
module.exports = { apps: [
  { name: 'akam-khazar-api', cwd: path.join(root, 'apps/api'), script: 'dist/index.js',
    instances: 1, autorestart: true, env: { ...values, NODE_ENV: 'production', API_HOST: '127.0.0.1', API_PORT: '4105' } },
  { name: 'akam-khazar-web', cwd: path.join(root, 'apps/web'), script: 'node_modules/next/dist/bin/next',
    args: 'start -H 127.0.0.1 -p 3200', instances: 1, autorestart: true,
    env: { NODE_ENV: 'production', API_INTERNAL_URL: 'http://127.0.0.1:4105', PORT: '3200' } }
]};
