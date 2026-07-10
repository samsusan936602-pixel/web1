import type { Article, LookbookEntry, MaterialGuide } from "./contracts/content";
import { getProductBySlug } from "./catalog";
import type { Product } from "./types";

const articles: Article[] = [
  {
    slug: "how-to-style-a-console-table",
    title: { en: "How to style a console table without crowding it" },
    excerpt: {
      en: "A simple rhythm for entry surfaces: one useful tray, one upright object, one soft layer, and enough negative space for everyday life."
    },
    heroImage: "/images/product-ceramic-landing-tray.png",
    tags: ["Entryway", "Styling", "Storage"],
    publishedAt: "2026-06-30",
    seo: {
      title: { en: "Console Table Styling Ideas | ADVANINCH ONE" },
      description: { en: "Learn how to style an entry console with trays, vessels, hooks, and small home accents that stay useful." }
    },
    relatedProductSlugs: ["ceramic-landing-tray", "arched-oak-wall-hook", "walnut-ring-dish"],
    bodySections: [
      {
        heading: { en: "Start with what lands there" },
        body: {
          en: "Keys, mail, glasses, and receipts need a clear place before decorative pieces can work. Give the everyday objects one defined tray or bowl, then leave a small open edge for arrivals."
        }
      },
      {
        heading: { en: "Vary height, not quantity" },
        body: {
          en: "A low tray, a taller vessel, and one wall hook or framed note create enough movement. Repeating the same height across the whole surface makes even useful objects feel busy."
        }
      },
      {
        heading: { en: "Choose one warm material" },
        body: {
          en: "Brass, oak, or walnut gives the entry a quiet welcome. Pair it with ceramic or stone so the arrangement feels grounded rather than overly polished."
        }
      }
    ]
  },
  {
    slug: "materials-that-soften-open-shelving",
    title: { en: "Materials that soften open shelving" },
    excerpt: {
      en: "Open shelves feel calmer when glass, ceramic, linen, wood, and stone each do a different visual job."
    },
    heroImage: "/images/imported/aliexpress/transparent-glass-vase-flower-arrangement-art-dried-flowers-glacier-vase-living-room-bedroom-des/main.avif",
    tags: ["Materials", "Shelving", "Care"],
    publishedAt: "2026-06-30",
    seo: {
      title: { en: "Open Shelf Material Guide | ADVANINCH ONE" },
      description: { en: "Use glass, ceramic, linen, wood, and stone to make open shelves feel layered, useful, and calm." }
    },
    relatedProductSlugs: ["smoked-glass-stem-vase", "sculpted-bookend", "washed-linen-runner"],
    bodySections: [
      {
        heading: { en: "Let glass carry light" },
        body: {
          en: "Transparent or smoked glass keeps a shelf from becoming visually heavy. Use it near denser pieces so the eye has a place to rest."
        }
      },
      {
        heading: { en: "Use ceramic as the quiet center" },
        body: {
          en: "Glazed ceramic brings softness without losing shape. It works especially well beside books, metal rails, and folded linen."
        }
      },
      {
        heading: { en: "Ground the shelf with texture" },
        body: {
          en: "Stone, wood, and woven linen make small objects feel settled. Keep the palette narrow, then vary texture so the shelf feels collected."
        }
      }
    ]
  },
  {
    slug: "low-light-evening-rituals",
    title: { en: "Low-light evening rituals for the rooms you use most" },
    excerpt: {
      en: "Small lamps, candle pieces, and match tools can make dinner tables, desks, and bedside corners feel easier to return to."
    },
    heroImage: "/images/imported/aliexpress/smoked-glass-oil-lamp/main.avif",
    tags: ["Lighting", "Rituals", "Gifting"],
    publishedAt: "2026-06-30",
    seo: {
      title: { en: "Low-Light Home Rituals | ADVANINCH ONE" },
      description: { en: "Ideas for using table lamps, candle holders, and small glow pieces to finish evening room moments." }
    },
    relatedProductSlugs: ["opal-glass-table-lamp", "brass-taper-holder", "cedar-match-cloche"],
    bodySections: [
      {
        heading: { en: "Keep the flame tools together" },
        body: {
          en: "Matches, tapers, and incense pieces are more likely to be used when they live together. A small cloche or cup keeps the ritual visible without scattering supplies."
        }
      },
      {
        heading: { en: "Place light below eye level" },
        body: {
          en: "Low lamps and candle pieces soften a room because the glow sits close to the surface. It turns tables, shelves, and nightstands into warmer anchors."
        }
      },
      {
        heading: { en: "Give each room one evening signal" },
        body: {
          en: "A table lamp near a reading chair, a taper on the dining table, or a stone incense plinth near the entry is enough. Repetition makes the home feel calm."
        }
      }
    ]
  }
];

