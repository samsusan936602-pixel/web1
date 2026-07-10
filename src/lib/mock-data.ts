import type { Category, Product } from "./types";

export const categories: Category[] = [
  {
    id: "cat-entryway",
    slug: "entryway-objects",
    name: { en: "Entryway Objects" },
    description: {
      en: "Trays, dishes, and grounded pieces for keys, cards, and the first surface you meet at home."
    }
  },
  {
    id: "cat-tabletop",
    slug: "tabletop-vessels",
    name: { en: "Tabletop Vessels" },
    description: {
      en: "Small ceramic and glass forms for stems, shelves, console tables, and quiet centerpieces."
    }
  },
  {
    id: "cat-scent",
    slug: "scent-glow",
    name: { en: "Scent & Glow" },
    description: {
      en: "Candle holders, incense rests, and warm accents that soften the evening at home."
    }
  },
  {
    id: "cat-desk",
    slug: "desk-accents",
    name: { en: "Desk Accents" },
    description: {
      en: "Bookends, clips, mats, and compact accents for a calmer work surface."
    }
  }
];

export const products: Product[] = [
  {
    id: "prod-ceramic-landing-tray",
    slug: "ceramic-landing-tray",
    categorySlug: "entryway-objects",
    name: { en: "Ceramic Landing Tray" },
    summary: { en: "A shallow tray for the little things that come home with you." },
    description: {
      en: "A softly rounded ceramic tray for keys, rings, cards, and the small objects that deserve a visible place instead of a forgotten drawer."
    },
    details: [
      { en: "Hand-finished speckled glaze" },
      { en: "Low rim keeps daily objects visible" },
      { en: "Felted base protects wood and stone surfaces" }
    ],
    material: { en: "Speckled glazed ceramic with a felted underside" },
    dimensions: { en: "6.8 in diameter x 1.1 in high" },
    care: { en: "Wipe with a soft damp cloth and dry after use." },
    bestFor: { en: "Entry consoles, nightstands, dressers, and coffee tables" },
    giftNote: { en: "A graceful housewarming gift for someone who likes every surface to have a purpose." },
    family: { en: "ceramic trays" },
    price: { amount: 62, currency: "USD" },
    image: "/images/product-ceramic-landing-tray.png",
    palette: "#F0E8D8",
    isFeatured: true
  },
  {
    id: "prod-moss-glass-bud-vase",
    slug: "moss-glass-bud-vase",
    categorySlug: "tabletop-vessels",
    name: { en: "Moss Glass Bud Vase" },
    summary: { en: "A small green vessel for one stem, dried grass, or a shelf vignette." },
    description: {
      en: "Colored glass with a rounded lip and steady base, scaled for narrow shelves, bedside tables, and the quiet side of a dining table."
    },
    details: [
      { en: "Tinted glass with soft transparency" },
      { en: "Weighted base for single-stem arrangements" },
      { en: "Pairs well with ceramic trays and brass accents" }
    ],
    material: { en: "Moss-tinted glass with a polished rim" },
    dimensions: { en: "4.2 in diameter x 4.8 in high" },
    care: { en: "Hand wash with mild soap and avoid abrasive brushes." },
    bestFor: { en: "Single stems, dried grasses, shelves, and breakfast tables" },
    giftNote: { en: "Easy to give with a small bundle of dried stems or a handwritten note." },
    family: { en: "glass vases" },
    price: { amount: 46, currency: "USD" },
    image: "/images/product-moss-glass-bud-vase.png",
    palette: "#D8E7DF",
    isFeatured: true
  },
  {
    id: "prod-brass-taper-holder",
    slug: "brass-taper-holder",
    categorySlug: "scent-glow",
    name: { en: "Brass Taper Holder" },
    summary: { en: "A warm metal candle piece with a low, steady silhouette." },
    description: {
      en: "Brushed brass brings a quiet glow to dinners, windowsills, and bedside rituals without taking over the room."
    },
    details: [
      { en: "Brushed brass finish that patinas naturally" },
      { en: "Wide base for a steady burn" },
      { en: "Fits standard taper candles" }
    ],
    material: { en: "Brushed brass with a weighted base" },
    dimensions: { en: "3.9 in diameter x 4.6 in high" },
    care: { en: "Dust dry; polish lightly only when a brighter finish is preferred." },
    bestFor: { en: "Dining tables, mantels, windowsills, and bedside evenings" },
    giftNote: { en: "Pairs beautifully with a wrapped taper candle for a host gift." },
    family: { en: "candle holders" },
    price: { amount: 38, currency: "USD" },
    image: "/images/product-brass-taper-holder.png",
    palette: "#C99746"
  },
  {
    id: "prod-stone-incense-plinth",
    slug: "stone-incense-plinth",
    categorySlug: "scent-glow",
    name: { en: "Stone Incense Plinth" },
    summary: { en: "A carved stone rest for incense, matches, and evening pauses." },
    description: {
      en: "A compact stone plinth with a fine groove and brass insert, designed to sit neatly on trays, shelves, and bathroom counters."
    },
    details: [
      { en: "Honed stone surface with natural variation" },
      { en: "Removable brass incense insert" },
      { en: "Easy-wipe ash channel" }
    ],
    material: { en: "Honed natural stone with a brass incense insert" },
    dimensions: { en: "7.1 in long x 2.2 in wide x 1 in high" },
    care: { en: "Let ash cool, then wipe the groove clean with a dry cloth." },
    bestFor: { en: "Bathroom counters, reading corners, and evening wind-down rituals" },
    giftNote: { en: "A calm choice for someone who likes scent without visual clutter." },
    family: { en: "incense rests" },
    price: { amount: 54, currency: "USD" },
    image: "/images/product-stone-incense-plinth.png",
    palette: "#E8DDCC"
  },
  {
    id: "prod-walnut-ring-dish",
    slug: "walnut-ring-dish",
    categorySlug: "entryway-objects",
    name: { en: "Walnut Ring Dish" },
    summary: { en: "A carved wooden dish for jewelry, coins, and bedside essentials." },
    description: {
      en: "Warm walnut and a softly scooped center make this dish feel natural on a nightstand, dresser, or entry console."
    },
    details: [
      { en: "Solid walnut with a matte oil finish" },
      { en: "Softly carved center holds small pieces" },
      { en: "Compact enough for narrow surfaces" }
    ],
    material: { en: "Solid walnut with a matte oil finish" },
    dimensions: { en: "5.2 in diameter x 1.3 in high" },
    care: { en: "Keep dry and refresh occasionally with a food-safe wood oil." },
    bestFor: { en: "Rings, coins, collar stays, and bedside pocket pieces" },
    giftNote: { en: "A small but personal gift for daily jewelry and quiet routines." },
    family: { en: "wood dishes" },
    price: { amount: 40, currency: "USD" },
    image: "/images/product-walnut-ring-dish.png",
    palette: "#A66B50"
  },
  {
    id: "prod-linen-catchall-box",
    slug: "linen-catchall-box",
    categorySlug: "entryway-objects",
    name: { en: "Linen Catchall Box" },
    summary: { en: "A structured box for remote controls, notes, cables, and shelf clutter." },
    description: {
      en: "A softly structured storage piece that makes practical clutter look intentional on coffee tables, shelves, and console surfaces."
    },
    details: [
      { en: "Washed linen exterior with cotton lining" },
      { en: "Flat base for shelf and tabletop storage" },
      { en: "Malachite pull tab detail" }
    ],
    material: { en: "Washed linen exterior with cotton lining" },
    dimensions: { en: "7.8 in long x 6 in wide x 2.3 in high" },
    care: { en: "Spot clean with mild soap and air dry fully before storing." },
    bestFor: { en: "Remote controls, reading glasses, notes, cords, and desk extras" },
    giftNote: { en: "Useful for anyone trying to make practical clutter feel deliberate." },
    family: { en: "storage objects" },
    price: { amount: 48, currency: "USD" },
    image: "/images/product-linen-catchall-box.png",
    palette: "#D8E7DF"
  },
  {
    id: "prod-alabaster-tealight",
    slug: "alabaster-tealight",
    categorySlug: "scent-glow",
    name: { en: "Alabaster Tea Light" },
    summary: { en: "A translucent stone holder that turns a tea light into a soft pool of glow." },
    description: {
      en: "Natural alabaster diffuses candlelight with a gentle warmth, making small corners feel finished without adding visual noise."
    },
    details: [
      { en: "Natural alabaster with unique veining" },
      { en: "Fits standard tea lights" },
      { en: "Polished rim and honed exterior" }
    ],
    material: { en: "Natural alabaster stone with polished inner cup" },
    dimensions: { en: "4.5 in diameter x 2.4 in high" },
    care: { en: "Allow wax to cool before cleaning; wipe stone with a dry cloth." },
    bestFor: { en: "Bedside tables, bath ledges, dinner settings, and winter shelves" },
    giftNote: { en: "A soft, low-risk gift that feels elevated without needing exact measurements." },
    family: { en: "small lighting" },
    price: { amount: 44, currency: "USD" },
    image: "/images/product-alabaster-tealight.png",
    palette: "#F0E8D8"
  },
  {
    id: "prod-sculpted-bookend",
    slug: "sculpted-bookend",
    categorySlug: "desk-accents",
    name: { en: "Sculpted Bookend" },
    summary: { en: "A compact bookend with enough weight for daily stacks and open shelves." },
    description: {
      en: "A gently curved bookend that works as both a practical support and a sculptural object for desks, shelves, and reading corners."
    },
    details: [
      { en: "Powder-coated metal with a smooth handfeel" },
      { en: "Non-slip base pads" },
      { en: "Sold individually for flexible styling" }
    ],
    material: { en: "Powder-coated steel with felted base pads" },
    dimensions: { en: "5.8 in wide x 6.4 in high x 3.1 in deep" },
    care: { en: "Dust with a dry cloth and avoid harsh cleaners on the coated finish." },
    bestFor: { en: "Open shelving, desk stacks, cookbooks, and reading corners" },
    giftNote: { en: "A smart gift for readers, new offices, and first apartments." },
    family: { en: "desk bookends" },
    price: { amount: 58, currency: "USD" },
    image: "/images/product-sculpted-bookend.png",
    palette: "#D8E7DF"
  },
  {
    id: "prod-arched-oak-wall-hook",
    slug: "arched-oak-wall-hook",
    categorySlug: "entryway-objects",
    name: { en: "Arched Oak Wall Hook" },
    summary: { en: "A rounded wall hook for coats, canvas totes, and the pieces that need a landing place." },
    description: {
      en: "Solid oak softens a hardworking entry wall, offering a steady hook for daily layers without making the space feel crowded."
    },
    details: [
      { en: "Solid oak hook with rounded edges" },
      { en: "Hidden keyhole mount" },
      { en: "Includes brass wall screw and anchor" }
    ],
    material: { en: "Oiled solid oak with brass mounting hardware" },
    dimensions: { en: "2.6 in wide x 4.8 in high x 2.9 in deep" },
    care: { en: "Dust dry and avoid hanging wet garments directly on the wood." },
    bestFor: { en: "Entry walls, mudroom corners, guest towels, and daily totes" },
    giftNote: { en: "A useful housewarming gift for apartments with narrow entryways." },
    family: { en: "wall hooks" },
    price: { amount: 36, currency: "USD" },
    image: "/images/product-arched-oak-wall-hook.png",
    palette: "#D8E7DF"
  },
  {
    id: "prod-linen-key-pocket",
    slug: "linen-key-pocket",
    categorySlug: "entryway-objects",
    name: { en: "Linen Key Pocket" },
    summary: { en: "A soft linen pocket for keys, sunglasses, receipts, and the last small errand note." },
    description: {
      en: "Washed linen and a structured cotton lining create a compact catchall that sits neatly inside trays or on narrow consoles."
    },
    details: [
      { en: "Washed linen exterior with cotton canvas lining" },
      { en: "Soft divider keeps keys away from lenses" },
      { en: "Low profile for shelves and entry trays" }
    ],
    material: { en: "Washed linen, cotton canvas, and a brass snap" },
    dimensions: { en: "7.2 in long x 4.5 in wide x 1.2 in high" },
    care: { en: "Spot clean with mild soap and air dry." },
    bestFor: { en: "Keys, sunglasses, receipts, transit cards, and entry consoles" },
    giftNote: { en: "A thoughtful gift for anyone who likes linen texture and tidy departures." },
    family: { en: "textile accents" },
    price: { amount: 34, currency: "USD" },
    image: "/images/product-linen-key-pocket.png",
    palette: "#F0E8D8"
  },
  {
    id: "prod-brass-mail-cup",
    slug: "brass-mail-cup",
    categorySlug: "entryway-objects",
    name: { en: "Brass Mail Cup" },
    summary: { en: "A small upright storage cup for letters, slim notebooks, and everyday paper." },
    description: {
      en: "Brushed brass turns mail sorting into a warmer entry ritual while keeping paper upright and easy to see."
    },
    details: [
      { en: "Open-top cup keeps slim paper visible" },
      { en: "Weighted base for stability" },
      { en: "Soft felt pads protect console surfaces" }
    ],
    material: { en: "Brushed brass with felted base pads" },
    dimensions: { en: "5.4 in wide x 2.2 in deep x 4.9 in high" },
    care: { en: "Dust dry and let the brass patina naturally." },
    bestFor: { en: "Letters, notepads, receipts, entry consoles, and kitchen counters" },
    giftNote: { en: "A handsome storage object for paper piles that never fully disappear." },
    family: { en: "storage objects" },
    price: { amount: 52, currency: "USD" },
    image: "/images/product-brass-mail-cup.png",
    palette: "#C99746"
  },
  {
    id: "prod-slate-door-bowl",
    slug: "slate-door-bowl",
    categorySlug: "entryway-objects",
    name: { en: "Slate Door Bowl" },
    summary: { en: "A grounded stone bowl for coins, earbuds, and tiny pocket pieces." },
    description: {
      en: "Dark honed slate gives the entry a quiet anchor while keeping daily pocket pieces collected in one visible place."
    },
    details: [
      { en: "Honed slate with natural edge variation" },
      { en: "Shallow bowl keeps objects easy to reach" },
      { en: "Felted underside for surface protection" }
    ],
    material: { en: "Honed slate stone with a felted underside" },
    dimensions: { en: "5.8 in diameter x 1.6 in high" },
    care: { en: "Wipe with a dry or lightly damp cloth; avoid citrus cleaners." },
    bestFor: { en: "Coins, earbuds, spare keys, entry consoles, and dresser tops" },
    giftNote: { en: "A grounded storage gift with enough weight to feel permanent." },
    family: { en: "storage objects" },
    price: { amount: 50, currency: "USD" },
    image: "/images/product-slate-door-bowl.png",
    palette: "#4D5048"
  },
  {
    id: "prod-ribbed-porcelain-posy-vase",
    slug: "ribbed-porcelain-posy-vase",
    categorySlug: "tabletop-vessels",
    name: { en: "Ribbed Porcelain Posy Vase" },
    summary: { en: "A white porcelain vase for short flowers, herbs, and breakfast-table stems." },
    description: {
      en: "Fine ribbing gives this small vase quiet texture, making a few stems feel intentional on everyday tables."
    },
    details: [
      { en: "Ribbed porcelain body with clear glaze" },
      { en: "Narrow neck supports short stems" },
      { en: "Watertight interior" }
    ],
    material: { en: "Glazed ribbed porcelain" },
    dimensions: { en: "3.8 in diameter x 5.5 in high" },
    care: { en: "Hand wash and dry before storing." },
    bestFor: { en: "Short flowers, herb stems, breakfast tables, and bedside shelves" },
    giftNote: { en: "An easy vase gift for someone who brings home flowers in small bunches." },
    family: { en: "ceramic vases" },
    price: { amount: 42, currency: "USD" },
    image: "/images/product-ribbed-porcelain-posy-vase.png",
    palette: "#FCF9F2"
  },
  {
    id: "prod-smoked-glass-stem-vase",
    slug: "smoked-glass-stem-vase",
    categorySlug: "tabletop-vessels",
    name: { en: "Smoked Glass Stem Vase" },
    summary: { en: "A translucent smoke-toned vase for tall single stems and sculptural branches." },
    description: {
      en: "A narrow smoked glass vessel adds height without heaviness, especially on mantels, consoles, and dining sideboards."
    },
    details: [
      { en: "Smoke-tinted glass with polished rim" },
      { en: "Tall neck supports branches and single stems" },
      { en: "Weighted base for stability" }
    ],
    material: { en: "Smoke-tinted glass" },
    dimensions: { en: "3.4 in diameter x 8.6 in high" },
    care: { en: "Hand wash with mild soap and avoid abrasive brushes." },
    bestFor: { en: "Tall stems, sculptural branches, mantels, and dining sideboards" },
    giftNote: { en: "A refined vase for someone who likes a single dramatic stem." },
    family: { en: "glass vases" },
    price: { amount: 64, currency: "USD" },
    image: "/images/product-smoked-glass-stem-vase.png",
    palette: "#D8E7DF"
  },
  {
    id: "prod-washed-linen-runner",
    slug: "washed-linen-runner",
    categorySlug: "tabletop-vessels",
    name: { en: "Washed Linen Runner" },
    summary: { en: "A soft linen textile accent for layering vessels, candles, and low serving pieces." },
    description: {
      en: "Washed linen brings quiet movement to a table while keeping vases, bowls, and candle pieces visually connected."
    },
    details: [
      { en: "Washed linen with a softened hand" },
      { en: "Narrow width for everyday tables" },
      { en: "Finished hem with subtle topstitching" }
    ],
    material: { en: "Washed linen" },
    dimensions: { en: "14 in wide x 72 in long" },
    care: { en: "Machine wash cold, tumble low, and embrace a relaxed linen wrinkle." },
    bestFor: { en: "Dining tables, console styling, vessels, and layered candle moments" },
    giftNote: { en: "A generous textile gift for hosts who like simple table settings." },
    family: { en: "textile accents" },
    price: { amount: 72, currency: "USD" },
    image: "/images/product-washed-linen-runner.png",
    palette: "#F0E8D8"
  },
  {
    id: "prod-marble-flower-cup",
    slug: "marble-flower-cup",
    categorySlug: "tabletop-vessels",
    name: { en: "Marble Flower Cup" },
    summary: { en: "A small stone vessel for flower heads, salt spoons, or a single floating bloom." },
    description: {
      en: "Honed marble adds grounded texture to tabletops, scaled for little floral gestures and useful dining details."
    },
    details: [
      { en: "Honed marble with natural veining" },
      { en: "Low cup shape for small arrangements" },
      { en: "Sealed interior for occasional water use" }
    ],
    material: { en: "Honed marble stone" },
    dimensions: { en: "3.9 in diameter x 2.8 in high" },
    care: { en: "Wipe dry after water use and avoid acidic liquids." },
    bestFor: { en: "Floating blooms, salt spoons, tiny stems, and layered tabletop styling" },
    giftNote: { en: "A compact vessel gift that works beyond flowers." },
    family: { en: "stone vessels" },
    price: { amount: 56, currency: "USD" },
    image: "/images/product-marble-flower-cup.png",
    palette: "#E8DDCC"
  },
  {
    id: "prod-opal-glass-table-lamp",
    slug: "opal-glass-table-lamp",
    categorySlug: "scent-glow",
    name: { en: "Opal Glass Table Lamp" },
    summary: { en: "A small lamp with a milky glass shade for low shelves and evening corners." },
    description: {
      en: "This compact lamp gives shelves, bedside tables, and reading corners a gentle pool of warm light without dominating the room."
    },
    details: [
      { en: "Opal glass shade with warm LED module" },
      { en: "Inline switch on cloth-covered cord" },
      { en: "Low-profile ceramic base" }
    ],
    material: { en: "Opal glass shade, ceramic base, and fabric cord" },
    dimensions: { en: "5.8 in diameter x 7.4 in high" },
    care: { en: "Unplug before dusting; wipe glass with a dry microfiber cloth." },
    bestFor: { en: "Bedside tables, shelves, reading corners, and evening ambience" },
    giftNote: { en: "A small lighting gift that makes a room feel settled right away." },
    family: { en: "small lighting" },
    price: { amount: 118, currency: "USD" },
    image: "/images/product-opal-glass-table-lamp.png",
    palette: "#F0E8D8",
    isFeatured: true
  },
  {
    id: "prod-ceramic-lantern-lamp",
    slug: "ceramic-lantern-lamp",
    categorySlug: "scent-glow",
    name: { en: "Ceramic Lantern Lamp" },
    summary: { en: "A perforated ceramic lamp for soft patterned glow on shelves and side tables." },
    description: {
      en: "Warm light filters through a perforated ceramic shell, creating a quiet lantern effect for evening rituals."
    },
    details: [
      { en: "Perforated ceramic shade" },
      { en: "Rechargeable warm LED insert" },
      { en: "Matte glaze with hand-finished variation" }
    ],
    material: { en: "Matte glazed ceramic with rechargeable LED insert" },
    dimensions: { en: "4.6 in diameter x 6.2 in high" },
    care: { en: "Remove LED insert before wiping the ceramic shell clean." },
    bestFor: { en: "Bookshelves, bath ledges, side tables, and soft evening light" },
    giftNote: { en: "A comforting lamp for someone who likes candlelight but wants flexibility." },
    family: { en: "small lighting" },
    price: { amount: 96, currency: "USD" },
    image: "/images/product-ceramic-lantern-lamp.png",
    palette: "#C99746"
  },
  {
    id: "prod-smoked-glass-oil-lamp",
    slug: "smoked-glass-oil-lamp",
    categorySlug: "scent-glow",
    name: { en: "Smoked Glass Oil Lamp" },
    summary: { en: "A tabletop oil lamp with a smoky glass body and a small brass collar." },
    description: {
      en: "A small oil lamp brings a ceremonial glow to dinners and quiet evenings, with glass transparency that keeps the mood light."
    },
    details: [
      { en: "Smoke-tinted glass reservoir" },
      { en: "Brass collar and cotton wick" },
      { en: "Designed for refined lamp oil only" }
    ],
    material: { en: "Smoke-tinted glass, brass, and cotton wick" },
    dimensions: { en: "3.2 in diameter x 5.8 in high" },
    care: { en: "Use only refined lamp oil and wipe the glass after refilling." },
    bestFor: { en: "Dining tables, mantels, outdoor covered evenings, and low glow" },
    giftNote: { en: "A distinctive small lighting gift for candle lovers." },
    family: { en: "small lighting" },
    price: { amount: 68, currency: "USD" },
    image: "/images/product-smoked-glass-oil-lamp.png",
    palette: "#D8E7DF"
  },
  {
    id: "prod-cedar-match-cloche",
    slug: "cedar-match-cloche",
    categorySlug: "scent-glow",
    name: { en: "Cedar Match Cloche" },
    summary: { en: "A glass cloche for long matches, finished with a cedar base and strike plate." },
    description: {
      en: "Long matches become part of the room with a clear glass cover, warm cedar base, and tidy strike plate for candle rituals."
    },
    details: [
      { en: "Clear glass cloche with cedar base" },
      { en: "Side strike plate for long matches" },
      { en: "Includes starter bundle of natural matches" }
    ],
    material: { en: "Clear glass, cedar wood, and strike paper" },
    dimensions: { en: "3.6 in diameter x 7 in high" },
    care: { en: "Keep dry and replace strike paper as needed." },
    bestFor: { en: "Mantels, candle trays, dining rooms, and guest baths" },
    giftNote: { en: "A polished companion for taper holders, tea lights, and incense gifts." },
    family: { en: "scent tools" },
    price: { amount: 48, currency: "USD" },
    image: "/images/product-cedar-match-cloche.png",
    palette: "#A66B50"
  },
  {
    id: "prod-linen-desk-mat",
    slug: "linen-desk-mat",
    categorySlug: "desk-accents",
    name: { en: "Linen Desk Mat" },
    summary: { en: "A padded linen textile accent that softens laptops, notebooks, and daily desk tools." },
    description: {
      en: "A structured linen mat defines a calmer work surface and gives everyday desk tools a tactile place to land."
    },
    details: [
      { en: "Washed linen top with recycled felt core" },
      { en: "Bound edge resists curling" },
      { en: "Slim profile for writing and laptop work" }
    ],
    material: { en: "Washed linen, recycled felt, and cotton binding" },
    dimensions: { en: "26 in wide x 15 in deep" },
    care: { en: "Spot clean with mild soap and air dry flat." },
    bestFor: { en: "Writing desks, laptops, notebooks, keyboards, and quiet work surfaces" },
    giftNote: { en: "A linen desk upgrade for new jobs, studios, and home offices." },
    family: { en: "textile accents" },
    price: { amount: 74, currency: "USD" },
    image: "/images/product-linen-desk-mat.png",
    palette: "#F0E8D8"
  },
  {
    id: "prod-ash-pencil-cup",
    slug: "ash-pencil-cup",
    categorySlug: "desk-accents",
    name: { en: "Ash Pencil Cup" },
    summary: { en: "A pale wood storage cup for pens, scissors, brushes, and everyday desk tools." },
    description: {
      en: "Turned ash wood keeps writing tools upright and warm, making a desktop feel practical without becoming office-like."
    },
    details: [
      { en: "Turned ash wood with matte oil finish" },
      { en: "Weighted base for stability" },
      { en: "Interior divider keeps tools upright" }
    ],
    material: { en: "Oiled ash wood with removable wood divider" },
    dimensions: { en: "3.5 in diameter x 4.8 in high" },
    care: { en: "Dust dry and refresh with a small amount of wood oil when needed." },
    bestFor: { en: "Pens, brushes, scissors, rulers, and studio desks" },
    giftNote: { en: "A useful storage object for writers, designers, and desk reset rituals." },
    family: { en: "storage objects" },
    price: { amount: 46, currency: "USD" },
    image: "/images/product-ash-pencil-cup.png",
    palette: "#E8DDCC"
  },
  {
    id: "prod-brass-paper-rail",
    slug: "brass-paper-rail",
    categorySlug: "desk-accents",
    name: { en: "Brass Paper Rail" },
    summary: { en: "A slim brass rail that keeps notes, photos, and cards visible without pinning them down." },
    description: {
      en: "A low brass rail gives loose paper a deliberate place on the desk, holding reminders and small prints upright."
    },
    details: [
      { en: "Folded brass rail with weighted base" },
      { en: "Soft cork underside protects desks" },
      { en: "Holds cards, photos, notes, and slim envelopes" }
    ],
    material: { en: "Brushed brass with cork underside" },
    dimensions: { en: "9.2 in long x 1.1 in deep x 1.5 in high" },
    care: { en: "Dust dry and polish lightly only when a brighter finish is preferred." },
    bestFor: { en: "Desk notes, postcards, receipts, recipes, and small photo displays" },
    giftNote: { en: "A tidy desk gift for people who need reminders in sight." },
    family: { en: "desk organizers" },
    price: { amount: 42, currency: "USD" },
    image: "/images/product-brass-paper-rail.png",
    palette: "#C99746"
  },
  {
    id: "prod-ceramic-cable-cove",
    slug: "ceramic-cable-cove",
    categorySlug: "desk-accents",
    name: { en: "Ceramic Cable Cove" },
    summary: { en: "A small ceramic storage object for charging cords, earbuds, and desk odds and ends." },
    description: {
      en: "A curved ceramic cove keeps cords from sprawling across the desk while looking more like an object than an office accessory."
    },
    details: [
      { en: "Curved ceramic body with cord notch" },
      { en: "Matte glaze with speckled variation" },
      { en: "Felted base protects desk surfaces" }
    ],
    material: { en: "Matte glazed ceramic with felted underside" },
    dimensions: { en: "5.5 in long x 3.4 in wide x 2 in high" },
    care: { en: "Wipe with a soft damp cloth and dry fully." },
    bestFor: { en: "Charging cords, earbuds, clips, desk drawers, and nightstand tech" },
    giftNote: { en: "A practical storage gift for anyone trying to make cords less visible." },
    family: { en: "storage objects" },
    price: { amount: 44, currency: "USD" },
    image: "/images/product-ceramic-cable-cove.png",
    palette: "#D8E7DF"
  }
];
