'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const kit = require('../extension/assets/member-kit.js');

const regular = {
  options: ['Bedding size', 'Firmness'],
  variants: [
    { id: 101, options: ['Single', 'Soft'], price: 100000, available: true },
    { id: 102, options: ['Queen', 'Medium'], price: 150000, available: true }
  ]
};
const member = {
  options: ['Firmness', 'Size'],
  variants: [
    { id: 202, options: ['Medium', 'Queen'], price: 120000, available: true },
    { id: 201, options: ['Soft', 'Single'], price: 80000, available: true }
  ]
};

test('maps unique variants when option and variant order differ', () => {
  assert.equal(kit.mapVariant(regular, member, 102, 'Bedding size', 'Firmness', 'Size', 'Firmness').target.id, 202);
  assert.equal(kit.mapVariant(member, regular, 201, 'size', 'firmness', 'bedding size', 'firmness').target.id, 101);
});

test('fails closed on missing or duplicate mappings', () => {
  assert.equal(kit.mapVariant(regular, member, 101, 'Width', 'Firmness', 'Size', 'Firmness'), null);
  assert.equal(kit.mapVariant(regular, member, 999, 'Bedding size', 'Firmness', 'Size', 'Firmness'), null);
  assert.equal(kit.mapVariant(regular, { ...member, variants: [...member.variants, { ...member.variants[1], id: 203 }] }, 101, 'Bedding size', 'Firmness', 'Size', 'Firmness'), null);
});

test('calculates only valid percentage estimates', () => {
  assert.equal(kit.estimateMinor(10000, 20), 8000);
  assert.equal(kit.estimateMinor(9999, 20), 7999);
  assert.equal(kit.estimateMinor(10000, NaN), null);
  assert.equal(kit.estimateMinor(-1, 20), null);
});

test('formats Shopify subunits for two and zero decimal currencies', () => {
  assert.equal(kit.formatMinor(8000, 'USD', 'en-US'), '$80.00');
  assert.equal(kit.formatMinor(100000, 'JPY', 'ja-JP'), '￥1,000');
});

test('keeps target URLs on the same shop and preserves preview mode', () => {
  const win = { location: { href: 'https://shop.example/products/regular?variant=101&preview_theme_id=42' } };
  assert.equal(kit.productUrl('/products/member', 201, win), 'https://shop.example/products/member?variant=201&preview_theme_id=42');
  assert.equal(kit.productUrl('https://evil.example/member', 201, win), null);
});
