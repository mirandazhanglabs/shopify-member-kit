# Tag member price

The shopper joins through **Shopify Forms**, which adds the exact customer tag configured in the block (default: `member`). Create a customer segment from that tag and a native **automatic Amount off orders** percentage discount restricted to that segment. Set the same percentage in the block only after confirming the discount is active, has no minimum, and applies to the intended products. The block shows an *estimate* for the currently selected product variant. Shopify checkout decides the actual discount and shipping.

## Install

1. Install Shopify Forms. Create and activate a membership form, set the `member` customer tag, and place its form or destination page on the storefront.
2. Create a customer segment with `customer_tags CONTAINS 'member'`. Create a native automatic **Amount off orders** percentage discount for this segment. Confirm its dates, eligibility, exclusions, and discount combinations.
3. Install the app containing this theme extension. Add **Tag member price** to the product template. Set the same tag, percentage, and join URL. Enable the price estimate only when the Shopify discount is verified and current. Disable it when the rule changes or ends.
4. Test a tagged existing customer, an untagged customer, and a visitor through actual checkout. Include the first-order case: Shopify notes that a segment-specific discount can require an existing customer profile.

The storefront block never grants membership and never changes checkout totals. A customer account created by ordinary purchase is not automatically a member. The block intentionally makes no promise that sign-in is required for a segment discount; Shopify can recognize eligible existing customers during checkout.

For a $100 fictional variant and a verified 20% rule, the display estimate is $80 before shipping and any other checkout adjustments.
