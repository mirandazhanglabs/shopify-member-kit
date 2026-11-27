'use strict';

const fs = require('node:fs');
const path = require('node:path');

function installExtension(appPath) {
  if (!appPath) throw new Error('Pass the path to a Shopify CLI app: npm run install:extension -- <app-path>');
  const root = path.resolve(appPath);
  if (!fs.statSync(root, { throwIfNoEntry: false })?.isDirectory()) throw new Error('App directory does not exist: ' + root);
  if (!fs.existsSync(path.join(root, 'shopify.app.toml'))) throw new Error('No shopify.app.toml found in: ' + root);
  const target = path.join(root, 'extensions', 'shopify-member-kit');
  if (fs.existsSync(target)) throw new Error('Extension already exists; no files were overwritten: ' + target);
  const source = path.join(__dirname, '..', 'extension');
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.cpSync(source, target, { recursive: true, errorOnExist: true, force: false });
  return target;
}

if (require.main === module) {
  try {
    const target = installExtension(process.argv[2]);
    process.stdout.write('Installed theme app extension at ' + target + '\nNext: run shopify app dev in the Shopify app directory.\n');
  } catch (error) {
    process.stderr.write(error.message + '\n');
    process.exitCode = 1;
  }
}

module.exports = { installExtension };