const materialGuides: MaterialGuide[] = [
  {
    material: { en: "Ceramic" },
    image: "/images/imported/aliexpress/small-green-ceramic-vase-modern-zen-hydroponic-flower-vase-for-home-living-room-desktop-decor/main.webp",
    care: { en: "Wipe with a soft damp cloth, dry after use, and avoid abrasive pads or sudden temperature changes." },
    durability: { en: "Strong for trays, lamps, and vessels when handled gently around hard edges." },
    bestUses: { en: "Quiet catchalls, small lamps, cable storage, and tabletop shapes with a soft glazed finish." },
    relatedProductSlugs: ["ceramic-landing-tray", "ceramic-cable-cove", "ceramic-lantern-lamp"]
  },
  {
    material: { en: "Brass" },
    image: "/images/imported/aliexpress/brass-coffee-cup-holder-vintage-european-mug-rack-wall-mounted-display-stand-bar-cups-saucers-or/detail-1.webp",
    care: { en: "Let the patina deepen naturally, or brighten the finish with a dry jewelry cloth." },
    durability: { en: "A lasting metal for small rails, cups, and candle pieces that benefit from warmth and weight." },
    bestUses: { en: "Paper rails, mail cups, taper holders, and compact accents that add a polished signal." },
    relatedProductSlugs: ["brass-paper-rail", "brass-mail-cup", "brass-taper-holder"]
  },
  {
    material: { en: "Stone" },
    image: "/images/product-stone-incense-plinth.png",
    care: { en: "Dust with a dry cloth and keep oils, dyes, and standing water away from porous surfaces." },
    durability: { en: "Naturally weighty and stable, with veining and edge variation from piece to piece." },
    bestUses: { en: "Bookends, incense plinths, shallow bowls, and grounding pieces for shelves or consoles." },
    relatedProductSlugs: ["sculpted-bookend", "stone-incense-plinth", "slate-door-bowl"]
  },
  {
    material: { en: "Glass" },
    image: "/images/imported/aliexpress/for-fresh-flowers-lucky-bamboo-home-decorsmoke-gray-transparent-glass-vase-with-floral-base/main.avif",
    care: { en: "Hand wash gently, dry with a lint-free cloth, and store where rims will not knock together." },
    durability: { en: "Best for lighter-use vessels and glow pieces where transparency keeps a surface open." },
    bestUses: { en: "Bud vases, stem vases, oil lamps, and small lighting that catches natural light." },
    relatedProductSlugs: ["moss-glass-bud-vase", "smoked-glass-stem-vase", "smoked-glass-oil-lamp"]
  },
  {
    material: { en: "Linen" },
    image: "/images/imported/aliexpress/thickened-coarse-linen-cotton-home-textile-fabric-sofa-table-cloth-pillow-case-bag-storage-baske/main.avif",
    care: { en: "Spot clean with mild soap, air dry flat, and smooth by hand while slightly damp." },
    durability: { en: "Soft, practical, and best kept away from repeated soaking or harsh scrubbing." },
    bestUses: { en: "Desk mats, runners, catchall boxes, and storage pieces that soften hard surfaces." },
    relatedProductSlugs: ["washed-linen-runner", "linen-desk-mat", "linen-catchall-box"]
  },
  {
    material: { en: "Wood" },
    image: "/images/imported/aliexpress/natural-oak-wood-wall-hooks-entryway-key-holder-clothes-hat-scarf-handbag-hanger-hook-heavy-duty/main.avif",
    care: { en: "Dust often, avoid standing water, and refresh unfinished surfaces with a food-safe oil when needed." },
    durability: { en: "Warm and resilient for daily-touch objects, with grain that becomes more personal over time." },
    bestUses: { en: "Hooks, ring dishes, pencil cups, and small tools that make entry and desk rituals feel natural." },
    relatedProductSlugs: ["arched-oak-wall-hook", "walnut-ring-dish", "ash-pencil-cup"]
  }
];

