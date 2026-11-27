'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { installExtension } = require('../scripts/install-extension.cjs');

test('installs into a Shopify CLI app and refuses to overwrite', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'member-kit-install-'));
  try {
    fs.writeFileSync(path.join(root, 'shopify.app.toml'), 'name = "fixture"\n');
    const target = installExtension(root);
    assert.equal(fs.existsSync(path.join(target, 'blocks', 'tag-member-price.liquid')), true);
    assert.equal(fs.existsSync(path.join(target, 'blocks', 'paired-member-product.liquid')), true);
    assert.throws(() => installExtension(root), /no files were overwritten/);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('rejects an unrelated directory before writing', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'member-kit-nonapp-'));
  try {
    assert.throws(() => installExtension(root), /No shopify.app.toml/);
    assert.equal(fs.existsSync(path.join(root, 'extensions')), false);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
