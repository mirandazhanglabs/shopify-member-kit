(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root && root.document) api.start(root);
})(typeof window === 'undefined' ? null : window, function () {
  'use strict';

  function normal(value) {
    return String(value == null ? '' : value).trim().toLocaleLowerCase();
  }

  function optionIndex(product, name) {
    const matches = (product.options || []).map((value, index) => normal(value) === normal(name) ? index : -1).filter(index => index >= 0);
    return matches.length === 1 ? matches[0] : -1;
  }

  function mapVariant(source, target, sourceVariantId, sourceOptionA, sourceOptionB, targetOptionA, targetOptionB) {
    const sourceA = optionIndex(source, sourceOptionA);
    const sourceB = optionIndex(source, sourceOptionB);
    const targetA = optionIndex(target, targetOptionA);
    const targetB = optionIndex(target, targetOptionB);
    if ([sourceA, sourceB, targetA, targetB].includes(-1) || sourceA === sourceB || targetA === targetB) return null;
    const current = (source.variants || []).find(variant => String(variant.id) === String(sourceVariantId));
    if (!current) return null;
    const matches = (target.variants || []).filter(variant =>
      normal(variant.options[targetA]) === normal(current.options[sourceA]) &&
      normal(variant.options[targetB]) === normal(current.options[sourceB]));
    return matches.length === 1 ? { current, target: matches[0] } : null;
  }

  function estimateMinor(priceMinor, percent) {
    if (!Number.isSafeInteger(priceMinor) || priceMinor < 0 || !Number.isInteger(percent) || percent < 0 || percent > 100) return null;
    return Math.round(priceMinor * (100 - percent) / 100);
  }

  function formatMinor(priceMinor, currency, locale) {
    if (!Number.isSafeInteger(priceMinor) || !/^[A-Z]{3}$/.test(currency || '')) return '';
    try {
      // Shopify Liquid prices use two implied decimal places even for JPY/KRW.
      return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(priceMinor / 100);
    } catch (_) { return ''; }
  }

  function selectedId(variants, win) {
    const valid = id => (variants || []).some(variant => String(variant.id) === String(id));
    const inputs = win.document.querySelectorAll('form[action*="/cart/add"] [name="id"]');
    for (const input of inputs) if (valid(input.value)) return String(input.value);
    const urlId = new URL(win.location.href).searchParams.get('variant');
    if (valid(urlId)) return urlId;
    return variants && variants.length ? String(variants[0].id) : null;
  }

  function productUrl(path, variantId, win) {
    const target = new URL(path, win.location.href);
    const current = new URL(win.location.href);
    if (target.origin !== current.origin || target.pathname === current.pathname) return null;
    if (variantId) target.searchParams.set('variant', String(variantId));
    const preview = current.searchParams.get('preview_theme_id');
    if (preview) target.searchParams.set('preview_theme_id', preview);
    return target.href;
  }

  function putPrice(node, minor, currency, locale) {
    if (!node) return;
    const value = formatMinor(minor, currency, locale);
    node.textContent = value;
    node.hidden = !value;
  }

  function updateTag(block, win) {
    const output = block.querySelector('[data-member-kit-estimate]');
    const data = block.querySelector('[data-member-kit-variants]');
    if (!output || !data) return;
    let variants;
    try { variants = JSON.parse(data.textContent); } catch (_) { return; }
    const variant = variants.find(item => String(item.id) === selectedId(variants, win));
    const price = variant && variant.available ? estimateMinor(variant.price, Number(block.dataset.percent)) : null;
    putPrice(output, price, block.dataset.currency, win.navigator.language);
  }

  function updatePaired(block, win) {
    const data = block.querySelector('[data-member-kit-products]');
    if (!data) return;
    let pair;
    try { pair = JSON.parse(data.textContent); } catch (_) { return; }
    const regularPage = block.dataset.isRegularPage === 'true';
    const member = block.dataset.isMember === 'true';
    const source = regularPage ? pair.regular : pair.member;
    const target = regularPage ? pair.member : pair.regular;
    const id = selectedId(source.variants, win);
    const match = regularPage
      ? mapVariant(source, target, id, block.dataset.regularOptionA, block.dataset.regularOptionB, block.dataset.memberOptionA, block.dataset.memberOptionB)
      : mapVariant(source, target, id, block.dataset.memberOptionA, block.dataset.memberOptionB, block.dataset.regularOptionA, block.dataset.regularOptionB);
    const regular = regularPage ? match && match.current : match && match.target;
    const memberVariant = regularPage ? match && match.target : match && match.current;
    putPrice(block.querySelector('[data-member-kit-regular-price]'), regular && regular.available ? regular.price : null, block.dataset.currency, win.navigator.language);
    putPrice(block.querySelector('[data-member-kit-member-price]'), memberVariant && memberVariant.available ? memberVariant.price : null, block.dataset.currency, win.navigator.language);
    if (win.Shopify && win.Shopify.designMode) return;
    if (regularPage && member && memberVariant && memberVariant.available) {
      const url = productUrl(block.dataset.memberUrl, memberVariant.id, win);
      if (url) win.location.replace(url);
    } else if (!regularPage && !member) {
      const url = productUrl(block.dataset.regularUrl, regular && regular.id, win);
      if (url) win.location.replace(url);
    }
  }

  function start(win) {
    if (win.__memberKitStarted) return;
    win.__memberKitStarted = true;
    const init = () => {
      const update = () => {
        win.document.querySelectorAll('[data-member-kit-tag]').forEach(block => updateTag(block, win));
        win.document.querySelectorAll('[data-member-kit-paired]').forEach(block => updatePaired(block, win));
      };
      update();
      win.document.addEventListener('change', () => win.setTimeout(update, 0), true);
      win.addEventListener('popstate', update);
      win.addEventListener('pageshow', event => { if (event.persisted) win.location.reload(); });
      win.document.addEventListener('shopify:section:load', update);
    };
    if (win.document.readyState === 'loading') win.document.addEventListener('DOMContentLoaded', init, { once: true });
    else init();
  }

  return { normal, optionIndex, mapVariant, estimateMinor, formatMinor, selectedId, productUrl, start };
});
