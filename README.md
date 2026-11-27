# Shopify Member Kit

![mirandazhanglabs cat logo](assets/mirandazhanglabs-logo.png)

Two independent, open-source Shopify membership storefront modules. All example products and prices are fictional. No store credentials, customer records, theme backups, or brand assets are included.

## Choose a module

| Module | Price source | Inventory | Checkout discount |
| --- | --- | --- | --- |
| `tag-member-price` | Regular variant price and a configured percentage estimate | Same product and variant | Shopify native customer-segment automatic order discount |
| `paired-member-product` | Separate member bundle variant price | Shopify Bundles components reference the same underlying inventory items | Member product price; optional separate native promotion |

Both modules are theme app blocks. They can be placed on an Online Store 2.0 product template that supports app blocks. Install one or both blocks as needed. These blocks are display and navigation components; Shopify remains the authority for checkout prices and inventory.

## What “plug in” means

The source is ready to place in a Shopify theme app extension. A merchant still needs to install the app, add a block in the theme editor, connect products, and configure Shopify Forms, discounts, and bundles. Shopify does not allow a theme block to create an Admin discount or enforce member eligibility at checkout. The paired-product module must **not** be described or deployed as access-controlled member pricing until a checkout-side guard has been installed and tested. On non-Plus stores, a custom app using Shopify Functions is not an available path; a compatible public App Store app or another verified checkout enforcement mechanism is required.

See each module's README for setup and acceptance checks. `npm test` runs pure logic tests. The storefront code has not been run as a standalone public app or published to the Shopify App Store.

## Extension packaging

Create a Shopify app with the official CLI (`shopify app init`), add a theme app extension (`shopify app generate extension`), and copy this repository's `extension/` contents into the generated extension directory. The two block files are independent. Run `shopify app dev` against a development store before deployment. Shopify requires merchants to add blocks to compatible product templates in the theme editor after installation.

No code here writes to a store. Copying these files does not change any live theme.

## License

MIT; see [LICENSE](LICENSE).
