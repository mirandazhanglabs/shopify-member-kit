# Shopify Member Kit

![mirandazhanglabs cat logo](assets/mirandazhanglabs-logo.png)

Two independent, open-source Shopify membership storefront modules. All example products and prices are fictional. No store credentials, customer records, theme backups, or store-specific brand assets are included. The cat logo above was supplied for this open-source project.

## Choose a module

| Module | Price source | Inventory | Checkout discount |
| --- | --- | --- | --- |
| `tag-member-price` | Regular variant price and a configured percentage estimate | Same product and variant | Shopify native customer-segment automatic order discount |
| `paired-member-product` | Separate member bundle variant price | Shopify Bundles components reference the same underlying inventory items | Member product price; optional separate native promotion |

Both modules are theme app blocks. They can be placed on an Online Store 2.0 product template that supports app blocks. Install one or both blocks as needed. These blocks are display and navigation components; Shopify remains the authority for checkout prices and inventory.

## What “plug in” means

The source is ready to place in a Shopify theme app extension. A merchant still needs to install the app, add a block in the theme editor, connect products, and configure Shopify Forms, discounts, and bundles. Shopify does not allow a theme block to create an Admin discount or enforce member eligibility at checkout. The paired-product module must **not** be described or deployed as access-controlled member pricing until a checkout-side guard has been installed and tested. On non-Plus stores, a custom app using Shopify Functions is not an available path; a compatible public App Store app or another verified checkout enforcement mechanism is required.

See each module's README for setup and acceptance checks. `npm test` runs pure logic tests. The storefront code has not been published to the Shopify App Store.

## Development-store verification

Both blocks installed through Shopify CLI and rendered on a development store's Horizon product template. With fictional products, the paired block displayed AUD 1,000 and AUD 800 for matching variants; switching to Queen / Firm kept the expected mapping. A signed-out direct visit to the Unlisted member product redirected to the matching regular variant. The tag block displayed its visitor membership message. The theme editor and storefront were checked after saving settings.

This smoke test used a separate member product, not a Shopify Bundle, and did not place an order. It does not verify a native customer-segment discount, member login, shared component inventory, gifts, or checkout eligibility. Complete the release checks in the module guides for each target store.

## Extension packaging

Create a Shopify app with the official CLI (`shopify app init`). From this repository run `npm run install:extension -- <path-to-shopify-app>`; the installer copies both blocks into `extensions/shopify-member-kit` and refuses to overwrite an existing extension. Run `shopify app dev` from the app directory against a development store before deployment. Shopify requires merchants to add blocks to compatible product templates in the theme editor after installation.

No code here writes to a store. Copying these files does not change any live theme.

## License

MIT; see [LICENSE](LICENSE).
