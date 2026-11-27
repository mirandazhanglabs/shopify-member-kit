# Paired member product

Use two Shopify products: a regular product and a member bundle product. The member bundle has its **own variant prices**. Both products use the same product template and the **Paired member product** block. The block maps variants by two merchant-configured option names and equal option values, not by variant order or SKU text. Signed-in customers with the configured `member` tag navigate to the matching bundle variant. Other visitors navigate to the regular product. The member price shown on the regular page comes directly from the member bundle variant.

## Install

1. Build the member product with Shopify Bundles. Match every regular variant to the same original inventory item, then pair each bundle with the correct accessory variant. Verify the actual InventoryItem references; equal SKU text alone is insufficient.
2. Give each bundle parent variant its merchant-controlled member price. Make the product available to the Online Store in the intended visibility state. In the shared template's block, select the regular product and enter the member bundle's handle from its URL (for example, `member-mattress`). Set each product's option names separately. For example, the regular product may use `Bedding size` and `Firmness`, while the member product uses `Size` and `Firmness`. The member product must resolve through Shopify's `all_products` lookup; verify this with an Unlisted product in the target store.
3. Add the block to the shared product template. Test every option combination, missing and sold-out variants, signed-in and signed-out navigation, back navigation, and login return.
4. Install and verify a checkout-side member eligibility guard **before offering the member product publicly**. Test direct product URLs, direct cart requests, saved carts, checkout after logout, accelerated checkout, and unauthorized customers. Theme navigation is only a convenience.
5. For a time-limited pillow gift, configure a separate native Buy X Get Y discount with the regular and member *parent* variants as X and the correct retail pillow or two-pillow bundle as Y. Native BXGY discounts a qualifying Y item already in the cart. Automatic add/remove requires a separate cart integration and real-cart verification. Do not promise automatic gifting from this block.
6. If a global percentage promotion also applies, verify its combinations and actual checkout price separately. For fictional $1,000 regular and $800 member prices with a verified 15% order discount, estimates are $850 and $680; the block itself displays the parent variant prices, not those promotion estimates.

## Release gate

Do not call the system access-controlled or production-ready until checkout eligibility, actual inventory decrement, cancellation/return restock, multi-location behavior, BXGY quantity changes, and concurrent sellout have been verified for the target store. This repository does not include a Shopify Functions checkout guard or automatic gift-cart controller.
