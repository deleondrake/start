// ── Everything you need to edit lives in this file. ──────────────────────
window.STORE = {
  brand: "Ember & Reed",
  tagline: "Incense, rolled like the old days.",
  supportEmail: "hello@example.com", // TODO: your support address
  currency: "USD",
  shippingNote: "Free tracked shipping over $35 · ships in 7–12 days",

  scents: [
    { id: "sandalwood", name: "Sandalwood", note: "warm, creamy, woody", color: "#b98a5e" },
    { id: "palo-santo", name: "Palo Santo", note: "bright, resinous, citrus", color: "#d9b77a" },
    { id: "lavender",   name: "Lavender",   note: "soft, floral, clean",     color: "#9c8fc4" },
    { id: "white-sage", name: "White Sage", note: "dry, herbal, grounding",  color: "#9db59a" },
  ],

  // Each bundle needs its own checkout link (Stripe Payment Link, Shopify
  // checkout permalink, etc). Leave "" and the buy button shows a notice.
  bundles: [
    { id: "1", packs: 1, price: 14.99, compareAt: 19.99, label: "1 pack",  sub: "20 sticks",              checkoutUrl: "" },
    { id: "3", packs: 3, price: 34.99, compareAt: 59.97, label: "3 packs", sub: "60 sticks · most popular", checkoutUrl: "", featured: true },
    { id: "6", packs: 6, price: 59.99, compareAt: 119.94, label: "6 packs", sub: "120 sticks · best value",  checkoutUrl: "" },
  ],
};