const lookbookEntries: LookbookEntry[] = [
  {
    title: { en: "The first five minutes home" },
    room: { en: "Entryway" },
    image: "/images/lookbook/entryway-landing.jpg",
    imageAlt: { en: "A calm entryway with wall storage, a narrow surface, mirror, and natural wood flooring." },
    imagePosition: "center 50%",
    linkedProductSlugs: ["arched-oak-wall-hook", "ceramic-landing-tray", "slate-door-bowl"],
    stylingNote: {
      en: "Treat the entry as a landing sequence, not a display. Wall storage catches the piece in your hand, a tray gathers the small items, and one grounded bowl keeps the surface from feeling scattered."
    },
    principle: { en: "One vertical anchor, one catchall, one weighted object." },
    steps: [
      { en: "Place the hook at shoulder height so keys, totes, or a light layer have an obvious home." },
      { en: "Set a shallow ceramic tray below it for cards, keys, and the things that should leave again tomorrow." },
      { en: "Finish with a darker bowl or stone-toned piece to visually hold the arrangement in place." }
    ]
  },
  {
    title: { en: "A table that stays low and warm" },
    room: { en: "Dining table" },
    image: "/images/lookbook/table-low-warmth.jpg",
    imageAlt: { en: "A warm dining table set with taper candles, glassware, flowers, and layered place settings." },
    imagePosition: "center 46%",
    linkedProductSlugs: ["brass-taper-holder", "washed-linen-runner", "ribbed-porcelain-posy-vase"],
    stylingNote: {
      en: "A dining surface works best when the center line is calm enough to leave in place. Keep height low, repeat a warm metal once, and let linen create a soft runway for small vessels."
    },
    principle: { en: "Keep the eye line open and repeat warmth once." },
    steps: [
      { en: "Run linen lengthwise so the table has a quiet center without needing a full tablescape." },
      { en: "Use a brass holder as the warm note, then avoid adding more than one competing metallic finish." },
      { en: "Add a low ribbed vessel for texture, leaving open space around plates, glasses, and passing dishes." }
    ]
  },
  {
    title: { en: "The calmer desk edge" },
    room: { en: "Workspace" },
    image: "/images/lookbook/desk-calm-edge.jpg",
    imageAlt: { en: "A compact home workspace with a wood desk, plant, screen shelf, and edited desktop objects." },
    imagePosition: "center 52%",
    linkedProductSlugs: ["linen-desk-mat", "brass-paper-rail", "ceramic-cable-cove"],
    stylingNote: {
      en: "A desk should look edited without becoming precious. Start with a tactile base, give loose papers a visible rail, and hide the smallest technical clutter inside one ceramic piece."
    },
    principle: { en: "Define the work zone before adding decorative objects." },
    steps: [
      { en: "Use a linen mat to mark the writing area and soften laptops, notebooks, and daily tools." },
      { en: "Keep one brass rail for the active paper you need to see rather than stacking multiple piles." },
      { en: "Tuck cords, clips, or small adapters into a ceramic cove so practical clutter still has material presence." }
    ]
  },
  {
    title: { en: "A shelf with breathing room" },
    room: { en: "Living room" },
    image: "/images/lookbook/shelf-breathing-room.jpg",
    imageAlt: { en: "A styled shelf with books, a sculptural vessel, a small ceramic accent, and open negative space." },
    imagePosition: "center 48%",
    linkedProductSlugs: ["smoked-glass-stem-vase", "sculpted-bookend", "moss-glass-bud-vase"],
    stylingNote: {
      en: "Open shelving needs negative space as much as objects. Let one transparent form sit between heavier pieces so the shelf feels collected instead of filled."
    },
    principle: { en: "Balance one heavy shape with one transparent shape." },
    steps: [
      { en: "Start with the bookend or sculptural object at one side to create visual weight." },
      { en: "Place smoked glass slightly off center so it catches light without blocking the shelf behind it." },
      { en: "Use a small green vessel as the living color note, then leave at least a hand-width of open space." }
    ]
  }
];

export function getArticles(): Article[] {
  return articles;
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function getMaterialGuides(): MaterialGuide[] {
  return materialGuides;
}

export function getLookbookEntries(): LookbookEntry[] {
  return lookbookEntries;
}

export function getProductsBySlugs(slugs: string[]): Product[] {
  return slugs.map((slug) => getProductBySlug(slug)).filter((product): product is Product => Boolean(product));
}
