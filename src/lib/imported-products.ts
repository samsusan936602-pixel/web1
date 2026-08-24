import { products as baseProducts } from "./mock-data";
import type { LocalizedText, Product, ProductVariant } from "./types";

const MATERIAL_KEYWORDS = [
  "ceramic",
  "glass",
  "wood",
  "walnut",
  "bamboo",
  "brass",
  "metal",
  "linen",
  "cotton",
  "resin",
  "stone",
  "marble",
  "travertine",
  "acrylic",
  "rattan",
  "porcelain"
];

type ImportedReviewProduct = {
  targetSlug?: string;
  slug?: string;
  categorySlug?: string;
  sku?: string;
  name?: LocalizedText;
  summary?: LocalizedText;
  description?: LocalizedText;
  price?: { amount: number | null; currency: "USD" };
  localImage?: string;
  localGalleryImages?: string[];
  specifications?: Array<{ name: string; value: string }>;
  options?: Array<{ name: string; values: string[] }>;
  variants?: ProductVariant[];
};

const importedReviewProducts: ImportedReviewProduct[] = [
  {
    "targetSlug": "ceramic-landing-tray",
    "sku": "1005002726349730",
    "name": {
      "en": "Oval Ceramic Tray"
    },
    "price": {
      "amount": 19,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/ceramic-landing-tray/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/ceramic-landing-tray/detail-1.webp"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative tray"
      },
      {
        "name": "Material",
        "value": "Ceramic"
      },
      {
        "name": "Color",
        "value": "Pink, Blue, White, Dark, Green"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or small-room styling"
      },
      {
        "name": "Size",
        "value": "Small, Large"
      }
    ],
    "options": [
      {
        "name": "Color",
        "values": [
          "Pink",
          "Blue",
          "White",
          "Dark",
          "Green"
        ]
      },
      {
        "name": "Size",
        "values": [
          "Small",
          "Large"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005002726349730-pink-small",
        "optionValues": {
          "Color": "Pink",
          "Size": "Small"
        },
        "price": 19,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-landing-tray/main.avif",
        "available": true
      },
      {
        "sku": "1005002726349730-pink-large",
        "optionValues": {
          "Color": "Pink",
          "Size": "Large"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-landing-tray/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005002726349730-blue-small",
        "optionValues": {
          "Color": "Blue",
          "Size": "Small"
        },
        "price": 19,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-landing-tray/main.avif",
        "available": true
      },
      {
        "sku": "1005002726349730-blue-large",
        "optionValues": {
          "Color": "Blue",
          "Size": "Large"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-landing-tray/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005002726349730-white-small",
        "optionValues": {
          "Color": "White",
          "Size": "Small"
        },
        "price": 19,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-landing-tray/main.avif",
        "available": true
      },
      {
        "sku": "1005002726349730-white-large",
        "optionValues": {
          "Color": "White",
          "Size": "Large"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-landing-tray/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005002726349730-dark-small",
        "optionValues": {
          "Color": "Dark",
          "Size": "Small"
        },
        "price": 19,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-landing-tray/main.avif",
        "available": true
      },
      {
        "sku": "1005002726349730-dark-large",
        "optionValues": {
          "Color": "Dark",
          "Size": "Large"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-landing-tray/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005002726349730-green-small",
        "optionValues": {
          "Color": "Green",
          "Size": "Small"
        },
        "price": 19,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-landing-tray/main.avif",
        "available": true
      },
      {
        "sku": "1005002726349730-green-large",
        "optionValues": {
          "Color": "Green",
          "Size": "Large"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-landing-tray/detail-1.webp",
        "available": true
      }
    ]
  },
  {
    "targetSlug": "moss-glass-bud-vase",
    "sku": "1005003171237386",
    "name": {
      "en": "Natural Wall Mounted Wood Hook"
    },
    "price": {
      "amount": 24,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/moss-glass-bud-vase/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/moss-glass-bud-vase/detail-1.webp",
      "/images/imported/aliexpress/moss-glass-bud-vase/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Storage accent"
      },
      {
        "name": "Material",
        "value": "Wood"
      },
      {
        "name": "Color",
        "value": "Natural"
      },
      {
        "name": "Suggested Use",
        "value": "Entryway catchall styling"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      }
    ],
    "options": [
      {
        "name": "Finish",
        "values": [
          "Natural Wood",
          "Walnut"
        ]
      },
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005003171237386-natural-wood-small",
        "optionValues": {
          "Finish": "Natural Wood",
          "Size": "Small"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/moss-glass-bud-vase/main.avif",
        "available": true
      },
      {
        "sku": "1005003171237386-natural-wood-medium",
        "optionValues": {
          "Finish": "Natural Wood",
          "Size": "Medium"
        },
        "price": 27,
        "currency": "USD",
        "image": "/images/imported/aliexpress/moss-glass-bud-vase/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005003171237386-natural-wood-large",
        "optionValues": {
          "Finish": "Natural Wood",
          "Size": "Large"
        },
        "price": 30,
        "currency": "USD",
        "image": "/images/imported/aliexpress/moss-glass-bud-vase/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005003171237386-walnut-small",
        "optionValues": {
          "Finish": "Walnut",
          "Size": "Small"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/moss-glass-bud-vase/main.avif",
        "available": true
      },
      {
        "sku": "1005003171237386-walnut-medium",
        "optionValues": {
          "Finish": "Walnut",
          "Size": "Medium"
        },
        "price": 27,
        "currency": "USD",
        "image": "/images/imported/aliexpress/moss-glass-bud-vase/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005003171237386-walnut-large",
        "optionValues": {
          "Finish": "Walnut",
          "Size": "Large"
        },
        "price": 30,
        "currency": "USD",
        "image": "/images/imported/aliexpress/moss-glass-bud-vase/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "targetSlug": "brass-taper-holder",
    "sku": "1005003468757468",
    "name": {
      "en": "Vintage Cat Resin Bookends"
    },
    "price": {
      "amount": 25,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/brass-taper-holder/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/brass-taper-holder/detail-1.avif",
      "/images/imported/aliexpress/brass-taper-holder/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Home decor accent"
      },
      {
        "name": "Material",
        "value": "Resin"
      },
      {
        "name": "Suggested Use",
        "value": "Desk styling and organization"
      },
      {
        "name": "Design",
        "value": "Cat, Minimal"
      }
    ],
    "options": [
      {
        "name": "Set Size",
        "values": [
          "Single",
          "Pair"
        ]
      },
      {
        "name": "Design",
        "values": [
          "Cat",
          "Minimal"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005003468757468-single-cat",
        "optionValues": {
          "Set Size": "Single",
          "Design": "Cat"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/brass-taper-holder/main.webp",
        "available": true
      },
      {
        "sku": "1005003468757468-single-minimal",
        "optionValues": {
          "Set Size": "Single",
          "Design": "Minimal"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/brass-taper-holder/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005003468757468-pair-cat",
        "optionValues": {
          "Set Size": "Pair",
          "Design": "Cat"
        },
        "price": 33,
        "currency": "USD",
        "image": "/images/imported/aliexpress/brass-taper-holder/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005003468757468-pair-minimal",
        "optionValues": {
          "Set Size": "Pair",
          "Design": "Minimal"
        },
        "price": 33,
        "currency": "USD",
        "image": "/images/imported/aliexpress/brass-taper-holder/main.webp",
        "available": true
      }
    ]
  },
  {
    "targetSlug": "stone-incense-plinth",
    "sku": "1005003868722910",
    "name": {
      "en": "Nordic Irregular Ceramic Tray"
    },
    "price": {
      "amount": 27,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/stone-incense-plinth/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/stone-incense-plinth/detail-1.webp",
      "/images/imported/aliexpress/stone-incense-plinth/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative tray"
      },
      {
        "name": "Material",
        "value": "Ceramic"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or small-room styling"
      },
      {
        "name": "Color",
        "value": "White, Sage Green, Soft Yellow"
      },
      {
        "name": "Size",
        "value": "Small, Large"
      }
    ],
    "options": [
      {
        "name": "Color",
        "values": [
          "White",
          "Sage Green",
          "Soft Yellow"
        ]
      },
      {
        "name": "Size",
        "values": [
          "Small",
          "Large"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005003868722910-white-small",
        "optionValues": {
          "Color": "White",
          "Size": "Small"
        },
        "price": 27,
        "currency": "USD",
        "image": "/images/imported/aliexpress/stone-incense-plinth/main.avif",
        "available": true
      },
      {
        "sku": "1005003868722910-white-large",
        "optionValues": {
          "Color": "White",
          "Size": "Large"
        },
        "price": 30,
        "currency": "USD",
        "image": "/images/imported/aliexpress/stone-incense-plinth/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005003868722910-sage-green-small",
        "optionValues": {
          "Color": "Sage Green",
          "Size": "Small"
        },
        "price": 27,
        "currency": "USD",
        "image": "/images/imported/aliexpress/stone-incense-plinth/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005003868722910-sage-green-large",
        "optionValues": {
          "Color": "Sage Green",
          "Size": "Large"
        },
        "price": 30,
        "currency": "USD",
        "image": "/images/imported/aliexpress/stone-incense-plinth/main.avif",
        "available": true
      },
      {
        "sku": "1005003868722910-soft-yellow-small",
        "optionValues": {
          "Color": "Soft Yellow",
          "Size": "Small"
        },
        "price": 27,
        "currency": "USD",
        "image": "/images/imported/aliexpress/stone-incense-plinth/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005003868722910-soft-yellow-large",
        "optionValues": {
          "Color": "Soft Yellow",
          "Size": "Large"
        },
        "price": 30,
        "currency": "USD",
        "image": "/images/imported/aliexpress/stone-incense-plinth/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "targetSlug": "walnut-ring-dish",
    "sku": "1005004270978021",
    "name": {
      "en": "Glass Vase"
    },
    "price": {
      "amount": 26,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/walnut-ring-dish/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/walnut-ring-dish/detail-1.avif",
      "/images/imported/aliexpress/walnut-ring-dish/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative vessel"
      },
      {
        "name": "Material",
        "value": "Glass"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or plant styling"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      },
      {
        "name": "Shape",
        "value": "Bud, Bottle, Round"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Bud",
          "Bottle",
          "Round"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005004270978021-small-bud",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bud"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/walnut-ring-dish/main.webp",
        "available": true
      },
      {
        "sku": "1005004270978021-small-bottle",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bottle"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/walnut-ring-dish/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005004270978021-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/walnut-ring-dish/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005004270978021-medium-bud",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bud"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/walnut-ring-dish/main.webp",
        "available": true
      },
      {
        "sku": "1005004270978021-medium-bottle",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bottle"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/walnut-ring-dish/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005004270978021-medium-round",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Round"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/walnut-ring-dish/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005004270978021-large-bud",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bud"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/walnut-ring-dish/main.webp",
        "available": true
      },
      {
        "sku": "1005004270978021-large-bottle",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bottle"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/walnut-ring-dish/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005004270978021-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/walnut-ring-dish/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "targetSlug": "alabaster-tealight",
    "sku": "1005005270910767",
    "name": {
      "en": "Linen Storage Bag"
    },
    "price": {
      "amount": 26,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/alabaster-tealight/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/alabaster-tealight/detail-1.webp",
      "/images/imported/aliexpress/alabaster-tealight/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Storage accent"
      },
      {
        "name": "Material",
        "value": "Cotton linen fabric"
      },
      {
        "name": "Suggested Use",
        "value": "Cosmetic samples, travel jars, and vanity storage"
      },
      {
        "name": "Pattern",
        "value": "Red Floral, Pineapple, Blue Fruit, Orange Fruit, Green Tree, Black Grid, Green Floral, Pink Bunny"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      }
    ],
    "options": [
      {
        "name": "Pattern",
        "values": [
          "Red Floral",
          "Pineapple",
          "Blue Fruit",
          "Orange Fruit",
          "Green Tree",
          "Black Grid",
          "Green Floral",
          "Pink Bunny"
        ]
      },
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005005270910767-red-floral-small",
        "optionValues": {
          "Pattern": "Red Floral",
          "Size": "Small"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/alabaster-tealight/main.avif",
        "available": true
      },
      {
        "sku": "1005005270910767-red-floral-medium",
        "optionValues": {
          "Pattern": "Red Floral",
          "Size": "Medium"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/alabaster-tealight/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005005270910767-red-floral-large",
        "optionValues": {
          "Pattern": "Red Floral",
          "Size": "Large"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/alabaster-tealight/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005005270910767-pineapple-small",
        "optionValues": {
          "Pattern": "Pineapple",
          "Size": "Small"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/alabaster-tealight/main.avif",
        "available": true
      },
      {
        "sku": "1005005270910767-pineapple-medium",
        "optionValues": {
          "Pattern": "Pineapple",
          "Size": "Medium"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/alabaster-tealight/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005005270910767-pineapple-large",
        "optionValues": {
          "Pattern": "Pineapple",
          "Size": "Large"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/alabaster-tealight/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005005270910767-blue-fruit-small",
        "optionValues": {
          "Pattern": "Blue Fruit",
          "Size": "Small"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/alabaster-tealight/main.avif",
        "available": true
      },
      {
        "sku": "1005005270910767-blue-fruit-medium",
        "optionValues": {
          "Pattern": "Blue Fruit",
          "Size": "Medium"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/alabaster-tealight/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005005270910767-blue-fruit-large",
        "optionValues": {
          "Pattern": "Blue Fruit",
          "Size": "Large"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/alabaster-tealight/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005005270910767-orange-fruit-small",
        "optionValues": {
          "Pattern": "Orange Fruit",
          "Size": "Small"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/alabaster-tealight/main.avif",
        "available": true
      },
      {
        "sku": "1005005270910767-orange-fruit-medium",
        "optionValues": {
          "Pattern": "Orange Fruit",
          "Size": "Medium"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/alabaster-tealight/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005005270910767-orange-fruit-large",
        "optionValues": {
          "Pattern": "Orange Fruit",
          "Size": "Large"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/alabaster-tealight/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005005270910767-green-tree-small",
        "optionValues": {
          "Pattern": "Green Tree",
          "Size": "Small"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/alabaster-tealight/main.avif",
        "available": true
      },
      {
        "sku": "1005005270910767-green-tree-medium",
        "optionValues": {
          "Pattern": "Green Tree",
          "Size": "Medium"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/alabaster-tealight/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005005270910767-green-tree-large",
        "optionValues": {
          "Pattern": "Green Tree",
          "Size": "Large"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/alabaster-tealight/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005005270910767-black-grid-small",
        "optionValues": {
          "Pattern": "Black Grid",
          "Size": "Small"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/alabaster-tealight/main.avif",
        "available": true
      },
      {
        "sku": "1005005270910767-black-grid-medium",
        "optionValues": {
          "Pattern": "Black Grid",
          "Size": "Medium"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/alabaster-tealight/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005005270910767-black-grid-large",
        "optionValues": {
          "Pattern": "Black Grid",
          "Size": "Large"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/alabaster-tealight/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005005270910767-green-floral-small",
        "optionValues": {
          "Pattern": "Green Floral",
          "Size": "Small"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/alabaster-tealight/main.avif",
        "available": true
      },
      {
        "sku": "1005005270910767-green-floral-medium",
        "optionValues": {
          "Pattern": "Green Floral",
          "Size": "Medium"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/alabaster-tealight/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005005270910767-green-floral-large",
        "optionValues": {
          "Pattern": "Green Floral",
          "Size": "Large"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/alabaster-tealight/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005005270910767-pink-bunny-small",
        "optionValues": {
          "Pattern": "Pink Bunny",
          "Size": "Small"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/alabaster-tealight/main.avif",
        "available": true
      },
      {
        "sku": "1005005270910767-pink-bunny-medium",
        "optionValues": {
          "Pattern": "Pink Bunny",
          "Size": "Medium"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/alabaster-tealight/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005005270910767-pink-bunny-large",
        "optionValues": {
          "Pattern": "Pink Bunny",
          "Size": "Large"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/alabaster-tealight/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "targetSlug": "sculpted-bookend",
    "sku": "1005005799283329",
    "name": {
      "en": "Natural Round Coconut Bowl"
    },
    "price": {
      "amount": 26,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/sculpted-bookend/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/sculpted-bookend/detail-1.avif",
      "/images/imported/aliexpress/sculpted-bookend/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative tray"
      },
      {
        "name": "Pack Size",
        "value": "2 pcs"
      },
      {
        "name": "Color",
        "value": "Natural"
      },
      {
        "name": "Suggested Use",
        "value": "Entryway catchall styling"
      },
      {
        "name": "Size",
        "value": "Small, Large"
      },
      {
        "name": "Shape",
        "value": "Round, Oval, Rectangular"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Round",
          "Oval",
          "Rectangular"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005005799283329-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/sculpted-bookend/main.webp",
        "available": true
      },
      {
        "sku": "1005005799283329-small-oval",
        "optionValues": {
          "Size": "Small",
          "Shape": "Oval"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/sculpted-bookend/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005005799283329-small-rectangular",
        "optionValues": {
          "Size": "Small",
          "Shape": "Rectangular"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/sculpted-bookend/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005005799283329-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/sculpted-bookend/main.webp",
        "available": true
      },
      {
        "sku": "1005005799283329-large-oval",
        "optionValues": {
          "Size": "Large",
          "Shape": "Oval"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/sculpted-bookend/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005005799283329-large-rectangular",
        "optionValues": {
          "Size": "Large",
          "Shape": "Rectangular"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/sculpted-bookend/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "targetSlug": "arched-oak-wall-hook",
    "sku": "1005005881589297",
    "name": {
      "en": "Frosted Glass Storage Case"
    },
    "price": {
      "amount": 6.99,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/arched-oak-wall-hook/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/arched-oak-wall-hook/detail-1.avif",
      "/images/imported/aliexpress/arched-oak-wall-hook/detail-fallback-1.jpg"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Cosmetic storage jar"
      },
      {
        "name": "Material",
        "value": "Frosted glass"
      },
      {
        "name": "Capacity",
        "value": "5g, 10g, 20g, 30g, 60g, 100g"
      },
      {
        "name": "Pack Size",
        "value": "10 pcs, 20 pcs, 50 pcs"
      },
      {
        "name": "Color",
        "value": "Frosted"
      },
      {
        "name": "Suggested Use",
        "value": "Cosmetic samples, travel jars, and vanity storage"
      }
    ],
    "options": [
      {
        "name": "Capacity",
        "values": [
          "5g",
          "10g",
          "20g",
          "30g",
          "60g",
          "100g"
        ]
      },
      {
        "name": "Pack Size",
        "values": [
          "10 pcs",
          "20 pcs",
          "50 pcs"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005005881589297-5g-10-pcs",
        "optionValues": {
          "Capacity": "5g",
          "Pack Size": "10 pcs"
        },
        "price": 6.99,
        "currency": "USD",
        "image": "/images/imported/aliexpress/arched-oak-wall-hook/main.avif",
        "available": true
      },
      {
        "sku": "1005005881589297-5g-20-pcs",
        "optionValues": {
          "Capacity": "5g",
          "Pack Size": "20 pcs"
        },
        "price": 6.99,
        "currency": "USD",
        "image": "/images/imported/aliexpress/arched-oak-wall-hook/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005005881589297-5g-50-pcs",
        "optionValues": {
          "Capacity": "5g",
          "Pack Size": "50 pcs"
        },
        "price": 6.99,
        "currency": "USD",
        "image": "/images/imported/aliexpress/arched-oak-wall-hook/detail-fallback-1.jpg",
        "available": true
      },
      {
        "sku": "1005005881589297-10g-10-pcs",
        "optionValues": {
          "Capacity": "10g",
          "Pack Size": "10 pcs"
        },
        "price": 6.99,
        "currency": "USD",
        "image": "/images/imported/aliexpress/arched-oak-wall-hook/main.avif",
        "available": true
      },
      {
        "sku": "1005005881589297-10g-20-pcs",
        "optionValues": {
          "Capacity": "10g",
          "Pack Size": "20 pcs"
        },
        "price": 6.99,
        "currency": "USD",
        "image": "/images/imported/aliexpress/arched-oak-wall-hook/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005005881589297-10g-50-pcs",
        "optionValues": {
          "Capacity": "10g",
          "Pack Size": "50 pcs"
        },
        "price": 6.99,
        "currency": "USD",
        "image": "/images/imported/aliexpress/arched-oak-wall-hook/detail-fallback-1.jpg",
        "available": true
      },
      {
        "sku": "1005005881589297-20g-10-pcs",
        "optionValues": {
          "Capacity": "20g",
          "Pack Size": "10 pcs"
        },
        "price": 6.99,
        "currency": "USD",
        "image": "/images/imported/aliexpress/arched-oak-wall-hook/main.avif",
        "available": true
      },
      {
        "sku": "1005005881589297-20g-20-pcs",
        "optionValues": {
          "Capacity": "20g",
          "Pack Size": "20 pcs"
        },
        "price": 6.99,
        "currency": "USD",
        "image": "/images/imported/aliexpress/arched-oak-wall-hook/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005005881589297-20g-50-pcs",
        "optionValues": {
          "Capacity": "20g",
          "Pack Size": "50 pcs"
        },
        "price": 6.99,
        "currency": "USD",
        "image": "/images/imported/aliexpress/arched-oak-wall-hook/detail-fallback-1.jpg",
        "available": true
      },
      {
        "sku": "1005005881589297-30g-10-pcs",
        "optionValues": {
          "Capacity": "30g",
          "Pack Size": "10 pcs"
        },
        "price": 6.99,
        "currency": "USD",
        "image": "/images/imported/aliexpress/arched-oak-wall-hook/main.avif",
        "available": true
      },
      {
        "sku": "1005005881589297-30g-20-pcs",
        "optionValues": {
          "Capacity": "30g",
          "Pack Size": "20 pcs"
        },
        "price": 6.99,
        "currency": "USD",
        "image": "/images/imported/aliexpress/arched-oak-wall-hook/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005005881589297-30g-50-pcs",
        "optionValues": {
          "Capacity": "30g",
          "Pack Size": "50 pcs"
        },
        "price": 6.99,
        "currency": "USD",
        "image": "/images/imported/aliexpress/arched-oak-wall-hook/detail-fallback-1.jpg",
        "available": true
      },
      {
        "sku": "1005005881589297-60g-10-pcs",
        "optionValues": {
          "Capacity": "60g",
          "Pack Size": "10 pcs"
        },
        "price": 6.99,
        "currency": "USD",
        "image": "/images/imported/aliexpress/arched-oak-wall-hook/main.avif",
        "available": true
      },
      {
        "sku": "1005005881589297-60g-20-pcs",
        "optionValues": {
          "Capacity": "60g",
          "Pack Size": "20 pcs"
        },
        "price": 6.99,
        "currency": "USD",
        "image": "/images/imported/aliexpress/arched-oak-wall-hook/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005005881589297-60g-50-pcs",
        "optionValues": {
          "Capacity": "60g",
          "Pack Size": "50 pcs"
        },
        "price": 6.99,
        "currency": "USD",
        "image": "/images/imported/aliexpress/arched-oak-wall-hook/detail-fallback-1.jpg",
        "available": true
      },
      {
        "sku": "1005005881589297-100g-10-pcs",
        "optionValues": {
          "Capacity": "100g",
          "Pack Size": "10 pcs"
        },
        "price": 6.99,
        "currency": "USD",
        "image": "/images/imported/aliexpress/arched-oak-wall-hook/main.avif",
        "available": true
      },
      {
        "sku": "1005005881589297-100g-20-pcs",
        "optionValues": {
          "Capacity": "100g",
          "Pack Size": "20 pcs"
        },
        "price": 6.99,
        "currency": "USD",
        "image": "/images/imported/aliexpress/arched-oak-wall-hook/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005005881589297-100g-50-pcs",
        "optionValues": {
          "Capacity": "100g",
          "Pack Size": "50 pcs"
        },
        "price": 6.99,
        "currency": "USD",
        "image": "/images/imported/aliexpress/arched-oak-wall-hook/detail-fallback-1.jpg",
        "available": true
      }
    ]
  },
  {
    "targetSlug": "linen-key-pocket",
    "sku": "1005005944515611",
    "name": {
      "en": "Mushroom Glass Vase"
    },
    "price": {
      "amount": 28,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/linen-key-pocket/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/linen-key-pocket/detail-1.webp",
      "/images/imported/aliexpress/linen-key-pocket/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative vessel"
      },
      {
        "name": "Material",
        "value": "Glass"
      },
      {
        "name": "Suggested Use",
        "value": "Desk styling and organization"
      },
      {
        "name": "Color",
        "value": "Amber, Sage Green, Smoke Gray"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      }
    ],
    "options": [
      {
        "name": "Color",
        "values": [
          "Amber",
          "Sage Green",
          "Smoke Gray"
        ]
      },
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005005944515611-amber-small",
        "optionValues": {
          "Color": "Amber",
          "Size": "Small"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/linen-key-pocket/main.avif",
        "available": true
      },
      {
        "sku": "1005005944515611-amber-medium",
        "optionValues": {
          "Color": "Amber",
          "Size": "Medium"
        },
        "price": 31,
        "currency": "USD",
        "image": "/images/imported/aliexpress/linen-key-pocket/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005005944515611-amber-large",
        "optionValues": {
          "Color": "Amber",
          "Size": "Large"
        },
        "price": 34,
        "currency": "USD",
        "image": "/images/imported/aliexpress/linen-key-pocket/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005005944515611-sage-green-small",
        "optionValues": {
          "Color": "Sage Green",
          "Size": "Small"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/linen-key-pocket/main.avif",
        "available": true
      },
      {
        "sku": "1005005944515611-sage-green-medium",
        "optionValues": {
          "Color": "Sage Green",
          "Size": "Medium"
        },
        "price": 31,
        "currency": "USD",
        "image": "/images/imported/aliexpress/linen-key-pocket/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005005944515611-sage-green-large",
        "optionValues": {
          "Color": "Sage Green",
          "Size": "Large"
        },
        "price": 34,
        "currency": "USD",
        "image": "/images/imported/aliexpress/linen-key-pocket/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005005944515611-smoke-gray-small",
        "optionValues": {
          "Color": "Smoke Gray",
          "Size": "Small"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/linen-key-pocket/main.avif",
        "available": true
      },
      {
        "sku": "1005005944515611-smoke-gray-medium",
        "optionValues": {
          "Color": "Smoke Gray",
          "Size": "Medium"
        },
        "price": 31,
        "currency": "USD",
        "image": "/images/imported/aliexpress/linen-key-pocket/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005005944515611-smoke-gray-large",
        "optionValues": {
          "Color": "Smoke Gray",
          "Size": "Large"
        },
        "price": 34,
        "currency": "USD",
        "image": "/images/imported/aliexpress/linen-key-pocket/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "targetSlug": "brass-mail-cup",
    "sku": "1005005950217598",
    "name": {
      "en": "Linen Storage Bag"
    },
    "price": {
      "amount": 26,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/brass-mail-cup/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/brass-mail-cup/detail-1.avif",
      "/images/imported/aliexpress/brass-mail-cup/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Storage accent"
      },
      {
        "name": "Material",
        "value": "Cotton linen fabric"
      },
      {
        "name": "Suggested Use",
        "value": "Cosmetic samples, travel jars, and vanity storage"
      },
      {
        "name": "Color",
        "value": "Natural, Taupe, Ivory"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      }
    ],
    "options": [
      {
        "name": "Color",
        "values": [
          "Natural",
          "Taupe",
          "Ivory"
        ]
      },
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005005950217598-natural-small",
        "optionValues": {
          "Color": "Natural",
          "Size": "Small"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/brass-mail-cup/main.webp",
        "available": true
      },
      {
        "sku": "1005005950217598-natural-medium",
        "optionValues": {
          "Color": "Natural",
          "Size": "Medium"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/brass-mail-cup/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005005950217598-natural-large",
        "optionValues": {
          "Color": "Natural",
          "Size": "Large"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/brass-mail-cup/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005005950217598-taupe-small",
        "optionValues": {
          "Color": "Taupe",
          "Size": "Small"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/brass-mail-cup/main.webp",
        "available": true
      },
      {
        "sku": "1005005950217598-taupe-medium",
        "optionValues": {
          "Color": "Taupe",
          "Size": "Medium"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/brass-mail-cup/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005005950217598-taupe-large",
        "optionValues": {
          "Color": "Taupe",
          "Size": "Large"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/brass-mail-cup/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005005950217598-ivory-small",
        "optionValues": {
          "Color": "Ivory",
          "Size": "Small"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/brass-mail-cup/main.webp",
        "available": true
      },
      {
        "sku": "1005005950217598-ivory-medium",
        "optionValues": {
          "Color": "Ivory",
          "Size": "Medium"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/brass-mail-cup/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005005950217598-ivory-large",
        "optionValues": {
          "Color": "Ivory",
          "Size": "Large"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/brass-mail-cup/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "targetSlug": "ribbed-porcelain-posy-vase",
    "sku": "1005006014294319",
    "name": {
      "en": "Ceramic Vase"
    },
    "price": {
      "amount": 22,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/ribbed-porcelain-posy-vase/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/ribbed-porcelain-posy-vase/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Cosmetic storage jar"
      },
      {
        "name": "Material",
        "value": "Ceramic"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or plant styling"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      },
      {
        "name": "Shape",
        "value": "Bud, Bottle, Round"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Bud",
          "Bottle",
          "Round"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005006014294319-small-bud",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bud"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ribbed-porcelain-posy-vase/main.webp",
        "available": true
      },
      {
        "sku": "1005006014294319-small-bottle",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bottle"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ribbed-porcelain-posy-vase/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005006014294319-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ribbed-porcelain-posy-vase/main.webp",
        "available": true
      },
      {
        "sku": "1005006014294319-medium-bud",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bud"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ribbed-porcelain-posy-vase/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005006014294319-medium-bottle",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bottle"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ribbed-porcelain-posy-vase/main.webp",
        "available": true
      },
      {
        "sku": "1005006014294319-medium-round",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Round"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ribbed-porcelain-posy-vase/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005006014294319-large-bud",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bud"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ribbed-porcelain-posy-vase/main.webp",
        "available": true
      },
      {
        "sku": "1005006014294319-large-bottle",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bottle"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ribbed-porcelain-posy-vase/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005006014294319-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ribbed-porcelain-posy-vase/main.webp",
        "available": true
      }
    ]
  },
  {
    "targetSlug": "smoked-glass-stem-vase",
    "sku": "1005006020034171",
    "name": {
      "en": "Ceramic Tray"
    },
    "price": {
      "amount": 22,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/smoked-glass-stem-vase/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/smoked-glass-stem-vase/detail-1.webp",
      "/images/imported/aliexpress/smoked-glass-stem-vase/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative tray"
      },
      {
        "name": "Material",
        "value": "Ceramic"
      },
      {
        "name": "Suggested Use",
        "value": "Desk styling and organization"
      },
      {
        "name": "Color",
        "value": "Orange, Green, Blue, Pink"
      },
      {
        "name": "Size",
        "value": "Small, Large"
      }
    ],
    "options": [
      {
        "name": "Color",
        "values": [
          "Orange",
          "Green",
          "Blue",
          "Pink"
        ]
      },
      {
        "name": "Size",
        "values": [
          "Small",
          "Large"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005006020034171-orange-small",
        "optionValues": {
          "Color": "Orange",
          "Size": "Small"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/smoked-glass-stem-vase/main.avif",
        "available": true
      },
      {
        "sku": "1005006020034171-orange-large",
        "optionValues": {
          "Color": "Orange",
          "Size": "Large"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/smoked-glass-stem-vase/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005006020034171-green-small",
        "optionValues": {
          "Color": "Green",
          "Size": "Small"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/smoked-glass-stem-vase/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005006020034171-green-large",
        "optionValues": {
          "Color": "Green",
          "Size": "Large"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/smoked-glass-stem-vase/main.avif",
        "available": true
      },
      {
        "sku": "1005006020034171-blue-small",
        "optionValues": {
          "Color": "Blue",
          "Size": "Small"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/smoked-glass-stem-vase/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005006020034171-blue-large",
        "optionValues": {
          "Color": "Blue",
          "Size": "Large"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/smoked-glass-stem-vase/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005006020034171-pink-small",
        "optionValues": {
          "Color": "Pink",
          "Size": "Small"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/smoked-glass-stem-vase/main.avif",
        "available": true
      },
      {
        "sku": "1005006020034171-pink-large",
        "optionValues": {
          "Color": "Pink",
          "Size": "Large"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/smoked-glass-stem-vase/detail-1.webp",
        "available": true
      }
    ]
  },
  {
    "targetSlug": "washed-linen-runner",
    "sku": "1005006207796727",
    "name": {
      "en": "Ceramic Tray"
    },
    "price": {
      "amount": 20,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/washed-linen-runner/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/washed-linen-runner/detail-1.webp",
      "/images/imported/aliexpress/washed-linen-runner/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Cosmetic storage jar"
      },
      {
        "name": "Material",
        "value": "Ceramic"
      },
      {
        "name": "Suggested Use",
        "value": "Desk styling and organization"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      },
      {
        "name": "Shape",
        "value": "Bud, Bottle, Round, Oval, Rectangular"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Bud",
          "Bottle",
          "Round",
          "Oval",
          "Rectangular"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005006207796727-small-bud",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bud"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/washed-linen-runner/main.avif",
        "available": true
      },
      {
        "sku": "1005006207796727-small-bottle",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bottle"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/washed-linen-runner/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005006207796727-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/washed-linen-runner/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005006207796727-small-oval",
        "optionValues": {
          "Size": "Small",
          "Shape": "Oval"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/washed-linen-runner/main.avif",
        "available": true
      },
      {
        "sku": "1005006207796727-small-rectangular",
        "optionValues": {
          "Size": "Small",
          "Shape": "Rectangular"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/washed-linen-runner/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005006207796727-medium-bud",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bud"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/washed-linen-runner/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005006207796727-medium-bottle",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bottle"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/washed-linen-runner/main.avif",
        "available": true
      },
      {
        "sku": "1005006207796727-medium-round",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Round"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/washed-linen-runner/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005006207796727-medium-oval",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Oval"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/washed-linen-runner/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005006207796727-medium-rectangular",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Rectangular"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/washed-linen-runner/main.avif",
        "available": true
      },
      {
        "sku": "1005006207796727-large-bud",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bud"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/washed-linen-runner/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005006207796727-large-bottle",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bottle"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/washed-linen-runner/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005006207796727-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/washed-linen-runner/main.avif",
        "available": true
      },
      {
        "sku": "1005006207796727-large-oval",
        "optionValues": {
          "Size": "Large",
          "Shape": "Oval"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/washed-linen-runner/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005006207796727-large-rectangular",
        "optionValues": {
          "Size": "Large",
          "Shape": "Rectangular"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/washed-linen-runner/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "targetSlug": "marble-flower-cup",
    "sku": "1005006266533639",
    "name": {
      "en": "Cork Glass Bottle Set"
    },
    "price": {
      "amount": 21,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/marble-flower-cup/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/marble-flower-cup/detail-1.webp"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Cosmetic storage jar"
      },
      {
        "name": "Material",
        "value": "Glass"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or plant styling"
      },
      {
        "name": "Shape",
        "value": "Tall Bottle, Round Bottle, Flat Bottle, Mini Bottle, Oval Bottle, Cylinder Bottle"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      }
    ],
    "options": [
      {
        "name": "Shape",
        "values": [
          "Tall Bottle",
          "Round Bottle",
          "Flat Bottle",
          "Mini Bottle",
          "Oval Bottle",
          "Cylinder Bottle"
        ]
      },
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005006266533639-tall-bottle-small",
        "optionValues": {
          "Shape": "Tall Bottle",
          "Size": "Small"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/marble-flower-cup/main.avif",
        "available": true
      },
      {
        "sku": "1005006266533639-tall-bottle-medium",
        "optionValues": {
          "Shape": "Tall Bottle",
          "Size": "Medium"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/marble-flower-cup/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005006266533639-tall-bottle-large",
        "optionValues": {
          "Shape": "Tall Bottle",
          "Size": "Large"
        },
        "price": 27,
        "currency": "USD",
        "image": "/images/imported/aliexpress/marble-flower-cup/main.avif",
        "available": true
      },
      {
        "sku": "1005006266533639-round-bottle-small",
        "optionValues": {
          "Shape": "Round Bottle",
          "Size": "Small"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/marble-flower-cup/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005006266533639-round-bottle-medium",
        "optionValues": {
          "Shape": "Round Bottle",
          "Size": "Medium"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/marble-flower-cup/main.avif",
        "available": true
      },
      {
        "sku": "1005006266533639-round-bottle-large",
        "optionValues": {
          "Shape": "Round Bottle",
          "Size": "Large"
        },
        "price": 27,
        "currency": "USD",
        "image": "/images/imported/aliexpress/marble-flower-cup/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005006266533639-flat-bottle-small",
        "optionValues": {
          "Shape": "Flat Bottle",
          "Size": "Small"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/marble-flower-cup/main.avif",
        "available": true
      },
      {
        "sku": "1005006266533639-flat-bottle-medium",
        "optionValues": {
          "Shape": "Flat Bottle",
          "Size": "Medium"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/marble-flower-cup/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005006266533639-flat-bottle-large",
        "optionValues": {
          "Shape": "Flat Bottle",
          "Size": "Large"
        },
        "price": 27,
        "currency": "USD",
        "image": "/images/imported/aliexpress/marble-flower-cup/main.avif",
        "available": true
      },
      {
        "sku": "1005006266533639-mini-bottle-small",
        "optionValues": {
          "Shape": "Mini Bottle",
          "Size": "Small"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/marble-flower-cup/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005006266533639-mini-bottle-medium",
        "optionValues": {
          "Shape": "Mini Bottle",
          "Size": "Medium"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/marble-flower-cup/main.avif",
        "available": true
      },
      {
        "sku": "1005006266533639-mini-bottle-large",
        "optionValues": {
          "Shape": "Mini Bottle",
          "Size": "Large"
        },
        "price": 27,
        "currency": "USD",
        "image": "/images/imported/aliexpress/marble-flower-cup/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005006266533639-oval-bottle-small",
        "optionValues": {
          "Shape": "Oval Bottle",
          "Size": "Small"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/marble-flower-cup/main.avif",
        "available": true
      },
      {
        "sku": "1005006266533639-oval-bottle-medium",
        "optionValues": {
          "Shape": "Oval Bottle",
          "Size": "Medium"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/marble-flower-cup/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005006266533639-oval-bottle-large",
        "optionValues": {
          "Shape": "Oval Bottle",
          "Size": "Large"
        },
        "price": 27,
        "currency": "USD",
        "image": "/images/imported/aliexpress/marble-flower-cup/main.avif",
        "available": true
      },
      {
        "sku": "1005006266533639-cylinder-bottle-small",
        "optionValues": {
          "Shape": "Cylinder Bottle",
          "Size": "Small"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/marble-flower-cup/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005006266533639-cylinder-bottle-medium",
        "optionValues": {
          "Shape": "Cylinder Bottle",
          "Size": "Medium"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/marble-flower-cup/main.avif",
        "available": true
      },
      {
        "sku": "1005006266533639-cylinder-bottle-large",
        "optionValues": {
          "Shape": "Cylinder Bottle",
          "Size": "Large"
        },
        "price": 27,
        "currency": "USD",
        "image": "/images/imported/aliexpress/marble-flower-cup/detail-1.webp",
        "available": true
      }
    ]
  },
  {
    "targetSlug": "opal-glass-table-lamp",
    "sku": "1005006320129454",
    "name": {
      "en": "Eyeglass Storage Bag"
    },
    "price": {
      "amount": 28,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/opal-glass-table-lamp/detail-1.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/opal-glass-table-lamp/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Eyeglass pouch"
      },
      {
        "name": "Material",
        "value": "Soft linen-look fabric"
      },
      {
        "name": "Pack Size",
        "value": "1 pcs"
      },
      {
        "name": "Suggested Use",
        "value": "Eyeglasses, sunglasses, and small accessory storage"
      },
      {
        "name": "Color",
        "value": "Gray, Pink, Beige, Lavender, Blue, Green"
      }
    ],
    "options": [
      {
        "name": "Color",
        "values": [
          "Gray",
          "Pink",
          "Beige",
          "Lavender",
          "Blue",
          "Green"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005006320129454-gray",
        "optionValues": {
          "Color": "Gray"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/opal-glass-table-lamp/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005006320129454-pink",
        "optionValues": {
          "Color": "Pink"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/opal-glass-table-lamp/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005006320129454-beige",
        "optionValues": {
          "Color": "Beige"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/opal-glass-table-lamp/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005006320129454-lavender",
        "optionValues": {
          "Color": "Lavender"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/opal-glass-table-lamp/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005006320129454-blue",
        "optionValues": {
          "Color": "Blue"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/opal-glass-table-lamp/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005006320129454-green",
        "optionValues": {
          "Color": "Green"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/opal-glass-table-lamp/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "targetSlug": "ceramic-lantern-lamp",
    "sku": "1005006335174521",
    "name": {
      "en": "Hook"
    },
    "price": {
      "amount": 21,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/ceramic-lantern-lamp/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/ceramic-lantern-lamp/detail-1.webp",
      "/images/imported/aliexpress/ceramic-lantern-lamp/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Storage accent"
      },
      {
        "name": "Suggested Use",
        "value": "Entryway catchall styling"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      }
    ],
    "options": [
      {
        "name": "Finish",
        "values": [
          "Natural",
          "Dark"
        ]
      },
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005006335174521-natural-small",
        "optionValues": {
          "Finish": "Natural",
          "Size": "Small"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-lantern-lamp/main.avif",
        "available": true
      },
      {
        "sku": "1005006335174521-natural-medium",
        "optionValues": {
          "Finish": "Natural",
          "Size": "Medium"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-lantern-lamp/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005006335174521-natural-large",
        "optionValues": {
          "Finish": "Natural",
          "Size": "Large"
        },
        "price": 27,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-lantern-lamp/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005006335174521-dark-small",
        "optionValues": {
          "Finish": "Dark",
          "Size": "Small"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-lantern-lamp/main.avif",
        "available": true
      },
      {
        "sku": "1005006335174521-dark-medium",
        "optionValues": {
          "Finish": "Dark",
          "Size": "Medium"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-lantern-lamp/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005006335174521-dark-large",
        "optionValues": {
          "Finish": "Dark",
          "Size": "Large"
        },
        "price": 27,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-lantern-lamp/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "targetSlug": "smoked-glass-oil-lamp",
    "sku": "1005006504738846",
    "name": {
      "en": "Glass Vase"
    },
    "price": {
      "amount": 32,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/smoked-glass-oil-lamp/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/smoked-glass-oil-lamp/detail-1.webp",
      "/images/imported/aliexpress/smoked-glass-oil-lamp/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative vessel"
      },
      {
        "name": "Material",
        "value": "Glass"
      },
      {
        "name": "Suggested Use",
        "value": "Desk styling and organization"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      },
      {
        "name": "Shape",
        "value": "Bud, Bottle, Round"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Bud",
          "Bottle",
          "Round"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005006504738846-small-bud",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bud"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/smoked-glass-oil-lamp/main.avif",
        "available": true
      },
      {
        "sku": "1005006504738846-small-bottle",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bottle"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/smoked-glass-oil-lamp/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005006504738846-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/smoked-glass-oil-lamp/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005006504738846-medium-bud",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bud"
        },
        "price": 35,
        "currency": "USD",
        "image": "/images/imported/aliexpress/smoked-glass-oil-lamp/main.avif",
        "available": true
      },
      {
        "sku": "1005006504738846-medium-bottle",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bottle"
        },
        "price": 35,
        "currency": "USD",
        "image": "/images/imported/aliexpress/smoked-glass-oil-lamp/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005006504738846-medium-round",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Round"
        },
        "price": 35,
        "currency": "USD",
        "image": "/images/imported/aliexpress/smoked-glass-oil-lamp/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005006504738846-large-bud",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bud"
        },
        "price": 38,
        "currency": "USD",
        "image": "/images/imported/aliexpress/smoked-glass-oil-lamp/main.avif",
        "available": true
      },
      {
        "sku": "1005006504738846-large-bottle",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bottle"
        },
        "price": 38,
        "currency": "USD",
        "image": "/images/imported/aliexpress/smoked-glass-oil-lamp/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005006504738846-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 38,
        "currency": "USD",
        "image": "/images/imported/aliexpress/smoked-glass-oil-lamp/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "targetSlug": "cedar-match-cloche",
    "sku": "1005006901966823",
    "name": {
      "en": "Natural Vintage Wood Hook"
    },
    "price": {
      "amount": 19,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/cedar-match-cloche/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/cedar-match-cloche/detail-1.avif",
      "/images/imported/aliexpress/cedar-match-cloche/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Storage accent"
      },
      {
        "name": "Material",
        "value": "Wood"
      },
      {
        "name": "Color",
        "value": "Natural"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or small-room styling"
      },
      {
        "name": "Pack Size",
        "value": "1 pcs, 2 pcs, 5 pcs"
      }
    ],
    "options": [
      {
        "name": "Pack Size",
        "values": [
          "1 pcs",
          "2 pcs",
          "5 pcs"
        ]
      },
      {
        "name": "Mount Type",
        "values": [
          "Wall Mounted",
          "Door Mounted"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005006901966823-1-pcs-wall-mounted",
        "optionValues": {
          "Pack Size": "1 pcs",
          "Mount Type": "Wall Mounted"
        },
        "price": 19,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cedar-match-cloche/main.webp",
        "available": true
      },
      {
        "sku": "1005006901966823-1-pcs-door-mounted",
        "optionValues": {
          "Pack Size": "1 pcs",
          "Mount Type": "Door Mounted"
        },
        "price": 19,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cedar-match-cloche/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005006901966823-2-pcs-wall-mounted",
        "optionValues": {
          "Pack Size": "2 pcs",
          "Mount Type": "Wall Mounted"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cedar-match-cloche/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005006901966823-2-pcs-door-mounted",
        "optionValues": {
          "Pack Size": "2 pcs",
          "Mount Type": "Door Mounted"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cedar-match-cloche/main.webp",
        "available": true
      },
      {
        "sku": "1005006901966823-5-pcs-wall-mounted",
        "optionValues": {
          "Pack Size": "5 pcs",
          "Mount Type": "Wall Mounted"
        },
        "price": 27,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cedar-match-cloche/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005006901966823-5-pcs-door-mounted",
        "optionValues": {
          "Pack Size": "5 pcs",
          "Mount Type": "Door Mounted"
        },
        "price": 27,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cedar-match-cloche/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "targetSlug": "linen-desk-mat",
    "sku": "1005006939520860",
    "name": {
      "en": "Natural Stone Plate"
    },
    "price": {
      "amount": 21,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/linen-desk-mat/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/linen-desk-mat/detail-1.avif",
      "/images/imported/aliexpress/linen-desk-mat/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative tray"
      },
      {
        "name": "Material",
        "value": "Stone"
      },
      {
        "name": "Pack Size",
        "value": "1 pcs"
      },
      {
        "name": "Color",
        "value": "Natural"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or small-room styling"
      },
      {
        "name": "Size",
        "value": "Small, Large"
      },
      {
        "name": "Shape",
        "value": "Round, Oval, Rectangular"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Round",
          "Oval",
          "Rectangular"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005006939520860-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/linen-desk-mat/main.webp",
        "available": true
      },
      {
        "sku": "1005006939520860-small-oval",
        "optionValues": {
          "Size": "Small",
          "Shape": "Oval"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/linen-desk-mat/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005006939520860-small-rectangular",
        "optionValues": {
          "Size": "Small",
          "Shape": "Rectangular"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/linen-desk-mat/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005006939520860-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/linen-desk-mat/main.webp",
        "available": true
      },
      {
        "sku": "1005006939520860-large-oval",
        "optionValues": {
          "Size": "Large",
          "Shape": "Oval"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/linen-desk-mat/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005006939520860-large-rectangular",
        "optionValues": {
          "Size": "Large",
          "Shape": "Rectangular"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/linen-desk-mat/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "targetSlug": "ash-pencil-cup",
    "sku": "1005006949786673",
    "name": {
      "en": "Wood Hook"
    },
    "price": {
      "amount": 22,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/ash-pencil-cup/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/ash-pencil-cup/detail-1.webp",
      "/images/imported/aliexpress/ash-pencil-cup/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Storage accent"
      },
      {
        "name": "Material",
        "value": "Wood"
      },
      {
        "name": "Suggested Use",
        "value": "Entryway catchall styling"
      },
      {
        "name": "Size",
        "value": "Small, Large"
      },
      {
        "name": "Shape",
        "value": "Round, Oval, Rectangular"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Round",
          "Oval",
          "Rectangular"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005006949786673-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ash-pencil-cup/main.avif",
        "available": true
      },
      {
        "sku": "1005006949786673-small-oval",
        "optionValues": {
          "Size": "Small",
          "Shape": "Oval"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ash-pencil-cup/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005006949786673-small-rectangular",
        "optionValues": {
          "Size": "Small",
          "Shape": "Rectangular"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ash-pencil-cup/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005006949786673-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ash-pencil-cup/main.avif",
        "available": true
      },
      {
        "sku": "1005006949786673-large-oval",
        "optionValues": {
          "Size": "Large",
          "Shape": "Oval"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ash-pencil-cup/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005006949786673-large-rectangular",
        "optionValues": {
          "Size": "Large",
          "Shape": "Rectangular"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ash-pencil-cup/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "targetSlug": "brass-paper-rail",
    "sku": "1005007178266623",
    "name": {
      "en": "Hook"
    },
    "price": {
      "amount": 26,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/brass-paper-rail/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/brass-paper-rail/detail-1.webp",
      "/images/imported/aliexpress/brass-paper-rail/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Storage accent"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or small-room styling"
      },
      {
        "name": "Pack Size",
        "value": "1 pcs, 2 pcs, 5 pcs"
      }
    ],
    "options": [
      {
        "name": "Pack Size",
        "values": [
          "1 pcs",
          "2 pcs",
          "5 pcs"
        ]
      },
      {
        "name": "Mount Type",
        "values": [
          "Wall Mounted",
          "Door Mounted"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005007178266623-1-pcs-wall-mounted",
        "optionValues": {
          "Pack Size": "1 pcs",
          "Mount Type": "Wall Mounted"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/brass-paper-rail/main.avif",
        "available": true
      },
      {
        "sku": "1005007178266623-1-pcs-door-mounted",
        "optionValues": {
          "Pack Size": "1 pcs",
          "Mount Type": "Door Mounted"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/brass-paper-rail/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005007178266623-2-pcs-wall-mounted",
        "optionValues": {
          "Pack Size": "2 pcs",
          "Mount Type": "Wall Mounted"
        },
        "price": 30,
        "currency": "USD",
        "image": "/images/imported/aliexpress/brass-paper-rail/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005007178266623-2-pcs-door-mounted",
        "optionValues": {
          "Pack Size": "2 pcs",
          "Mount Type": "Door Mounted"
        },
        "price": 30,
        "currency": "USD",
        "image": "/images/imported/aliexpress/brass-paper-rail/main.avif",
        "available": true
      },
      {
        "sku": "1005007178266623-5-pcs-wall-mounted",
        "optionValues": {
          "Pack Size": "5 pcs",
          "Mount Type": "Wall Mounted"
        },
        "price": 34,
        "currency": "USD",
        "image": "/images/imported/aliexpress/brass-paper-rail/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005007178266623-5-pcs-door-mounted",
        "optionValues": {
          "Pack Size": "5 pcs",
          "Mount Type": "Door Mounted"
        },
        "price": 34,
        "currency": "USD",
        "image": "/images/imported/aliexpress/brass-paper-rail/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "targetSlug": "ceramic-cable-cove",
    "sku": "1005007180775278",
    "name": {
      "en": "White Black Ceramic Tray"
    },
    "price": {
      "amount": 22,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/ceramic-cable-cove/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/ceramic-cable-cove/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative tray"
      },
      {
        "name": "Material",
        "value": "Ceramic"
      },
      {
        "name": "Color",
        "value": "Black Checker, Green Checker"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or small-room styling"
      },
      {
        "name": "Size",
        "value": "Small, Large"
      }
    ],
    "options": [
      {
        "name": "Color",
        "values": [
          "Black Checker",
          "Green Checker"
        ]
      },
      {
        "name": "Size",
        "values": [
          "Small",
          "Large"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005007180775278-black-checker-small",
        "optionValues": {
          "Color": "Black Checker",
          "Size": "Small"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-cable-cove/main.webp",
        "available": true
      },
      {
        "sku": "1005007180775278-black-checker-large",
        "optionValues": {
          "Color": "Black Checker",
          "Size": "Large"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-cable-cove/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005007180775278-green-checker-small",
        "optionValues": {
          "Color": "Green Checker",
          "Size": "Small"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-cable-cove/main.webp",
        "available": true
      },
      {
        "sku": "1005007180775278-green-checker-large",
        "optionValues": {
          "Color": "Green Checker",
          "Size": "Large"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-cable-cove/detail-2.avif",
        "available": true
      }
    ]
  }
];

const appendedReviewProducts: ImportedReviewProduct[] = [
  {
    "slug": "strong-self-adhesive-hooks-heavy-duty-wall-hooks-transparent-hangers-door-key-towel-stainless-st",
    "categorySlug": "entryway-objects",
    "sku": "1005007275370117",
    "name": {
      "en": "Self Adhesive Wall Hooks"
    },
    "price": {
      "amount": 18,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/strong-self-adhesive-hooks-heavy-duty-wall-hooks-transparent-hangers-door-key-towel-stainless-st/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/strong-self-adhesive-hooks-heavy-duty-wall-hooks-transparent-hangers-door-key-towel-stainless-st/detail-1.webp"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Storage accent"
      },
      {
        "name": "Material",
        "value": "Metal"
      },
      {
        "name": "Suggested Use",
        "value": "Entryway catchall styling"
      },
      {
        "name": "Color",
        "value": "Silver, Pink, Black"
      },
      {
        "name": "Size",
        "value": "Small, Large"
      }
    ],
    "options": [
      {
        "name": "Color",
        "values": [
          "Silver",
          "Pink",
          "Black"
        ]
      },
      {
        "name": "Size",
        "values": [
          "Small",
          "Large"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005007275370117-silver-small",
        "optionValues": {
          "Color": "Silver",
          "Size": "Small"
        },
        "price": 18,
        "currency": "USD",
        "image": "/images/imported/aliexpress/strong-self-adhesive-hooks-heavy-duty-wall-hooks-transparent-hangers-door-key-towel-stainless-st/main.avif",
        "available": true
      },
      {
        "sku": "1005007275370117-silver-large",
        "optionValues": {
          "Color": "Silver",
          "Size": "Large"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/strong-self-adhesive-hooks-heavy-duty-wall-hooks-transparent-hangers-door-key-towel-stainless-st/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005007275370117-pink-small",
        "optionValues": {
          "Color": "Pink",
          "Size": "Small"
        },
        "price": 18,
        "currency": "USD",
        "image": "/images/imported/aliexpress/strong-self-adhesive-hooks-heavy-duty-wall-hooks-transparent-hangers-door-key-towel-stainless-st/main.avif",
        "available": true
      },
      {
        "sku": "1005007275370117-pink-large",
        "optionValues": {
          "Color": "Pink",
          "Size": "Large"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/strong-self-adhesive-hooks-heavy-duty-wall-hooks-transparent-hangers-door-key-towel-stainless-st/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005007275370117-black-small",
        "optionValues": {
          "Color": "Black",
          "Size": "Small"
        },
        "price": 18,
        "currency": "USD",
        "image": "/images/imported/aliexpress/strong-self-adhesive-hooks-heavy-duty-wall-hooks-transparent-hangers-door-key-towel-stainless-st/main.avif",
        "available": true
      },
      {
        "sku": "1005007275370117-black-large",
        "optionValues": {
          "Color": "Black",
          "Size": "Large"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/strong-self-adhesive-hooks-heavy-duty-wall-hooks-transparent-hangers-door-key-towel-stainless-st/detail-1.webp",
        "available": true
      }
    ]
  },
  {
    "slug": "2pcs-rectangular-ceramic-storage-tray-bathroom-jewelry-dish-ganizer-ring-brush-holder-home-bar-h",
    "categorySlug": "entryway-objects",
    "sku": "1005007510851143",
    "name": {
      "en": "Rectangular Ceramic Tray"
    },
    "price": {
      "amount": 18,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/2pcs-rectangular-ceramic-storage-tray-bathroom-jewelry-dish-ganizer-ring-brush-holder-home-bar-h/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/2pcs-rectangular-ceramic-storage-tray-bathroom-jewelry-dish-ganizer-ring-brush-holder-home-bar-h/detail-1.avif",
      "/images/imported/aliexpress/2pcs-rectangular-ceramic-storage-tray-bathroom-jewelry-dish-ganizer-ring-brush-holder-home-bar-h/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative tray"
      },
      {
        "name": "Material",
        "value": "Ceramic"
      },
      {
        "name": "Pack Size",
        "value": "2 pcs"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or small-room styling"
      },
      {
        "name": "Size",
        "value": "Small, Large"
      },
      {
        "name": "Shape",
        "value": "Round, Oval, Rectangular"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Round",
          "Oval",
          "Rectangular"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005007510851143-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 18,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2pcs-rectangular-ceramic-storage-tray-bathroom-jewelry-dish-ganizer-ring-brush-holder-home-bar-h/main.webp",
        "available": true
      },
      {
        "sku": "1005007510851143-small-oval",
        "optionValues": {
          "Size": "Small",
          "Shape": "Oval"
        },
        "price": 18,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2pcs-rectangular-ceramic-storage-tray-bathroom-jewelry-dish-ganizer-ring-brush-holder-home-bar-h/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005007510851143-small-rectangular",
        "optionValues": {
          "Size": "Small",
          "Shape": "Rectangular"
        },
        "price": 18,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2pcs-rectangular-ceramic-storage-tray-bathroom-jewelry-dish-ganizer-ring-brush-holder-home-bar-h/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005007510851143-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2pcs-rectangular-ceramic-storage-tray-bathroom-jewelry-dish-ganizer-ring-brush-holder-home-bar-h/main.webp",
        "available": true
      },
      {
        "sku": "1005007510851143-large-oval",
        "optionValues": {
          "Size": "Large",
          "Shape": "Oval"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2pcs-rectangular-ceramic-storage-tray-bathroom-jewelry-dish-ganizer-ring-brush-holder-home-bar-h/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005007510851143-large-rectangular",
        "optionValues": {
          "Size": "Large",
          "Shape": "Rectangular"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2pcs-rectangular-ceramic-storage-tray-bathroom-jewelry-dish-ganizer-ring-brush-holder-home-bar-h/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "vintage-ceramic-storage-tray-floral-wooden-high-legged-tray-home-aromatherapy-tea-fruit-storage-",
    "categorySlug": "entryway-objects",
    "sku": "1005007628822218",
    "name": {
      "en": "Vintage Floral Ceramic Tray"
    },
    "price": {
      "amount": 28,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/vintage-ceramic-storage-tray-floral-wooden-high-legged-tray-home-aromatherapy-tea-fruit-storage-/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/vintage-ceramic-storage-tray-floral-wooden-high-legged-tray-home-aromatherapy-tea-fruit-storage-/detail-1.avif",
      "/images/imported/aliexpress/vintage-ceramic-storage-tray-floral-wooden-high-legged-tray-home-aromatherapy-tea-fruit-storage-/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative tray"
      },
      {
        "name": "Material",
        "value": "Ceramic"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or small-room styling"
      },
      {
        "name": "Size",
        "value": "Small, Large"
      },
      {
        "name": "Shape",
        "value": "Round, Oval, Rectangular"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Round",
          "Oval",
          "Rectangular"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005007628822218-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/vintage-ceramic-storage-tray-floral-wooden-high-legged-tray-home-aromatherapy-tea-fruit-storage-/main.webp",
        "available": true
      },
      {
        "sku": "1005007628822218-small-oval",
        "optionValues": {
          "Size": "Small",
          "Shape": "Oval"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/vintage-ceramic-storage-tray-floral-wooden-high-legged-tray-home-aromatherapy-tea-fruit-storage-/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005007628822218-small-rectangular",
        "optionValues": {
          "Size": "Small",
          "Shape": "Rectangular"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/vintage-ceramic-storage-tray-floral-wooden-high-legged-tray-home-aromatherapy-tea-fruit-storage-/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005007628822218-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 31,
        "currency": "USD",
        "image": "/images/imported/aliexpress/vintage-ceramic-storage-tray-floral-wooden-high-legged-tray-home-aromatherapy-tea-fruit-storage-/main.webp",
        "available": true
      },
      {
        "sku": "1005007628822218-large-oval",
        "optionValues": {
          "Size": "Large",
          "Shape": "Oval"
        },
        "price": 31,
        "currency": "USD",
        "image": "/images/imported/aliexpress/vintage-ceramic-storage-tray-floral-wooden-high-legged-tray-home-aromatherapy-tea-fruit-storage-/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005007628822218-large-rectangular",
        "optionValues": {
          "Size": "Large",
          "Shape": "Rectangular"
        },
        "price": 31,
        "currency": "USD",
        "image": "/images/imported/aliexpress/vintage-ceramic-storage-tray-floral-wooden-high-legged-tray-home-aromatherapy-tea-fruit-storage-/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "ceramic-hand-pinch-miniature-flower-vase-handmade-creative-porcelain-fresh-flowervase-diy-craft-",
    "categorySlug": "tabletop-vessels",
    "sku": "1005008059948283",
    "name": {
      "en": "Ceramic Vase"
    },
    "price": {
      "amount": 17,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/ceramic-hand-pinch-miniature-flower-vase-handmade-creative-porcelain-fresh-flowervase-diy-craft-/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/ceramic-hand-pinch-miniature-flower-vase-handmade-creative-porcelain-fresh-flowervase-diy-craft-/detail-1.webp",
      "/images/imported/aliexpress/ceramic-hand-pinch-miniature-flower-vase-handmade-creative-porcelain-fresh-flowervase-diy-craft-/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative vessel"
      },
      {
        "name": "Material",
        "value": "Ceramic"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or plant styling"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      },
      {
        "name": "Shape",
        "value": "Bud, Bottle, Round"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Bud",
          "Bottle",
          "Round"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005008059948283-small-bud",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bud"
        },
        "price": 17,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-hand-pinch-miniature-flower-vase-handmade-creative-porcelain-fresh-flowervase-diy-craft-/main.avif",
        "available": true
      },
      {
        "sku": "1005008059948283-small-bottle",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bottle"
        },
        "price": 17,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-hand-pinch-miniature-flower-vase-handmade-creative-porcelain-fresh-flowervase-diy-craft-/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005008059948283-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 17,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-hand-pinch-miniature-flower-vase-handmade-creative-porcelain-fresh-flowervase-diy-craft-/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005008059948283-medium-bud",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bud"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-hand-pinch-miniature-flower-vase-handmade-creative-porcelain-fresh-flowervase-diy-craft-/main.avif",
        "available": true
      },
      {
        "sku": "1005008059948283-medium-bottle",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bottle"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-hand-pinch-miniature-flower-vase-handmade-creative-porcelain-fresh-flowervase-diy-craft-/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005008059948283-medium-round",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Round"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-hand-pinch-miniature-flower-vase-handmade-creative-porcelain-fresh-flowervase-diy-craft-/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005008059948283-large-bud",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bud"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-hand-pinch-miniature-flower-vase-handmade-creative-porcelain-fresh-flowervase-diy-craft-/main.avif",
        "available": true
      },
      {
        "sku": "1005008059948283-large-bottle",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bottle"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-hand-pinch-miniature-flower-vase-handmade-creative-porcelain-fresh-flowervase-diy-craft-/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005008059948283-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-hand-pinch-miniature-flower-vase-handmade-creative-porcelain-fresh-flowervase-diy-craft-/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "8-10-12-15cm-round-ball-vase-transparent-glass-fish-tank-hydroponic-vase-terrarium-container-mic",
    "categorySlug": "tabletop-vessels",
    "sku": "1005008324756693",
    "name": {
      "en": "Round Glass Vase"
    },
    "price": {
      "amount": 20,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/8-10-12-15cm-round-ball-vase-transparent-glass-fish-tank-hydroponic-vase-terrarium-container-mic/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/8-10-12-15cm-round-ball-vase-transparent-glass-fish-tank-hydroponic-vase-terrarium-container-mic/detail-1.webp",
      "/images/imported/aliexpress/8-10-12-15cm-round-ball-vase-transparent-glass-fish-tank-hydroponic-vase-terrarium-container-mic/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative vessel"
      },
      {
        "name": "Material",
        "value": "Glass"
      },
      {
        "name": "Size",
        "value": "8 cm, 10 cm, 12 cm, 15 cm"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or plant styling"
      },
      {
        "name": "Shape",
        "value": "Bud, Bottle, Round"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "8 cm",
          "10 cm",
          "12 cm",
          "15 cm"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Bud",
          "Bottle",
          "Round"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005008324756693-8-cm-bud",
        "optionValues": {
          "Size": "8 cm",
          "Shape": "Bud"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/8-10-12-15cm-round-ball-vase-transparent-glass-fish-tank-hydroponic-vase-terrarium-container-mic/main.avif",
        "available": true
      },
      {
        "sku": "1005008324756693-8-cm-bottle",
        "optionValues": {
          "Size": "8 cm",
          "Shape": "Bottle"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/8-10-12-15cm-round-ball-vase-transparent-glass-fish-tank-hydroponic-vase-terrarium-container-mic/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005008324756693-8-cm-round",
        "optionValues": {
          "Size": "8 cm",
          "Shape": "Round"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/8-10-12-15cm-round-ball-vase-transparent-glass-fish-tank-hydroponic-vase-terrarium-container-mic/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005008324756693-10-cm-bud",
        "optionValues": {
          "Size": "10 cm",
          "Shape": "Bud"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/8-10-12-15cm-round-ball-vase-transparent-glass-fish-tank-hydroponic-vase-terrarium-container-mic/main.avif",
        "available": true
      },
      {
        "sku": "1005008324756693-10-cm-bottle",
        "optionValues": {
          "Size": "10 cm",
          "Shape": "Bottle"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/8-10-12-15cm-round-ball-vase-transparent-glass-fish-tank-hydroponic-vase-terrarium-container-mic/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005008324756693-10-cm-round",
        "optionValues": {
          "Size": "10 cm",
          "Shape": "Round"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/8-10-12-15cm-round-ball-vase-transparent-glass-fish-tank-hydroponic-vase-terrarium-container-mic/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005008324756693-12-cm-bud",
        "optionValues": {
          "Size": "12 cm",
          "Shape": "Bud"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/8-10-12-15cm-round-ball-vase-transparent-glass-fish-tank-hydroponic-vase-terrarium-container-mic/main.avif",
        "available": true
      },
      {
        "sku": "1005008324756693-12-cm-bottle",
        "optionValues": {
          "Size": "12 cm",
          "Shape": "Bottle"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/8-10-12-15cm-round-ball-vase-transparent-glass-fish-tank-hydroponic-vase-terrarium-container-mic/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005008324756693-12-cm-round",
        "optionValues": {
          "Size": "12 cm",
          "Shape": "Round"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/8-10-12-15cm-round-ball-vase-transparent-glass-fish-tank-hydroponic-vase-terrarium-container-mic/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005008324756693-15-cm-bud",
        "optionValues": {
          "Size": "15 cm",
          "Shape": "Bud"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/8-10-12-15cm-round-ball-vase-transparent-glass-fish-tank-hydroponic-vase-terrarium-container-mic/main.avif",
        "available": true
      },
      {
        "sku": "1005008324756693-15-cm-bottle",
        "optionValues": {
          "Size": "15 cm",
          "Shape": "Bottle"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/8-10-12-15cm-round-ball-vase-transparent-glass-fish-tank-hydroponic-vase-terrarium-container-mic/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005008324756693-15-cm-round",
        "optionValues": {
          "Size": "15 cm",
          "Shape": "Round"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/8-10-12-15cm-round-ball-vase-transparent-glass-fish-tank-hydroponic-vase-terrarium-container-mic/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "book-holder-l-shaped-desk-bookends-durable-display-book-stand-ins-simple-book-support-rack-magaz",
    "categorySlug": "desk-accents",
    "sku": "1005008357502706",
    "name": {
      "en": "Bookends"
    },
    "price": {
      "amount": 24,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/book-holder-l-shaped-desk-bookends-durable-display-book-stand-ins-simple-book-support-rack-magaz/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/book-holder-l-shaped-desk-bookends-durable-display-book-stand-ins-simple-book-support-rack-magaz/detail-1.webp",
      "/images/imported/aliexpress/book-holder-l-shaped-desk-bookends-durable-display-book-stand-ins-simple-book-support-rack-magaz/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Storage accent"
      },
      {
        "name": "Suggested Use",
        "value": "Desk styling and organization"
      },
      {
        "name": "Design",
        "value": "Classic, Minimal"
      }
    ],
    "options": [
      {
        "name": "Set Size",
        "values": [
          "Single",
          "Pair"
        ]
      },
      {
        "name": "Design",
        "values": [
          "Classic",
          "Minimal"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005008357502706-single-classic",
        "optionValues": {
          "Set Size": "Single",
          "Design": "Classic"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/book-holder-l-shaped-desk-bookends-durable-display-book-stand-ins-simple-book-support-rack-magaz/main.avif",
        "available": true
      },
      {
        "sku": "1005008357502706-single-minimal",
        "optionValues": {
          "Set Size": "Single",
          "Design": "Minimal"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/book-holder-l-shaped-desk-bookends-durable-display-book-stand-ins-simple-book-support-rack-magaz/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005008357502706-pair-classic",
        "optionValues": {
          "Set Size": "Pair",
          "Design": "Classic"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/book-holder-l-shaped-desk-bookends-durable-display-book-stand-ins-simple-book-support-rack-magaz/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005008357502706-pair-minimal",
        "optionValues": {
          "Set Size": "Pair",
          "Design": "Minimal"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/book-holder-l-shaped-desk-bookends-durable-display-book-stand-ins-simple-book-support-rack-magaz/main.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "usb-charging-clip-reading-light-bookmark-light-folding-clip-book-light-led-reading-lamp-mini-des",
    "categorySlug": "desk-accents",
    "sku": "1005008464807557",
    "name": {
      "en": "Lamp"
    },
    "price": {
      "amount": 44,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/usb-charging-clip-reading-light-bookmark-light-folding-clip-book-light-led-reading-lamp-mini-des/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/usb-charging-clip-reading-light-bookmark-light-folding-clip-book-light-led-reading-lamp-mini-des/detail-1.avif",
      "/images/imported/aliexpress/usb-charging-clip-reading-light-bookmark-light-folding-clip-book-light-led-reading-lamp-mini-des/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Ambient lighting accent"
      },
      {
        "name": "Suggested Use",
        "value": "Desk styling and organization"
      }
    ],
    "options": [
      {
        "name": "Light Color",
        "values": [
          "Warm White",
          "Neutral White"
        ]
      },
      {
        "name": "Power",
        "values": [
          "USB Rechargeable",
          "Plug-In"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005008464807557-warm-white-usb-rechargeable",
        "optionValues": {
          "Light Color": "Warm White",
          "Power": "USB Rechargeable"
        },
        "price": 44,
        "currency": "USD",
        "image": "/images/imported/aliexpress/usb-charging-clip-reading-light-bookmark-light-folding-clip-book-light-led-reading-lamp-mini-des/main.webp",
        "available": true
      },
      {
        "sku": "1005008464807557-warm-white-plug-in",
        "optionValues": {
          "Light Color": "Warm White",
          "Power": "Plug-In"
        },
        "price": 44,
        "currency": "USD",
        "image": "/images/imported/aliexpress/usb-charging-clip-reading-light-bookmark-light-folding-clip-book-light-led-reading-lamp-mini-des/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005008464807557-neutral-white-usb-rechargeable",
        "optionValues": {
          "Light Color": "Neutral White",
          "Power": "USB Rechargeable"
        },
        "price": 44,
        "currency": "USD",
        "image": "/images/imported/aliexpress/usb-charging-clip-reading-light-bookmark-light-folding-clip-book-light-led-reading-lamp-mini-des/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005008464807557-neutral-white-plug-in",
        "optionValues": {
          "Light Color": "Neutral White",
          "Power": "Plug-In"
        },
        "price": 44,
        "currency": "USD",
        "image": "/images/imported/aliexpress/usb-charging-clip-reading-light-bookmark-light-folding-clip-book-light-led-reading-lamp-mini-des/main.webp",
        "available": true
      }
    ]
  },
  {
    "slug": "passover-matzah-and-afikoman-bag-set-linen-matzah-cover-holder-3-pocket-and-zippered-afikoman-ba",
    "categorySlug": "entryway-objects",
    "sku": "1005008575297692",
    "name": {
      "en": "Linen Storage Bag"
    },
    "price": {
      "amount": 30,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/passover-matzah-and-afikoman-bag-set-linen-matzah-cover-holder-3-pocket-and-zippered-afikoman-ba/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/passover-matzah-and-afikoman-bag-set-linen-matzah-cover-holder-3-pocket-and-zippered-afikoman-ba/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Storage accent"
      },
      {
        "name": "Material",
        "value": "Cotton linen fabric"
      },
      {
        "name": "Color",
        "value": "Natural, Blue, Gray"
      },
      {
        "name": "Suggested Use",
        "value": "Entryway catchall styling"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      }
    ],
    "options": [
      {
        "name": "Color",
        "values": [
          "Natural",
          "Blue",
          "Gray"
        ]
      },
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005008575297692-natural-small",
        "optionValues": {
          "Color": "Natural",
          "Size": "Small"
        },
        "price": 30,
        "currency": "USD",
        "image": "/images/imported/aliexpress/passover-matzah-and-afikoman-bag-set-linen-matzah-cover-holder-3-pocket-and-zippered-afikoman-ba/main.webp",
        "available": true
      },
      {
        "sku": "1005008575297692-natural-medium",
        "optionValues": {
          "Color": "Natural",
          "Size": "Medium"
        },
        "price": 33,
        "currency": "USD",
        "image": "/images/imported/aliexpress/passover-matzah-and-afikoman-bag-set-linen-matzah-cover-holder-3-pocket-and-zippered-afikoman-ba/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005008575297692-natural-large",
        "optionValues": {
          "Color": "Natural",
          "Size": "Large"
        },
        "price": 36,
        "currency": "USD",
        "image": "/images/imported/aliexpress/passover-matzah-and-afikoman-bag-set-linen-matzah-cover-holder-3-pocket-and-zippered-afikoman-ba/main.webp",
        "available": true
      },
      {
        "sku": "1005008575297692-blue-small",
        "optionValues": {
          "Color": "Blue",
          "Size": "Small"
        },
        "price": 30,
        "currency": "USD",
        "image": "/images/imported/aliexpress/passover-matzah-and-afikoman-bag-set-linen-matzah-cover-holder-3-pocket-and-zippered-afikoman-ba/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005008575297692-blue-medium",
        "optionValues": {
          "Color": "Blue",
          "Size": "Medium"
        },
        "price": 33,
        "currency": "USD",
        "image": "/images/imported/aliexpress/passover-matzah-and-afikoman-bag-set-linen-matzah-cover-holder-3-pocket-and-zippered-afikoman-ba/main.webp",
        "available": true
      },
      {
        "sku": "1005008575297692-blue-large",
        "optionValues": {
          "Color": "Blue",
          "Size": "Large"
        },
        "price": 36,
        "currency": "USD",
        "image": "/images/imported/aliexpress/passover-matzah-and-afikoman-bag-set-linen-matzah-cover-holder-3-pocket-and-zippered-afikoman-ba/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005008575297692-gray-small",
        "optionValues": {
          "Color": "Gray",
          "Size": "Small"
        },
        "price": 30,
        "currency": "USD",
        "image": "/images/imported/aliexpress/passover-matzah-and-afikoman-bag-set-linen-matzah-cover-holder-3-pocket-and-zippered-afikoman-ba/main.webp",
        "available": true
      },
      {
        "sku": "1005008575297692-gray-medium",
        "optionValues": {
          "Color": "Gray",
          "Size": "Medium"
        },
        "price": 33,
        "currency": "USD",
        "image": "/images/imported/aliexpress/passover-matzah-and-afikoman-bag-set-linen-matzah-cover-holder-3-pocket-and-zippered-afikoman-ba/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005008575297692-gray-large",
        "optionValues": {
          "Color": "Gray",
          "Size": "Large"
        },
        "price": 36,
        "currency": "USD",
        "image": "/images/imported/aliexpress/passover-matzah-and-afikoman-bag-set-linen-matzah-cover-holder-3-pocket-and-zippered-afikoman-ba/main.webp",
        "available": true
      }
    ]
  },
  {
    "slug": "cup-and-tumbler-holders-antique-brass-toothbrush-holder-wall-mount-single-ceramics-cup-holder-ba",
    "categorySlug": "tabletop-vessels",
    "sku": "1005008677667721",
    "name": {
      "en": "Ceramic Holder"
    },
    "price": {
      "amount": 26,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/cup-and-tumbler-holders-antique-brass-toothbrush-holder-wall-mount-single-ceramics-cup-holder-ba/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/cup-and-tumbler-holders-antique-brass-toothbrush-holder-wall-mount-single-ceramics-cup-holder-ba/detail-1.webp"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Storage accent"
      },
      {
        "name": "Material",
        "value": "Ceramic"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or small-room styling"
      },
      {
        "name": "Pack Size",
        "value": "1 pcs, 2 pcs, 5 pcs"
      }
    ],
    "options": [
      {
        "name": "Pack Size",
        "values": [
          "1 pcs",
          "2 pcs",
          "5 pcs"
        ]
      },
      {
        "name": "Mount Type",
        "values": [
          "Wall Mounted",
          "Door Mounted"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005008677667721-1-pcs-wall-mounted",
        "optionValues": {
          "Pack Size": "1 pcs",
          "Mount Type": "Wall Mounted"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cup-and-tumbler-holders-antique-brass-toothbrush-holder-wall-mount-single-ceramics-cup-holder-ba/main.avif",
        "available": true
      },
      {
        "sku": "1005008677667721-1-pcs-door-mounted",
        "optionValues": {
          "Pack Size": "1 pcs",
          "Mount Type": "Door Mounted"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cup-and-tumbler-holders-antique-brass-toothbrush-holder-wall-mount-single-ceramics-cup-holder-ba/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005008677667721-2-pcs-wall-mounted",
        "optionValues": {
          "Pack Size": "2 pcs",
          "Mount Type": "Wall Mounted"
        },
        "price": 30,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cup-and-tumbler-holders-antique-brass-toothbrush-holder-wall-mount-single-ceramics-cup-holder-ba/main.avif",
        "available": true
      },
      {
        "sku": "1005008677667721-2-pcs-door-mounted",
        "optionValues": {
          "Pack Size": "2 pcs",
          "Mount Type": "Door Mounted"
        },
        "price": 30,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cup-and-tumbler-holders-antique-brass-toothbrush-holder-wall-mount-single-ceramics-cup-holder-ba/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005008677667721-5-pcs-wall-mounted",
        "optionValues": {
          "Pack Size": "5 pcs",
          "Mount Type": "Wall Mounted"
        },
        "price": 34,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cup-and-tumbler-holders-antique-brass-toothbrush-holder-wall-mount-single-ceramics-cup-holder-ba/main.avif",
        "available": true
      },
      {
        "sku": "1005008677667721-5-pcs-door-mounted",
        "optionValues": {
          "Pack Size": "5 pcs",
          "Mount Type": "Door Mounted"
        },
        "price": 34,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cup-and-tumbler-holders-antique-brass-toothbrush-holder-wall-mount-single-ceramics-cup-holder-ba/detail-1.webp",
        "available": true
      }
    ]
  },
  {
    "slug": "wooden-wall-hooks-door-wall-hangers-entrance-decoration-key-holder-wooden-crafts-home-decoration",
    "categorySlug": "entryway-objects",
    "sku": "1005008766737141",
    "name": {
      "en": "Wood Hook"
    },
    "price": {
      "amount": 22,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/wooden-wall-hooks-door-wall-hangers-entrance-decoration-key-holder-wooden-crafts-home-decoration/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/wooden-wall-hooks-door-wall-hangers-entrance-decoration-key-holder-wooden-crafts-home-decoration/detail-1.avif",
      "/images/imported/aliexpress/wooden-wall-hooks-door-wall-hangers-entrance-decoration-key-holder-wooden-crafts-home-decoration/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Storage accent"
      },
      {
        "name": "Material",
        "value": "Wood"
      },
      {
        "name": "Suggested Use",
        "value": "Entryway catchall styling"
      },
      {
        "name": "Size",
        "value": "Small, Large"
      },
      {
        "name": "Shape",
        "value": "Round, Oval, Rectangular"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Round",
          "Oval",
          "Rectangular"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005008766737141-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/wooden-wall-hooks-door-wall-hangers-entrance-decoration-key-holder-wooden-crafts-home-decoration/main.webp",
        "available": true
      },
      {
        "sku": "1005008766737141-small-oval",
        "optionValues": {
          "Size": "Small",
          "Shape": "Oval"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/wooden-wall-hooks-door-wall-hangers-entrance-decoration-key-holder-wooden-crafts-home-decoration/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005008766737141-small-rectangular",
        "optionValues": {
          "Size": "Small",
          "Shape": "Rectangular"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/wooden-wall-hooks-door-wall-hangers-entrance-decoration-key-holder-wooden-crafts-home-decoration/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005008766737141-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/wooden-wall-hooks-door-wall-hangers-entrance-decoration-key-holder-wooden-crafts-home-decoration/main.webp",
        "available": true
      },
      {
        "sku": "1005008766737141-large-oval",
        "optionValues": {
          "Size": "Large",
          "Shape": "Oval"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/wooden-wall-hooks-door-wall-hangers-entrance-decoration-key-holder-wooden-crafts-home-decoration/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005008766737141-large-rectangular",
        "optionValues": {
          "Size": "Large",
          "Shape": "Rectangular"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/wooden-wall-hooks-door-wall-hangers-entrance-decoration-key-holder-wooden-crafts-home-decoration/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "sea-glass-pieces-crushed-flat-frosted-special-for-vase-filler-beach-wedding-party-home-aquarium-",
    "categorySlug": "tabletop-vessels",
    "sku": "1005008868993503",
    "name": {
      "en": "Sea Glass Decor Pieces"
    },
    "price": {
      "amount": 16,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/sea-glass-pieces-crushed-flat-frosted-special-for-vase-filler-beach-wedding-party-home-aquarium-/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/sea-glass-pieces-crushed-flat-frosted-special-for-vase-filler-beach-wedding-party-home-aquarium-/detail-1.avif",
      "/images/imported/aliexpress/sea-glass-pieces-crushed-flat-frosted-special-for-vase-filler-beach-wedding-party-home-aquarium-/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative sea glass fragments"
      },
      {
        "name": "Material",
        "value": "Frosted glass pieces"
      },
      {
        "name": "Color",
        "value": "Ocean blue, seafoam green, and clear frosted mixes"
      },
      {
        "name": "Suggested Use",
        "value": "Vase filler, bowl styling, craft accents, and aquarium decor"
      },
      {
        "name": "Size",
        "value": "100g, 300g, 500g packs"
      },
      {
        "name": "Shape",
        "value": "Irregular flat fragments"
      },
      {
        "name": "Color Mix",
        "value": "Ocean Blue Mix, Seafoam Green Mix, Clear Frosted Mix"
      },
      {
        "name": "Pack Size",
        "value": "100g, 300g, 500g"
      }
    ],
    "options": [
      {
        "name": "Color Mix",
        "values": [
          "Ocean Blue Mix",
          "Seafoam Green Mix",
          "Clear Frosted Mix"
        ]
      },
      {
        "name": "Pack Size",
        "values": [
          "100g",
          "300g",
          "500g"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005008868993503-ocean-blue-mix-100g",
        "optionValues": {
          "Color Mix": "Ocean Blue Mix",
          "Pack Size": "100g"
        },
        "price": 16,
        "currency": "USD",
        "image": "/images/imported/aliexpress/sea-glass-pieces-crushed-flat-frosted-special-for-vase-filler-beach-wedding-party-home-aquarium-/main.webp",
        "available": true
      },
      {
        "sku": "1005008868993503-ocean-blue-mix-300g",
        "optionValues": {
          "Color Mix": "Ocean Blue Mix",
          "Pack Size": "300g"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/sea-glass-pieces-crushed-flat-frosted-special-for-vase-filler-beach-wedding-party-home-aquarium-/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005008868993503-ocean-blue-mix-500g",
        "optionValues": {
          "Color Mix": "Ocean Blue Mix",
          "Pack Size": "500g"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/sea-glass-pieces-crushed-flat-frosted-special-for-vase-filler-beach-wedding-party-home-aquarium-/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005008868993503-seafoam-green-mix-100g",
        "optionValues": {
          "Color Mix": "Seafoam Green Mix",
          "Pack Size": "100g"
        },
        "price": 16,
        "currency": "USD",
        "image": "/images/imported/aliexpress/sea-glass-pieces-crushed-flat-frosted-special-for-vase-filler-beach-wedding-party-home-aquarium-/main.webp",
        "available": true
      },
      {
        "sku": "1005008868993503-seafoam-green-mix-300g",
        "optionValues": {
          "Color Mix": "Seafoam Green Mix",
          "Pack Size": "300g"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/sea-glass-pieces-crushed-flat-frosted-special-for-vase-filler-beach-wedding-party-home-aquarium-/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005008868993503-seafoam-green-mix-500g",
        "optionValues": {
          "Color Mix": "Seafoam Green Mix",
          "Pack Size": "500g"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/sea-glass-pieces-crushed-flat-frosted-special-for-vase-filler-beach-wedding-party-home-aquarium-/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005008868993503-clear-frosted-mix-100g",
        "optionValues": {
          "Color Mix": "Clear Frosted Mix",
          "Pack Size": "100g"
        },
        "price": 16,
        "currency": "USD",
        "image": "/images/imported/aliexpress/sea-glass-pieces-crushed-flat-frosted-special-for-vase-filler-beach-wedding-party-home-aquarium-/main.webp",
        "available": true
      },
      {
        "sku": "1005008868993503-clear-frosted-mix-300g",
        "optionValues": {
          "Color Mix": "Clear Frosted Mix",
          "Pack Size": "300g"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/sea-glass-pieces-crushed-flat-frosted-special-for-vase-filler-beach-wedding-party-home-aquarium-/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005008868993503-clear-frosted-mix-500g",
        "optionValues": {
          "Color Mix": "Clear Frosted Mix",
          "Pack Size": "500g"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/sea-glass-pieces-crushed-flat-frosted-special-for-vase-filler-beach-wedding-party-home-aquarium-/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "transparent-glass-vase-flower-arrangement-art-dried-flowers-glacier-vase-living-room-bedroom-des",
    "categorySlug": "tabletop-vessels",
    "sku": "1005008976116449",
    "name": {
      "en": "Glass Vase"
    },
    "price": {
      "amount": 19,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/transparent-glass-vase-flower-arrangement-art-dried-flowers-glacier-vase-living-room-bedroom-des/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/transparent-glass-vase-flower-arrangement-art-dried-flowers-glacier-vase-living-room-bedroom-des/detail-1.webp",
      "/images/imported/aliexpress/transparent-glass-vase-flower-arrangement-art-dried-flowers-glacier-vase-living-room-bedroom-des/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative vessel"
      },
      {
        "name": "Material",
        "value": "Glass"
      },
      {
        "name": "Suggested Use",
        "value": "Desk styling and organization"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      },
      {
        "name": "Shape",
        "value": "Bud, Bottle, Round"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Bud",
          "Bottle",
          "Round"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005008976116449-small-bud",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bud"
        },
        "price": 19,
        "currency": "USD",
        "image": "/images/imported/aliexpress/transparent-glass-vase-flower-arrangement-art-dried-flowers-glacier-vase-living-room-bedroom-des/main.avif",
        "available": true
      },
      {
        "sku": "1005008976116449-small-bottle",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bottle"
        },
        "price": 19,
        "currency": "USD",
        "image": "/images/imported/aliexpress/transparent-glass-vase-flower-arrangement-art-dried-flowers-glacier-vase-living-room-bedroom-des/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005008976116449-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 19,
        "currency": "USD",
        "image": "/images/imported/aliexpress/transparent-glass-vase-flower-arrangement-art-dried-flowers-glacier-vase-living-room-bedroom-des/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005008976116449-medium-bud",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bud"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/transparent-glass-vase-flower-arrangement-art-dried-flowers-glacier-vase-living-room-bedroom-des/main.avif",
        "available": true
      },
      {
        "sku": "1005008976116449-medium-bottle",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bottle"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/transparent-glass-vase-flower-arrangement-art-dried-flowers-glacier-vase-living-room-bedroom-des/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005008976116449-medium-round",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Round"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/transparent-glass-vase-flower-arrangement-art-dried-flowers-glacier-vase-living-room-bedroom-des/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005008976116449-large-bud",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bud"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/transparent-glass-vase-flower-arrangement-art-dried-flowers-glacier-vase-living-room-bedroom-des/main.avif",
        "available": true
      },
      {
        "sku": "1005008976116449-large-bottle",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bottle"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/transparent-glass-vase-flower-arrangement-art-dried-flowers-glacier-vase-living-room-bedroom-des/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005008976116449-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/transparent-glass-vase-flower-arrangement-art-dried-flowers-glacier-vase-living-room-bedroom-des/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "handcrafted-wood-carving-kitten-statue-desk-accessories-cute-cat-figurine-home-decor-animal-car-",
    "categorySlug": "desk-accents",
    "sku": "1005009013997283",
    "name": {
      "en": "Cat Wood Decor Accent"
    },
    "price": {
      "amount": 30,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/handcrafted-wood-carving-kitten-statue-desk-accessories-cute-cat-figurine-home-decor-animal-car-/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/handcrafted-wood-carving-kitten-statue-desk-accessories-cute-cat-figurine-home-decor-animal-car-/detail-1.webp",
      "/images/imported/aliexpress/handcrafted-wood-carving-kitten-statue-desk-accessories-cute-cat-figurine-home-decor-animal-car-/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Home decor accent"
      },
      {
        "name": "Material",
        "value": "Wood"
      },
      {
        "name": "Suggested Use",
        "value": "Desk styling and organization"
      },
      {
        "name": "Design",
        "value": "Cat, Minimal"
      }
    ],
    "options": [
      {
        "name": "Set Size",
        "values": [
          "Single",
          "Pair"
        ]
      },
      {
        "name": "Design",
        "values": [
          "Cat",
          "Minimal"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005009013997283-single-cat",
        "optionValues": {
          "Set Size": "Single",
          "Design": "Cat"
        },
        "price": 30,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handcrafted-wood-carving-kitten-statue-desk-accessories-cute-cat-figurine-home-decor-animal-car-/main.avif",
        "available": true
      },
      {
        "sku": "1005009013997283-single-minimal",
        "optionValues": {
          "Set Size": "Single",
          "Design": "Minimal"
        },
        "price": 30,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handcrafted-wood-carving-kitten-statue-desk-accessories-cute-cat-figurine-home-decor-animal-car-/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005009013997283-pair-cat",
        "optionValues": {
          "Set Size": "Pair",
          "Design": "Cat"
        },
        "price": 38,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handcrafted-wood-carving-kitten-statue-desk-accessories-cute-cat-figurine-home-decor-animal-car-/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005009013997283-pair-minimal",
        "optionValues": {
          "Set Size": "Pair",
          "Design": "Minimal"
        },
        "price": 38,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handcrafted-wood-carving-kitten-statue-desk-accessories-cute-cat-figurine-home-decor-animal-car-/main.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "camel-textured-cotton-linen-fabric-plant-dyed-creative-blouse-dress-home-textile-designer-materi",
    "categorySlug": "entryway-objects",
    "sku": "1005009040852543",
    "name": {
      "en": "Linen"
    },
    "price": {
      "amount": 29,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/camel-textured-cotton-linen-fabric-plant-dyed-creative-blouse-dress-home-textile-designer-materi/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/camel-textured-cotton-linen-fabric-plant-dyed-creative-blouse-dress-home-textile-designer-materi/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Textile accent"
      },
      {
        "name": "Material",
        "value": "Cotton linen fabric"
      },
      {
        "name": "Color",
        "value": "Natural, Blue, Gray"
      },
      {
        "name": "Suggested Use",
        "value": "Entryway catchall styling"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      }
    ],
    "options": [
      {
        "name": "Color",
        "values": [
          "Natural",
          "Blue",
          "Gray"
        ]
      },
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005009040852543-natural-small",
        "optionValues": {
          "Color": "Natural",
          "Size": "Small"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/camel-textured-cotton-linen-fabric-plant-dyed-creative-blouse-dress-home-textile-designer-materi/main.webp",
        "available": true
      },
      {
        "sku": "1005009040852543-natural-medium",
        "optionValues": {
          "Color": "Natural",
          "Size": "Medium"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/camel-textured-cotton-linen-fabric-plant-dyed-creative-blouse-dress-home-textile-designer-materi/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005009040852543-natural-large",
        "optionValues": {
          "Color": "Natural",
          "Size": "Large"
        },
        "price": 35,
        "currency": "USD",
        "image": "/images/imported/aliexpress/camel-textured-cotton-linen-fabric-plant-dyed-creative-blouse-dress-home-textile-designer-materi/main.webp",
        "available": true
      },
      {
        "sku": "1005009040852543-blue-small",
        "optionValues": {
          "Color": "Blue",
          "Size": "Small"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/camel-textured-cotton-linen-fabric-plant-dyed-creative-blouse-dress-home-textile-designer-materi/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005009040852543-blue-medium",
        "optionValues": {
          "Color": "Blue",
          "Size": "Medium"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/camel-textured-cotton-linen-fabric-plant-dyed-creative-blouse-dress-home-textile-designer-materi/main.webp",
        "available": true
      },
      {
        "sku": "1005009040852543-blue-large",
        "optionValues": {
          "Color": "Blue",
          "Size": "Large"
        },
        "price": 35,
        "currency": "USD",
        "image": "/images/imported/aliexpress/camel-textured-cotton-linen-fabric-plant-dyed-creative-blouse-dress-home-textile-designer-materi/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005009040852543-gray-small",
        "optionValues": {
          "Color": "Gray",
          "Size": "Small"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/camel-textured-cotton-linen-fabric-plant-dyed-creative-blouse-dress-home-textile-designer-materi/main.webp",
        "available": true
      },
      {
        "sku": "1005009040852543-gray-medium",
        "optionValues": {
          "Color": "Gray",
          "Size": "Medium"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/camel-textured-cotton-linen-fabric-plant-dyed-creative-blouse-dress-home-textile-designer-materi/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005009040852543-gray-large",
        "optionValues": {
          "Color": "Gray",
          "Size": "Large"
        },
        "price": 35,
        "currency": "USD",
        "image": "/images/imported/aliexpress/camel-textured-cotton-linen-fabric-plant-dyed-creative-blouse-dress-home-textile-designer-materi/main.webp",
        "available": true
      }
    ]
  },
  {
    "slug": "cross-border-halloween-johnny-bookend-decoration-ornament-home-garden-design-decoration-face-sim",
    "categorySlug": "desk-accents",
    "sku": "1005009106238998",
    "name": {
      "en": "Bookend"
    },
    "price": {
      "amount": 25,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/cross-border-halloween-johnny-bookend-decoration-ornament-home-garden-design-decoration-face-sim/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/cross-border-halloween-johnny-bookend-decoration-ornament-home-garden-design-decoration-face-sim/detail-1.avif",
      "/images/imported/aliexpress/cross-border-halloween-johnny-bookend-decoration-ornament-home-garden-design-decoration-face-sim/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Home decor accent"
      },
      {
        "name": "Suggested Use",
        "value": "Desk styling and organization"
      },
      {
        "name": "Design",
        "value": "Character, Classic"
      }
    ],
    "options": [
      {
        "name": "Set Size",
        "values": [
          "Single",
          "Pair"
        ]
      },
      {
        "name": "Design",
        "values": [
          "Character",
          "Classic"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005009106238998-single-character",
        "optionValues": {
          "Set Size": "Single",
          "Design": "Character"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cross-border-halloween-johnny-bookend-decoration-ornament-home-garden-design-decoration-face-sim/main.webp",
        "available": true
      },
      {
        "sku": "1005009106238998-single-classic",
        "optionValues": {
          "Set Size": "Single",
          "Design": "Classic"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cross-border-halloween-johnny-bookend-decoration-ornament-home-garden-design-decoration-face-sim/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005009106238998-pair-character",
        "optionValues": {
          "Set Size": "Pair",
          "Design": "Character"
        },
        "price": 33,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cross-border-halloween-johnny-bookend-decoration-ornament-home-garden-design-decoration-face-sim/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005009106238998-pair-classic",
        "optionValues": {
          "Set Size": "Pair",
          "Design": "Classic"
        },
        "price": 33,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cross-border-halloween-johnny-bookend-decoration-ornament-home-garden-design-decoration-face-sim/main.webp",
        "available": true
      }
    ]
  },
  {
    "slug": "pure-brass-hundred-blessings-cup-table-top-small-decoration-ashtray-dessert-bowl-fortune-map-tre",
    "categorySlug": "tabletop-vessels",
    "sku": "1005009111059761",
    "name": {
      "en": "Metal Tray"
    },
    "price": {
      "amount": 21,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/pure-brass-hundred-blessings-cup-table-top-small-decoration-ashtray-dessert-bowl-fortune-map-tre/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/pure-brass-hundred-blessings-cup-table-top-small-decoration-ashtray-dessert-bowl-fortune-map-tre/detail-1.avif",
      "/images/imported/aliexpress/pure-brass-hundred-blessings-cup-table-top-small-decoration-ashtray-dessert-bowl-fortune-map-tre/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative tray"
      },
      {
        "name": "Material",
        "value": "Metal"
      },
      {
        "name": "Color",
        "value": "Red"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or small-room styling"
      },
      {
        "name": "Size",
        "value": "Small, Large"
      },
      {
        "name": "Shape",
        "value": "Round, Oval, Rectangular"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Round",
          "Oval",
          "Rectangular"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005009111059761-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/pure-brass-hundred-blessings-cup-table-top-small-decoration-ashtray-dessert-bowl-fortune-map-tre/main.webp",
        "available": true
      },
      {
        "sku": "1005009111059761-small-oval",
        "optionValues": {
          "Size": "Small",
          "Shape": "Oval"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/pure-brass-hundred-blessings-cup-table-top-small-decoration-ashtray-dessert-bowl-fortune-map-tre/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005009111059761-small-rectangular",
        "optionValues": {
          "Size": "Small",
          "Shape": "Rectangular"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/pure-brass-hundred-blessings-cup-table-top-small-decoration-ashtray-dessert-bowl-fortune-map-tre/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005009111059761-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/pure-brass-hundred-blessings-cup-table-top-small-decoration-ashtray-dessert-bowl-fortune-map-tre/main.webp",
        "available": true
      },
      {
        "sku": "1005009111059761-large-oval",
        "optionValues": {
          "Size": "Large",
          "Shape": "Oval"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/pure-brass-hundred-blessings-cup-table-top-small-decoration-ashtray-dessert-bowl-fortune-map-tre/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005009111059761-large-rectangular",
        "optionValues": {
          "Size": "Large",
          "Shape": "Rectangular"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/pure-brass-hundred-blessings-cup-table-top-small-decoration-ashtray-dessert-bowl-fortune-map-tre/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "2pcs-self-adhesive-wooden-hook-home-accessories-bathroom-wall-hook-bedroom-coat-storage-rack-tow",
    "categorySlug": "entryway-objects",
    "sku": "1005009248983347",
    "name": {
      "en": "Wood Hook"
    },
    "price": {
      "amount": 26,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/2pcs-self-adhesive-wooden-hook-home-accessories-bathroom-wall-hook-bedroom-coat-storage-rack-tow/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/2pcs-self-adhesive-wooden-hook-home-accessories-bathroom-wall-hook-bedroom-coat-storage-rack-tow/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Storage accent"
      },
      {
        "name": "Material",
        "value": "Wood"
      },
      {
        "name": "Pack Size",
        "value": "2 pcs"
      },
      {
        "name": "Suggested Use",
        "value": "Entryway catchall styling"
      },
      {
        "name": "Size",
        "value": "Small, Large"
      },
      {
        "name": "Shape",
        "value": "Round, Oval, Rectangular"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Round",
          "Oval",
          "Rectangular"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005009248983347-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2pcs-self-adhesive-wooden-hook-home-accessories-bathroom-wall-hook-bedroom-coat-storage-rack-tow/main.webp",
        "available": true
      },
      {
        "sku": "1005009248983347-small-oval",
        "optionValues": {
          "Size": "Small",
          "Shape": "Oval"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2pcs-self-adhesive-wooden-hook-home-accessories-bathroom-wall-hook-bedroom-coat-storage-rack-tow/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005009248983347-small-rectangular",
        "optionValues": {
          "Size": "Small",
          "Shape": "Rectangular"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2pcs-self-adhesive-wooden-hook-home-accessories-bathroom-wall-hook-bedroom-coat-storage-rack-tow/main.webp",
        "available": true
      },
      {
        "sku": "1005009248983347-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2pcs-self-adhesive-wooden-hook-home-accessories-bathroom-wall-hook-bedroom-coat-storage-rack-tow/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005009248983347-large-oval",
        "optionValues": {
          "Size": "Large",
          "Shape": "Oval"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2pcs-self-adhesive-wooden-hook-home-accessories-bathroom-wall-hook-bedroom-coat-storage-rack-tow/main.webp",
        "available": true
      },
      {
        "sku": "1005009248983347-large-rectangular",
        "optionValues": {
          "Size": "Large",
          "Shape": "Rectangular"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2pcs-self-adhesive-wooden-hook-home-accessories-bathroom-wall-hook-bedroom-coat-storage-rack-tow/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "10pcs-lot-16-inch-sublimation-blanks-linen-pocket-pillow-cases-for-birthday-christmas-thanksgivi",
    "categorySlug": "entryway-objects",
    "sku": "1005009311669561",
    "name": {
      "en": "Linen Pillow Cover"
    },
    "price": {
      "amount": 27,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/10pcs-lot-16-inch-sublimation-blanks-linen-pocket-pillow-cases-for-birthday-christmas-thanksgivi/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/10pcs-lot-16-inch-sublimation-blanks-linen-pocket-pillow-cases-for-birthday-christmas-thanksgivi/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Cosmetic storage jar"
      },
      {
        "name": "Material",
        "value": "Cotton linen fabric"
      },
      {
        "name": "Pack Size",
        "value": "10 pcs"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      },
      {
        "name": "Suggested Use",
        "value": "Entryway catchall styling"
      },
      {
        "name": "Color",
        "value": "Natural, Blue, Gray"
      }
    ],
    "options": [
      {
        "name": "Color",
        "values": [
          "Natural",
          "Blue",
          "Gray"
        ]
      },
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005009311669561-natural-small",
        "optionValues": {
          "Color": "Natural",
          "Size": "Small"
        },
        "price": 27,
        "currency": "USD",
        "image": "/images/imported/aliexpress/10pcs-lot-16-inch-sublimation-blanks-linen-pocket-pillow-cases-for-birthday-christmas-thanksgivi/main.webp",
        "available": true
      },
      {
        "sku": "1005009311669561-natural-medium",
        "optionValues": {
          "Color": "Natural",
          "Size": "Medium"
        },
        "price": 30,
        "currency": "USD",
        "image": "/images/imported/aliexpress/10pcs-lot-16-inch-sublimation-blanks-linen-pocket-pillow-cases-for-birthday-christmas-thanksgivi/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005009311669561-natural-large",
        "optionValues": {
          "Color": "Natural",
          "Size": "Large"
        },
        "price": 33,
        "currency": "USD",
        "image": "/images/imported/aliexpress/10pcs-lot-16-inch-sublimation-blanks-linen-pocket-pillow-cases-for-birthday-christmas-thanksgivi/main.webp",
        "available": true
      },
      {
        "sku": "1005009311669561-blue-small",
        "optionValues": {
          "Color": "Blue",
          "Size": "Small"
        },
        "price": 27,
        "currency": "USD",
        "image": "/images/imported/aliexpress/10pcs-lot-16-inch-sublimation-blanks-linen-pocket-pillow-cases-for-birthday-christmas-thanksgivi/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005009311669561-blue-medium",
        "optionValues": {
          "Color": "Blue",
          "Size": "Medium"
        },
        "price": 30,
        "currency": "USD",
        "image": "/images/imported/aliexpress/10pcs-lot-16-inch-sublimation-blanks-linen-pocket-pillow-cases-for-birthday-christmas-thanksgivi/main.webp",
        "available": true
      },
      {
        "sku": "1005009311669561-blue-large",
        "optionValues": {
          "Color": "Blue",
          "Size": "Large"
        },
        "price": 33,
        "currency": "USD",
        "image": "/images/imported/aliexpress/10pcs-lot-16-inch-sublimation-blanks-linen-pocket-pillow-cases-for-birthday-christmas-thanksgivi/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005009311669561-gray-small",
        "optionValues": {
          "Color": "Gray",
          "Size": "Small"
        },
        "price": 27,
        "currency": "USD",
        "image": "/images/imported/aliexpress/10pcs-lot-16-inch-sublimation-blanks-linen-pocket-pillow-cases-for-birthday-christmas-thanksgivi/main.webp",
        "available": true
      },
      {
        "sku": "1005009311669561-gray-medium",
        "optionValues": {
          "Color": "Gray",
          "Size": "Medium"
        },
        "price": 30,
        "currency": "USD",
        "image": "/images/imported/aliexpress/10pcs-lot-16-inch-sublimation-blanks-linen-pocket-pillow-cases-for-birthday-christmas-thanksgivi/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005009311669561-gray-large",
        "optionValues": {
          "Color": "Gray",
          "Size": "Large"
        },
        "price": 33,
        "currency": "USD",
        "image": "/images/imported/aliexpress/10pcs-lot-16-inch-sublimation-blanks-linen-pocket-pillow-cases-for-birthday-christmas-thanksgivi/main.webp",
        "available": true
      }
    ]
  },
  {
    "slug": "multi-size-glass-bottle-creativity-dew-collection-glass-vase-micro-landscape-succulent-moss-land",
    "categorySlug": "tabletop-vessels",
    "sku": "1005009418020605",
    "name": {
      "en": "Glass Vase"
    },
    "price": {
      "amount": 16,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/multi-size-glass-bottle-creativity-dew-collection-glass-vase-micro-landscape-succulent-moss-land/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/multi-size-glass-bottle-creativity-dew-collection-glass-vase-micro-landscape-succulent-moss-land/detail-1.webp",
      "/images/imported/aliexpress/multi-size-glass-bottle-creativity-dew-collection-glass-vase-micro-landscape-succulent-moss-land/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative vessel"
      },
      {
        "name": "Material",
        "value": "Glass"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or plant styling"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      },
      {
        "name": "Shape",
        "value": "Bud, Bottle, Round"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Bud",
          "Bottle",
          "Round"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005009418020605-small-bud",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bud"
        },
        "price": 16,
        "currency": "USD",
        "image": "/images/imported/aliexpress/multi-size-glass-bottle-creativity-dew-collection-glass-vase-micro-landscape-succulent-moss-land/main.avif",
        "available": true
      },
      {
        "sku": "1005009418020605-small-bottle",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bottle"
        },
        "price": 16,
        "currency": "USD",
        "image": "/images/imported/aliexpress/multi-size-glass-bottle-creativity-dew-collection-glass-vase-micro-landscape-succulent-moss-land/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005009418020605-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 16,
        "currency": "USD",
        "image": "/images/imported/aliexpress/multi-size-glass-bottle-creativity-dew-collection-glass-vase-micro-landscape-succulent-moss-land/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005009418020605-medium-bud",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bud"
        },
        "price": 19,
        "currency": "USD",
        "image": "/images/imported/aliexpress/multi-size-glass-bottle-creativity-dew-collection-glass-vase-micro-landscape-succulent-moss-land/main.avif",
        "available": true
      },
      {
        "sku": "1005009418020605-medium-bottle",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bottle"
        },
        "price": 19,
        "currency": "USD",
        "image": "/images/imported/aliexpress/multi-size-glass-bottle-creativity-dew-collection-glass-vase-micro-landscape-succulent-moss-land/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005009418020605-medium-round",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Round"
        },
        "price": 19,
        "currency": "USD",
        "image": "/images/imported/aliexpress/multi-size-glass-bottle-creativity-dew-collection-glass-vase-micro-landscape-succulent-moss-land/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005009418020605-large-bud",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bud"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/multi-size-glass-bottle-creativity-dew-collection-glass-vase-micro-landscape-succulent-moss-land/main.avif",
        "available": true
      },
      {
        "sku": "1005009418020605-large-bottle",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bottle"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/multi-size-glass-bottle-creativity-dew-collection-glass-vase-micro-landscape-succulent-moss-land/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005009418020605-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/multi-size-glass-bottle-creativity-dew-collection-glass-vase-micro-landscape-succulent-moss-land/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "cotton-linen-drawstring-bags-travel-cosmetic-organizer-coin-pocket-bags-purse-earphone-keys-stor",
    "categorySlug": "entryway-objects",
    "sku": "1005009438174110",
    "name": {
      "en": "Linen Storage Bag"
    },
    "price": {
      "amount": 30,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/cotton-linen-drawstring-bags-travel-cosmetic-organizer-coin-pocket-bags-purse-earphone-keys-stor/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/cotton-linen-drawstring-bags-travel-cosmetic-organizer-coin-pocket-bags-purse-earphone-keys-stor/detail-1.webp",
      "/images/imported/aliexpress/cotton-linen-drawstring-bags-travel-cosmetic-organizer-coin-pocket-bags-purse-earphone-keys-stor/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Storage accent"
      },
      {
        "name": "Material",
        "value": "Cotton linen fabric"
      },
      {
        "name": "Suggested Use",
        "value": "Cosmetic samples, travel jars, and vanity storage"
      },
      {
        "name": "Pattern",
        "value": "Blue Floral, White Floral, Gray Floral"
      },
      {
        "name": "Size",
        "value": "24.2 x 31.7 cm, 34.3 cm width"
      }
    ],
    "options": [
      {
        "name": "Pattern",
        "values": [
          "Blue Floral",
          "White Floral",
          "Gray Floral"
        ]
      },
      {
        "name": "Size",
        "values": [
          "24.2 x 31.7 cm",
          "34.3 cm width"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005009438174110-blue-floral-24-2-x-31-7-cm",
        "optionValues": {
          "Pattern": "Blue Floral",
          "Size": "24.2 x 31.7 cm"
        },
        "price": 33,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cotton-linen-drawstring-bags-travel-cosmetic-organizer-coin-pocket-bags-purse-earphone-keys-stor/main.avif",
        "available": true
      },
      {
        "sku": "1005009438174110-blue-floral-34-3-cm-width",
        "optionValues": {
          "Pattern": "Blue Floral",
          "Size": "34.3 cm width"
        },
        "price": 30,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cotton-linen-drawstring-bags-travel-cosmetic-organizer-coin-pocket-bags-purse-earphone-keys-stor/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005009438174110-white-floral-24-2-x-31-7-cm",
        "optionValues": {
          "Pattern": "White Floral",
          "Size": "24.2 x 31.7 cm"
        },
        "price": 33,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cotton-linen-drawstring-bags-travel-cosmetic-organizer-coin-pocket-bags-purse-earphone-keys-stor/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005009438174110-white-floral-34-3-cm-width",
        "optionValues": {
          "Pattern": "White Floral",
          "Size": "34.3 cm width"
        },
        "price": 30,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cotton-linen-drawstring-bags-travel-cosmetic-organizer-coin-pocket-bags-purse-earphone-keys-stor/main.avif",
        "available": true
      },
      {
        "sku": "1005009438174110-gray-floral-24-2-x-31-7-cm",
        "optionValues": {
          "Pattern": "Gray Floral",
          "Size": "24.2 x 31.7 cm"
        },
        "price": 33,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cotton-linen-drawstring-bags-travel-cosmetic-organizer-coin-pocket-bags-purse-earphone-keys-stor/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005009438174110-gray-floral-34-3-cm-width",
        "optionValues": {
          "Pattern": "Gray Floral",
          "Size": "34.3 cm width"
        },
        "price": 30,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cotton-linen-drawstring-bags-travel-cosmetic-organizer-coin-pocket-bags-purse-earphone-keys-stor/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "ceramic-jewelry-tray-decorative-storage-plate-for-keys-vanity-tabletop-display-dish-entryway-cat",
    "categorySlug": "entryway-objects",
    "sku": "1005009496331862",
    "name": {
      "en": "Cat Ceramic Tray"
    },
    "price": {
      "amount": 26,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/ceramic-jewelry-tray-decorative-storage-plate-for-keys-vanity-tabletop-display-dish-entryway-cat/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/ceramic-jewelry-tray-decorative-storage-plate-for-keys-vanity-tabletop-display-dish-entryway-cat/detail-1.avif",
      "/images/imported/aliexpress/ceramic-jewelry-tray-decorative-storage-plate-for-keys-vanity-tabletop-display-dish-entryway-cat/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative tray"
      },
      {
        "name": "Material",
        "value": "Ceramic"
      },
      {
        "name": "Suggested Use",
        "value": "Entryway catchall styling"
      },
      {
        "name": "Color",
        "value": "Green, Black"
      },
      {
        "name": "Size",
        "value": "Small, Large"
      }
    ],
    "options": [
      {
        "name": "Color",
        "values": [
          "Green",
          "Black"
        ]
      },
      {
        "name": "Size",
        "values": [
          "Small",
          "Large"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005009496331862-green-small",
        "optionValues": {
          "Color": "Green",
          "Size": "Small"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-jewelry-tray-decorative-storage-plate-for-keys-vanity-tabletop-display-dish-entryway-cat/main.avif",
        "available": true
      },
      {
        "sku": "1005009496331862-green-large",
        "optionValues": {
          "Color": "Green",
          "Size": "Large"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-jewelry-tray-decorative-storage-plate-for-keys-vanity-tabletop-display-dish-entryway-cat/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005009496331862-black-small",
        "optionValues": {
          "Color": "Black",
          "Size": "Small"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-jewelry-tray-decorative-storage-plate-for-keys-vanity-tabletop-display-dish-entryway-cat/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005009496331862-black-large",
        "optionValues": {
          "Color": "Black",
          "Size": "Large"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-jewelry-tray-decorative-storage-plate-for-keys-vanity-tabletop-display-dish-entryway-cat/main.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "time-book-house-diy-bookends-retro-wooden-book-nook-figurines-miniatures-bookshelf-kits-home-dec",
    "categorySlug": "desk-accents",
    "sku": "1005009524939367",
    "name": {
      "en": "Wood Bookends"
    },
    "price": {
      "amount": 25,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/time-book-house-diy-bookends-retro-wooden-book-nook-figurines-miniatures-bookshelf-kits-home-dec/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/time-book-house-diy-bookends-retro-wooden-book-nook-figurines-miniatures-bookshelf-kits-home-dec/detail-1.webp",
      "/images/imported/aliexpress/time-book-house-diy-bookends-retro-wooden-book-nook-figurines-miniatures-bookshelf-kits-home-dec/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Home decor accent"
      },
      {
        "name": "Material",
        "value": "Wood"
      },
      {
        "name": "Suggested Use",
        "value": "Desk styling and organization"
      },
      {
        "name": "Design",
        "value": "Classic, Minimal"
      }
    ],
    "options": [
      {
        "name": "Set Size",
        "values": [
          "Single",
          "Pair"
        ]
      },
      {
        "name": "Design",
        "values": [
          "Classic",
          "Minimal"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005009524939367-single-classic",
        "optionValues": {
          "Set Size": "Single",
          "Design": "Classic"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/time-book-house-diy-bookends-retro-wooden-book-nook-figurines-miniatures-bookshelf-kits-home-dec/main.avif",
        "available": true
      },
      {
        "sku": "1005009524939367-single-minimal",
        "optionValues": {
          "Set Size": "Single",
          "Design": "Minimal"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/time-book-house-diy-bookends-retro-wooden-book-nook-figurines-miniatures-bookshelf-kits-home-dec/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005009524939367-pair-classic",
        "optionValues": {
          "Set Size": "Pair",
          "Design": "Classic"
        },
        "price": 33,
        "currency": "USD",
        "image": "/images/imported/aliexpress/time-book-house-diy-bookends-retro-wooden-book-nook-figurines-miniatures-bookshelf-kits-home-dec/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005009524939367-pair-minimal",
        "optionValues": {
          "Set Size": "Pair",
          "Design": "Minimal"
        },
        "price": 33,
        "currency": "USD",
        "image": "/images/imported/aliexpress/time-book-house-diy-bookends-retro-wooden-book-nook-figurines-miniatures-bookshelf-kits-home-dec/main.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "holds-30-40-50-keys-versatile-roll-up-key-storage-box-security-hook-decor-hook-weatherproof-port",
    "categorySlug": "tabletop-vessels",
    "sku": "1005009920813555",
    "name": {
      "en": "Hook"
    },
    "price": {
      "amount": 18,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/holds-30-40-50-keys-versatile-roll-up-key-storage-box-security-hook-decor-hook-weatherproof-port/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/holds-30-40-50-keys-versatile-roll-up-key-storage-box-security-hook-decor-hook-weatherproof-port/detail-1.webp",
      "/images/imported/aliexpress/holds-30-40-50-keys-versatile-roll-up-key-storage-box-security-hook-decor-hook-weatherproof-port/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Storage accent"
      },
      {
        "name": "Suggested Use",
        "value": "Desk styling and organization"
      },
      {
        "name": "Capacity",
        "value": "30 Keys, 40 Keys, 50 Keys"
      },
      {
        "name": "Pack Size",
        "value": "1 pcs, 2 pcs, 5 pcs"
      }
    ],
    "options": [
      {
        "name": "Capacity",
        "values": [
          "30 Keys",
          "40 Keys",
          "50 Keys"
        ]
      },
      {
        "name": "Pack Size",
        "values": [
          "1 pcs",
          "2 pcs",
          "5 pcs"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005009920813555-30-keys-1-pcs",
        "optionValues": {
          "Capacity": "30 Keys",
          "Pack Size": "1 pcs"
        },
        "price": 18,
        "currency": "USD",
        "image": "/images/imported/aliexpress/holds-30-40-50-keys-versatile-roll-up-key-storage-box-security-hook-decor-hook-weatherproof-port/main.avif",
        "available": true
      },
      {
        "sku": "1005009920813555-30-keys-2-pcs",
        "optionValues": {
          "Capacity": "30 Keys",
          "Pack Size": "2 pcs"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/holds-30-40-50-keys-versatile-roll-up-key-storage-box-security-hook-decor-hook-weatherproof-port/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005009920813555-30-keys-5-pcs",
        "optionValues": {
          "Capacity": "30 Keys",
          "Pack Size": "5 pcs"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/holds-30-40-50-keys-versatile-roll-up-key-storage-box-security-hook-decor-hook-weatherproof-port/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005009920813555-40-keys-1-pcs",
        "optionValues": {
          "Capacity": "40 Keys",
          "Pack Size": "1 pcs"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/holds-30-40-50-keys-versatile-roll-up-key-storage-box-security-hook-decor-hook-weatherproof-port/main.avif",
        "available": true
      },
      {
        "sku": "1005009920813555-40-keys-2-pcs",
        "optionValues": {
          "Capacity": "40 Keys",
          "Pack Size": "2 pcs"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/holds-30-40-50-keys-versatile-roll-up-key-storage-box-security-hook-decor-hook-weatherproof-port/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005009920813555-40-keys-5-pcs",
        "optionValues": {
          "Capacity": "40 Keys",
          "Pack Size": "5 pcs"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/holds-30-40-50-keys-versatile-roll-up-key-storage-box-security-hook-decor-hook-weatherproof-port/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005009920813555-50-keys-1-pcs",
        "optionValues": {
          "Capacity": "50 Keys",
          "Pack Size": "1 pcs"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/holds-30-40-50-keys-versatile-roll-up-key-storage-box-security-hook-decor-hook-weatherproof-port/main.avif",
        "available": true
      },
      {
        "sku": "1005009920813555-50-keys-2-pcs",
        "optionValues": {
          "Capacity": "50 Keys",
          "Pack Size": "2 pcs"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/holds-30-40-50-keys-versatile-roll-up-key-storage-box-security-hook-decor-hook-weatherproof-port/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005009920813555-50-keys-5-pcs",
        "optionValues": {
          "Capacity": "50 Keys",
          "Pack Size": "5 pcs"
        },
        "price": 30,
        "currency": "USD",
        "image": "/images/imported/aliexpress/holds-30-40-50-keys-versatile-roll-up-key-storage-box-security-hook-decor-hook-weatherproof-port/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "wabi-sabi-natural-travertine-tray-ceramic-jewelry-perfume-organizer-bowl-aesthetic-home-decor-di",
    "categorySlug": "tabletop-vessels",
    "sku": "1005009929255911",
    "name": {
      "en": "Natural Wabi Sabi Ceramic Tray"
    },
    "price": {
      "amount": 25,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/wabi-sabi-natural-travertine-tray-ceramic-jewelry-perfume-organizer-bowl-aesthetic-home-decor-di/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/wabi-sabi-natural-travertine-tray-ceramic-jewelry-perfume-organizer-bowl-aesthetic-home-decor-di/detail-1.avif",
      "/images/imported/aliexpress/wabi-sabi-natural-travertine-tray-ceramic-jewelry-perfume-organizer-bowl-aesthetic-home-decor-di/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative tray"
      },
      {
        "name": "Material",
        "value": "Ceramic"
      },
      {
        "name": "Color",
        "value": "Natural"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or small-room styling"
      },
      {
        "name": "Size",
        "value": "Small, Large"
      },
      {
        "name": "Shape",
        "value": "Round, Oval, Rectangular"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Round",
          "Oval",
          "Rectangular"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005009929255911-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/wabi-sabi-natural-travertine-tray-ceramic-jewelry-perfume-organizer-bowl-aesthetic-home-decor-di/main.webp",
        "available": true
      },
      {
        "sku": "1005009929255911-small-oval",
        "optionValues": {
          "Size": "Small",
          "Shape": "Oval"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/wabi-sabi-natural-travertine-tray-ceramic-jewelry-perfume-organizer-bowl-aesthetic-home-decor-di/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005009929255911-small-rectangular",
        "optionValues": {
          "Size": "Small",
          "Shape": "Rectangular"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/wabi-sabi-natural-travertine-tray-ceramic-jewelry-perfume-organizer-bowl-aesthetic-home-decor-di/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005009929255911-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/wabi-sabi-natural-travertine-tray-ceramic-jewelry-perfume-organizer-bowl-aesthetic-home-decor-di/main.webp",
        "available": true
      },
      {
        "sku": "1005009929255911-large-oval",
        "optionValues": {
          "Size": "Large",
          "Shape": "Oval"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/wabi-sabi-natural-travertine-tray-ceramic-jewelry-perfume-organizer-bowl-aesthetic-home-decor-di/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005009929255911-large-rectangular",
        "optionValues": {
          "Size": "Large",
          "Shape": "Rectangular"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/wabi-sabi-natural-travertine-tray-ceramic-jewelry-perfume-organizer-bowl-aesthetic-home-decor-di/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "new-1-2-3-layers-hanging-storage-bags-sundries-storage-over-the-door-wall-door-storage-non-woven",
    "categorySlug": "tabletop-vessels",
    "sku": "1005009933179757",
    "name": {
      "en": "Storage Bag"
    },
    "price": {
      "amount": 25,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/new-1-2-3-layers-hanging-storage-bags-sundries-storage-over-the-door-wall-door-storage-non-woven/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/new-1-2-3-layers-hanging-storage-bags-sundries-storage-over-the-door-wall-door-storage-non-woven/detail-1.webp",
      "/images/imported/aliexpress/new-1-2-3-layers-hanging-storage-bags-sundries-storage-over-the-door-wall-door-storage-non-woven/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Storage accent"
      },
      {
        "name": "Suggested Use",
        "value": "Entryway catchall styling"
      },
      {
        "name": "Layers",
        "value": "1 Layer, 2 Layers, 3 Layers"
      },
      {
        "name": "Color",
        "value": "Natural, Blue, Gray"
      }
    ],
    "options": [
      {
        "name": "Layers",
        "values": [
          "1 Layer",
          "2 Layers",
          "3 Layers"
        ]
      },
      {
        "name": "Color",
        "values": [
          "Natural",
          "Blue",
          "Gray"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005009933179757-1-layer-natural",
        "optionValues": {
          "Layers": "1 Layer",
          "Color": "Natural"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/new-1-2-3-layers-hanging-storage-bags-sundries-storage-over-the-door-wall-door-storage-non-woven/main.avif",
        "available": true
      },
      {
        "sku": "1005009933179757-1-layer-blue",
        "optionValues": {
          "Layers": "1 Layer",
          "Color": "Blue"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/new-1-2-3-layers-hanging-storage-bags-sundries-storage-over-the-door-wall-door-storage-non-woven/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005009933179757-1-layer-gray",
        "optionValues": {
          "Layers": "1 Layer",
          "Color": "Gray"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/new-1-2-3-layers-hanging-storage-bags-sundries-storage-over-the-door-wall-door-storage-non-woven/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005009933179757-2-layers-natural",
        "optionValues": {
          "Layers": "2 Layers",
          "Color": "Natural"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/new-1-2-3-layers-hanging-storage-bags-sundries-storage-over-the-door-wall-door-storage-non-woven/main.avif",
        "available": true
      },
      {
        "sku": "1005009933179757-2-layers-blue",
        "optionValues": {
          "Layers": "2 Layers",
          "Color": "Blue"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/new-1-2-3-layers-hanging-storage-bags-sundries-storage-over-the-door-wall-door-storage-non-woven/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005009933179757-2-layers-gray",
        "optionValues": {
          "Layers": "2 Layers",
          "Color": "Gray"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/new-1-2-3-layers-hanging-storage-bags-sundries-storage-over-the-door-wall-door-storage-non-woven/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005009933179757-3-layers-natural",
        "optionValues": {
          "Layers": "3 Layers",
          "Color": "Natural"
        },
        "price": 31,
        "currency": "USD",
        "image": "/images/imported/aliexpress/new-1-2-3-layers-hanging-storage-bags-sundries-storage-over-the-door-wall-door-storage-non-woven/main.avif",
        "available": true
      },
      {
        "sku": "1005009933179757-3-layers-blue",
        "optionValues": {
          "Layers": "3 Layers",
          "Color": "Blue"
        },
        "price": 31,
        "currency": "USD",
        "image": "/images/imported/aliexpress/new-1-2-3-layers-hanging-storage-bags-sundries-storage-over-the-door-wall-door-storage-non-woven/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005009933179757-3-layers-gray",
        "optionValues": {
          "Layers": "3 Layers",
          "Color": "Gray"
        },
        "price": 31,
        "currency": "USD",
        "image": "/images/imported/aliexpress/new-1-2-3-layers-hanging-storage-bags-sundries-storage-over-the-door-wall-door-storage-non-woven/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "berserk-bookends-bookends-ornament-dragon-slaying-knife-bookstop-resin-non-slip-suitable-for-rea",
    "categorySlug": "desk-accents",
    "sku": "1005010036243600",
    "name": {
      "en": "Resin Bookends"
    },
    "price": {
      "amount": 18,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/berserk-bookends-bookends-ornament-dragon-slaying-knife-bookstop-resin-non-slip-suitable-for-rea/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/berserk-bookends-bookends-ornament-dragon-slaying-knife-bookstop-resin-non-slip-suitable-for-rea/detail-1.avif",
      "/images/imported/aliexpress/berserk-bookends-bookends-ornament-dragon-slaying-knife-bookstop-resin-non-slip-suitable-for-rea/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Home decor accent"
      },
      {
        "name": "Material",
        "value": "Resin"
      },
      {
        "name": "Suggested Use",
        "value": "Desk styling and organization"
      },
      {
        "name": "Design",
        "value": "Dragon, Classic"
      }
    ],
    "options": [
      {
        "name": "Set Size",
        "values": [
          "Single",
          "Pair"
        ]
      },
      {
        "name": "Design",
        "values": [
          "Dragon",
          "Classic"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005010036243600-single-dragon",
        "optionValues": {
          "Set Size": "Single",
          "Design": "Dragon"
        },
        "price": 18,
        "currency": "USD",
        "image": "/images/imported/aliexpress/berserk-bookends-bookends-ornament-dragon-slaying-knife-bookstop-resin-non-slip-suitable-for-rea/main.webp",
        "available": true
      },
      {
        "sku": "1005010036243600-single-classic",
        "optionValues": {
          "Set Size": "Single",
          "Design": "Classic"
        },
        "price": 18,
        "currency": "USD",
        "image": "/images/imported/aliexpress/berserk-bookends-bookends-ornament-dragon-slaying-knife-bookstop-resin-non-slip-suitable-for-rea/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005010036243600-pair-dragon",
        "optionValues": {
          "Set Size": "Pair",
          "Design": "Dragon"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/berserk-bookends-bookends-ornament-dragon-slaying-knife-bookstop-resin-non-slip-suitable-for-rea/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005010036243600-pair-classic",
        "optionValues": {
          "Set Size": "Pair",
          "Design": "Classic"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/berserk-bookends-bookends-ornament-dragon-slaying-knife-bookstop-resin-non-slip-suitable-for-rea/main.webp",
        "available": true
      }
    ]
  },
  {
    "slug": "rustic-wood-key-holder-for-wall-farmhouse-wall-shelf-wall-mounted-home-decor-wall-floating-shelf",
    "categorySlug": "entryway-objects",
    "sku": "1005010158916579",
    "name": {
      "en": "Rustic Wall Mounted Wood Hook"
    },
    "price": {
      "amount": 18,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/rustic-wood-key-holder-for-wall-farmhouse-wall-shelf-wall-mounted-home-decor-wall-floating-shelf/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/rustic-wood-key-holder-for-wall-farmhouse-wall-shelf-wall-mounted-home-decor-wall-floating-shelf/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Storage accent"
      },
      {
        "name": "Material",
        "value": "Wood"
      },
      {
        "name": "Suggested Use",
        "value": "Entryway catchall styling"
      },
      {
        "name": "Size",
        "value": "Small, Large"
      },
      {
        "name": "Shape",
        "value": "Round, Oval, Rectangular"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Round",
          "Oval",
          "Rectangular"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005010158916579-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 18,
        "currency": "USD",
        "image": "/images/imported/aliexpress/rustic-wood-key-holder-for-wall-farmhouse-wall-shelf-wall-mounted-home-decor-wall-floating-shelf/main.webp",
        "available": true
      },
      {
        "sku": "1005010158916579-small-oval",
        "optionValues": {
          "Size": "Small",
          "Shape": "Oval"
        },
        "price": 18,
        "currency": "USD",
        "image": "/images/imported/aliexpress/rustic-wood-key-holder-for-wall-farmhouse-wall-shelf-wall-mounted-home-decor-wall-floating-shelf/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005010158916579-small-rectangular",
        "optionValues": {
          "Size": "Small",
          "Shape": "Rectangular"
        },
        "price": 18,
        "currency": "USD",
        "image": "/images/imported/aliexpress/rustic-wood-key-holder-for-wall-farmhouse-wall-shelf-wall-mounted-home-decor-wall-floating-shelf/main.webp",
        "available": true
      },
      {
        "sku": "1005010158916579-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/rustic-wood-key-holder-for-wall-farmhouse-wall-shelf-wall-mounted-home-decor-wall-floating-shelf/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005010158916579-large-oval",
        "optionValues": {
          "Size": "Large",
          "Shape": "Oval"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/rustic-wood-key-holder-for-wall-farmhouse-wall-shelf-wall-mounted-home-decor-wall-floating-shelf/main.webp",
        "available": true
      },
      {
        "sku": "1005010158916579-large-rectangular",
        "optionValues": {
          "Size": "Large",
          "Shape": "Rectangular"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/rustic-wood-key-holder-for-wall-farmhouse-wall-shelf-wall-mounted-home-decor-wall-floating-shelf/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "thickened-coarse-linen-cotton-home-textile-fabric-sofa-table-cloth-pillow-case-bag-storage-baske",
    "categorySlug": "entryway-objects",
    "sku": "1005010246703433",
    "name": {
      "en": "Linen Fabric Roll"
    },
    "price": {
      "amount": 28,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/thickened-coarse-linen-cotton-home-textile-fabric-sofa-table-cloth-pillow-case-bag-storage-baske/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/thickened-coarse-linen-cotton-home-textile-fabric-sofa-table-cloth-pillow-case-bag-storage-baske/detail-1.webp",
      "/images/imported/aliexpress/thickened-coarse-linen-cotton-home-textile-fabric-sofa-table-cloth-pillow-case-bag-storage-baske/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Cosmetic storage jar"
      },
      {
        "name": "Material",
        "value": "Cotton linen fabric"
      },
      {
        "name": "Suggested Use",
        "value": "Entryway catchall styling"
      },
      {
        "name": "Color",
        "value": "Taupe, Gray, Sage Green, Terracotta, Beige"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      }
    ],
    "options": [
      {
        "name": "Color",
        "values": [
          "Taupe",
          "Gray",
          "Sage Green",
          "Terracotta",
          "Beige"
        ]
      },
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005010246703433-taupe-small",
        "optionValues": {
          "Color": "Taupe",
          "Size": "Small"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/thickened-coarse-linen-cotton-home-textile-fabric-sofa-table-cloth-pillow-case-bag-storage-baske/main.avif",
        "available": true
      },
      {
        "sku": "1005010246703433-taupe-medium",
        "optionValues": {
          "Color": "Taupe",
          "Size": "Medium"
        },
        "price": 31,
        "currency": "USD",
        "image": "/images/imported/aliexpress/thickened-coarse-linen-cotton-home-textile-fabric-sofa-table-cloth-pillow-case-bag-storage-baske/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005010246703433-taupe-large",
        "optionValues": {
          "Color": "Taupe",
          "Size": "Large"
        },
        "price": 34,
        "currency": "USD",
        "image": "/images/imported/aliexpress/thickened-coarse-linen-cotton-home-textile-fabric-sofa-table-cloth-pillow-case-bag-storage-baske/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005010246703433-gray-small",
        "optionValues": {
          "Color": "Gray",
          "Size": "Small"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/thickened-coarse-linen-cotton-home-textile-fabric-sofa-table-cloth-pillow-case-bag-storage-baske/main.avif",
        "available": true
      },
      {
        "sku": "1005010246703433-gray-medium",
        "optionValues": {
          "Color": "Gray",
          "Size": "Medium"
        },
        "price": 31,
        "currency": "USD",
        "image": "/images/imported/aliexpress/thickened-coarse-linen-cotton-home-textile-fabric-sofa-table-cloth-pillow-case-bag-storage-baske/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005010246703433-gray-large",
        "optionValues": {
          "Color": "Gray",
          "Size": "Large"
        },
        "price": 34,
        "currency": "USD",
        "image": "/images/imported/aliexpress/thickened-coarse-linen-cotton-home-textile-fabric-sofa-table-cloth-pillow-case-bag-storage-baske/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005010246703433-sage-green-small",
        "optionValues": {
          "Color": "Sage Green",
          "Size": "Small"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/thickened-coarse-linen-cotton-home-textile-fabric-sofa-table-cloth-pillow-case-bag-storage-baske/main.avif",
        "available": true
      },
      {
        "sku": "1005010246703433-sage-green-medium",
        "optionValues": {
          "Color": "Sage Green",
          "Size": "Medium"
        },
        "price": 31,
        "currency": "USD",
        "image": "/images/imported/aliexpress/thickened-coarse-linen-cotton-home-textile-fabric-sofa-table-cloth-pillow-case-bag-storage-baske/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005010246703433-sage-green-large",
        "optionValues": {
          "Color": "Sage Green",
          "Size": "Large"
        },
        "price": 34,
        "currency": "USD",
        "image": "/images/imported/aliexpress/thickened-coarse-linen-cotton-home-textile-fabric-sofa-table-cloth-pillow-case-bag-storage-baske/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005010246703433-terracotta-small",
        "optionValues": {
          "Color": "Terracotta",
          "Size": "Small"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/thickened-coarse-linen-cotton-home-textile-fabric-sofa-table-cloth-pillow-case-bag-storage-baske/main.avif",
        "available": true
      },
      {
        "sku": "1005010246703433-terracotta-medium",
        "optionValues": {
          "Color": "Terracotta",
          "Size": "Medium"
        },
        "price": 31,
        "currency": "USD",
        "image": "/images/imported/aliexpress/thickened-coarse-linen-cotton-home-textile-fabric-sofa-table-cloth-pillow-case-bag-storage-baske/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005010246703433-terracotta-large",
        "optionValues": {
          "Color": "Terracotta",
          "Size": "Large"
        },
        "price": 34,
        "currency": "USD",
        "image": "/images/imported/aliexpress/thickened-coarse-linen-cotton-home-textile-fabric-sofa-table-cloth-pillow-case-bag-storage-baske/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005010246703433-beige-small",
        "optionValues": {
          "Color": "Beige",
          "Size": "Small"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/thickened-coarse-linen-cotton-home-textile-fabric-sofa-table-cloth-pillow-case-bag-storage-baske/main.avif",
        "available": true
      },
      {
        "sku": "1005010246703433-beige-medium",
        "optionValues": {
          "Color": "Beige",
          "Size": "Medium"
        },
        "price": 31,
        "currency": "USD",
        "image": "/images/imported/aliexpress/thickened-coarse-linen-cotton-home-textile-fabric-sofa-table-cloth-pillow-case-bag-storage-baske/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005010246703433-beige-large",
        "optionValues": {
          "Color": "Beige",
          "Size": "Large"
        },
        "price": 34,
        "currency": "USD",
        "image": "/images/imported/aliexpress/thickened-coarse-linen-cotton-home-textile-fabric-sofa-table-cloth-pillow-case-bag-storage-baske/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "for-fresh-flowers-lucky-bamboo-home-decorsmoke-gray-transparent-glass-vase-with-floral-base",
    "categorySlug": "tabletop-vessels",
    "sku": "1005010264096727",
    "name": {
      "en": "Floral Glass Vase"
    },
    "price": {
      "amount": 18,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/for-fresh-flowers-lucky-bamboo-home-decorsmoke-gray-transparent-glass-vase-with-floral-base/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/for-fresh-flowers-lucky-bamboo-home-decorsmoke-gray-transparent-glass-vase-with-floral-base/detail-1.webp",
      "/images/imported/aliexpress/for-fresh-flowers-lucky-bamboo-home-decorsmoke-gray-transparent-glass-vase-with-floral-base/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative vessel"
      },
      {
        "name": "Material",
        "value": "Glass"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or plant styling"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      },
      {
        "name": "Shape",
        "value": "Bud, Bottle, Round"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Bud",
          "Bottle",
          "Round"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005010264096727-small-bud",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bud"
        },
        "price": 18,
        "currency": "USD",
        "image": "/images/imported/aliexpress/for-fresh-flowers-lucky-bamboo-home-decorsmoke-gray-transparent-glass-vase-with-floral-base/main.avif",
        "available": true
      },
      {
        "sku": "1005010264096727-small-bottle",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bottle"
        },
        "price": 18,
        "currency": "USD",
        "image": "/images/imported/aliexpress/for-fresh-flowers-lucky-bamboo-home-decorsmoke-gray-transparent-glass-vase-with-floral-base/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005010264096727-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 18,
        "currency": "USD",
        "image": "/images/imported/aliexpress/for-fresh-flowers-lucky-bamboo-home-decorsmoke-gray-transparent-glass-vase-with-floral-base/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005010264096727-medium-bud",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bud"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/for-fresh-flowers-lucky-bamboo-home-decorsmoke-gray-transparent-glass-vase-with-floral-base/main.avif",
        "available": true
      },
      {
        "sku": "1005010264096727-medium-bottle",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bottle"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/for-fresh-flowers-lucky-bamboo-home-decorsmoke-gray-transparent-glass-vase-with-floral-base/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005010264096727-medium-round",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Round"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/for-fresh-flowers-lucky-bamboo-home-decorsmoke-gray-transparent-glass-vase-with-floral-base/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005010264096727-large-bud",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bud"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/for-fresh-flowers-lucky-bamboo-home-decorsmoke-gray-transparent-glass-vase-with-floral-base/main.avif",
        "available": true
      },
      {
        "sku": "1005010264096727-large-bottle",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bottle"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/for-fresh-flowers-lucky-bamboo-home-decorsmoke-gray-transparent-glass-vase-with-floral-base/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005010264096727-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/for-fresh-flowers-lucky-bamboo-home-decorsmoke-gray-transparent-glass-vase-with-floral-base/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "rust-resistant-coating-vintage-metal-wall-mount-letter-box-cast-iron-brass-antique-mailbox",
    "categorySlug": "tabletop-vessels",
    "sku": "1005010456689836",
    "name": {
      "en": "Vintage Metal Storage Box"
    },
    "price": {
      "amount": 36,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/rust-resistant-coating-vintage-metal-wall-mount-letter-box-cast-iron-brass-antique-mailbox/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/rust-resistant-coating-vintage-metal-wall-mount-letter-box-cast-iron-brass-antique-mailbox/detail-1.avif",
      "/images/imported/aliexpress/rust-resistant-coating-vintage-metal-wall-mount-letter-box-cast-iron-brass-antique-mailbox/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Home decor accent"
      },
      {
        "name": "Material",
        "value": "Metal"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or small-room styling"
      },
      {
        "name": "Design",
        "value": "Classic, Minimal"
      }
    ],
    "options": [
      {
        "name": "Set Size",
        "values": [
          "Single",
          "Pair"
        ]
      },
      {
        "name": "Design",
        "values": [
          "Classic",
          "Minimal"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005010456689836-single-classic",
        "optionValues": {
          "Set Size": "Single",
          "Design": "Classic"
        },
        "price": 36,
        "currency": "USD",
        "image": "/images/imported/aliexpress/rust-resistant-coating-vintage-metal-wall-mount-letter-box-cast-iron-brass-antique-mailbox/main.webp",
        "available": true
      },
      {
        "sku": "1005010456689836-single-minimal",
        "optionValues": {
          "Set Size": "Single",
          "Design": "Minimal"
        },
        "price": 36,
        "currency": "USD",
        "image": "/images/imported/aliexpress/rust-resistant-coating-vintage-metal-wall-mount-letter-box-cast-iron-brass-antique-mailbox/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005010456689836-pair-classic",
        "optionValues": {
          "Set Size": "Pair",
          "Design": "Classic"
        },
        "price": 44,
        "currency": "USD",
        "image": "/images/imported/aliexpress/rust-resistant-coating-vintage-metal-wall-mount-letter-box-cast-iron-brass-antique-mailbox/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005010456689836-pair-minimal",
        "optionValues": {
          "Set Size": "Pair",
          "Design": "Minimal"
        },
        "price": 44,
        "currency": "USD",
        "image": "/images/imported/aliexpress/rust-resistant-coating-vintage-metal-wall-mount-letter-box-cast-iron-brass-antique-mailbox/main.webp",
        "available": true
      }
    ]
  },
  {
    "slug": "natural-oak-wood-wall-hooks-entryway-key-holder-clothes-hat-scarf-handbag-hanger-hook-heavy-duty",
    "categorySlug": "entryway-objects",
    "sku": "1005010518748933",
    "name": {
      "en": "Natural Wood Hook"
    },
    "price": {
      "amount": 23,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/natural-oak-wood-wall-hooks-entryway-key-holder-clothes-hat-scarf-handbag-hanger-hook-heavy-duty/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/natural-oak-wood-wall-hooks-entryway-key-holder-clothes-hat-scarf-handbag-hanger-hook-heavy-duty/detail-1.webp",
      "/images/imported/aliexpress/natural-oak-wood-wall-hooks-entryway-key-holder-clothes-hat-scarf-handbag-hanger-hook-heavy-duty/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Storage accent"
      },
      {
        "name": "Material",
        "value": "Wood"
      },
      {
        "name": "Color",
        "value": "Natural"
      },
      {
        "name": "Suggested Use",
        "value": "Entryway catchall styling"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      }
    ],
    "options": [
      {
        "name": "Finish",
        "values": [
          "Natural Wood",
          "Walnut"
        ]
      },
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005010518748933-natural-wood-small",
        "optionValues": {
          "Finish": "Natural Wood",
          "Size": "Small"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/natural-oak-wood-wall-hooks-entryway-key-holder-clothes-hat-scarf-handbag-hanger-hook-heavy-duty/main.avif",
        "available": true
      },
      {
        "sku": "1005010518748933-natural-wood-medium",
        "optionValues": {
          "Finish": "Natural Wood",
          "Size": "Medium"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/natural-oak-wood-wall-hooks-entryway-key-holder-clothes-hat-scarf-handbag-hanger-hook-heavy-duty/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005010518748933-natural-wood-large",
        "optionValues": {
          "Finish": "Natural Wood",
          "Size": "Large"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/natural-oak-wood-wall-hooks-entryway-key-holder-clothes-hat-scarf-handbag-hanger-hook-heavy-duty/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005010518748933-walnut-small",
        "optionValues": {
          "Finish": "Walnut",
          "Size": "Small"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/natural-oak-wood-wall-hooks-entryway-key-holder-clothes-hat-scarf-handbag-hanger-hook-heavy-duty/main.avif",
        "available": true
      },
      {
        "sku": "1005010518748933-walnut-medium",
        "optionValues": {
          "Finish": "Walnut",
          "Size": "Medium"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/natural-oak-wood-wall-hooks-entryway-key-holder-clothes-hat-scarf-handbag-hanger-hook-heavy-duty/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005010518748933-walnut-large",
        "optionValues": {
          "Finish": "Walnut",
          "Size": "Large"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/natural-oak-wood-wall-hooks-entryway-key-holder-clothes-hat-scarf-handbag-hanger-hook-heavy-duty/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "easy-install-over-the-door-storage-rack-multifunctional-metal-hooks-for-bedroom-kitchen-and-bath",
    "categorySlug": "tabletop-vessels",
    "sku": "1005010644925096",
    "name": {
      "en": "Metal Hook"
    },
    "price": {
      "amount": 20,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/easy-install-over-the-door-storage-rack-multifunctional-metal-hooks-for-bedroom-kitchen-and-bath/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/easy-install-over-the-door-storage-rack-multifunctional-metal-hooks-for-bedroom-kitchen-and-bath/detail-1.webp",
      "/images/imported/aliexpress/easy-install-over-the-door-storage-rack-multifunctional-metal-hooks-for-bedroom-kitchen-and-bath/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Storage accent"
      },
      {
        "name": "Material",
        "value": "Metal"
      },
      {
        "name": "Suggested Use",
        "value": "Entryway catchall styling"
      },
      {
        "name": "Size",
        "value": "Small, Large"
      },
      {
        "name": "Shape",
        "value": "Round, Oval, Rectangular"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Round",
          "Oval",
          "Rectangular"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005010644925096-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/easy-install-over-the-door-storage-rack-multifunctional-metal-hooks-for-bedroom-kitchen-and-bath/main.avif",
        "available": true
      },
      {
        "sku": "1005010644925096-small-oval",
        "optionValues": {
          "Size": "Small",
          "Shape": "Oval"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/easy-install-over-the-door-storage-rack-multifunctional-metal-hooks-for-bedroom-kitchen-and-bath/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005010644925096-small-rectangular",
        "optionValues": {
          "Size": "Small",
          "Shape": "Rectangular"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/easy-install-over-the-door-storage-rack-multifunctional-metal-hooks-for-bedroom-kitchen-and-bath/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005010644925096-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/easy-install-over-the-door-storage-rack-multifunctional-metal-hooks-for-bedroom-kitchen-and-bath/main.avif",
        "available": true
      },
      {
        "sku": "1005010644925096-large-oval",
        "optionValues": {
          "Size": "Large",
          "Shape": "Oval"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/easy-install-over-the-door-storage-rack-multifunctional-metal-hooks-for-bedroom-kitchen-and-bath/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005010644925096-large-rectangular",
        "optionValues": {
          "Size": "Large",
          "Shape": "Rectangular"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/easy-install-over-the-door-storage-rack-multifunctional-metal-hooks-for-bedroom-kitchen-and-bath/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "2pc-bookshelf-decoration-dragon-shaped-bookend-fantasy-decoration-home-decoration-ornaments-book",
    "categorySlug": "desk-accents",
    "sku": "1005010692564150",
    "name": {
      "en": "Bookend"
    },
    "price": {
      "amount": 19,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/2pc-bookshelf-decoration-dragon-shaped-bookend-fantasy-decoration-home-decoration-ornaments-book/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/2pc-bookshelf-decoration-dragon-shaped-bookend-fantasy-decoration-home-decoration-ornaments-book/detail-1.avif",
      "/images/imported/aliexpress/2pc-bookshelf-decoration-dragon-shaped-bookend-fantasy-decoration-home-decoration-ornaments-book/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Home decor accent"
      },
      {
        "name": "Pack Size",
        "value": "2 pcs"
      },
      {
        "name": "Suggested Use",
        "value": "Desk styling and organization"
      },
      {
        "name": "Design",
        "value": "Dragon, Classic"
      }
    ],
    "options": [
      {
        "name": "Set Size",
        "values": [
          "Single",
          "Pair"
        ]
      },
      {
        "name": "Design",
        "values": [
          "Dragon",
          "Classic"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005010692564150-single-dragon",
        "optionValues": {
          "Set Size": "Single",
          "Design": "Dragon"
        },
        "price": 19,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2pc-bookshelf-decoration-dragon-shaped-bookend-fantasy-decoration-home-decoration-ornaments-book/main.webp",
        "available": true
      },
      {
        "sku": "1005010692564150-single-classic",
        "optionValues": {
          "Set Size": "Single",
          "Design": "Classic"
        },
        "price": 19,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2pc-bookshelf-decoration-dragon-shaped-bookend-fantasy-decoration-home-decoration-ornaments-book/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005010692564150-pair-dragon",
        "optionValues": {
          "Set Size": "Pair",
          "Design": "Dragon"
        },
        "price": 27,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2pc-bookshelf-decoration-dragon-shaped-bookend-fantasy-decoration-home-decoration-ornaments-book/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005010692564150-pair-classic",
        "optionValues": {
          "Set Size": "Pair",
          "Design": "Classic"
        },
        "price": 27,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2pc-bookshelf-decoration-dragon-shaped-bookend-fantasy-decoration-home-decoration-ornaments-book/main.webp",
        "available": true
      }
    ]
  },
  {
    "slug": "over-the-door-storage-organizer-hanger-clothes-hooks-behind-the-door-wall-hanger-hooks-no-punch-",
    "categorySlug": "tabletop-vessels",
    "sku": "1005010720710135",
    "name": {
      "en": "Hook"
    },
    "price": {
      "amount": 18,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/over-the-door-storage-organizer-hanger-clothes-hooks-behind-the-door-wall-hanger-hooks-no-punch-/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/over-the-door-storage-organizer-hanger-clothes-hooks-behind-the-door-wall-hanger-hooks-no-punch-/detail-1.webp",
      "/images/imported/aliexpress/over-the-door-storage-organizer-hanger-clothes-hooks-behind-the-door-wall-hanger-hooks-no-punch-/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Storage accent"
      },
      {
        "name": "Suggested Use",
        "value": "Entryway catchall styling"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      }
    ],
    "options": [
      {
        "name": "Finish",
        "values": [
          "Natural",
          "Dark"
        ]
      },
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005010720710135-natural-small",
        "optionValues": {
          "Finish": "Natural",
          "Size": "Small"
        },
        "price": 18,
        "currency": "USD",
        "image": "/images/imported/aliexpress/over-the-door-storage-organizer-hanger-clothes-hooks-behind-the-door-wall-hanger-hooks-no-punch-/main.avif",
        "available": true
      },
      {
        "sku": "1005010720710135-natural-medium",
        "optionValues": {
          "Finish": "Natural",
          "Size": "Medium"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/over-the-door-storage-organizer-hanger-clothes-hooks-behind-the-door-wall-hanger-hooks-no-punch-/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005010720710135-natural-large",
        "optionValues": {
          "Finish": "Natural",
          "Size": "Large"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/over-the-door-storage-organizer-hanger-clothes-hooks-behind-the-door-wall-hanger-hooks-no-punch-/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005010720710135-dark-small",
        "optionValues": {
          "Finish": "Dark",
          "Size": "Small"
        },
        "price": 18,
        "currency": "USD",
        "image": "/images/imported/aliexpress/over-the-door-storage-organizer-hanger-clothes-hooks-behind-the-door-wall-hanger-hooks-no-punch-/main.avif",
        "available": true
      },
      {
        "sku": "1005010720710135-dark-medium",
        "optionValues": {
          "Finish": "Dark",
          "Size": "Medium"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/over-the-door-storage-organizer-hanger-clothes-hooks-behind-the-door-wall-hanger-hooks-no-punch-/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005010720710135-dark-large",
        "optionValues": {
          "Finish": "Dark",
          "Size": "Large"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/over-the-door-storage-organizer-hanger-clothes-hooks-behind-the-door-wall-hanger-hooks-no-punch-/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "multi-size-glass-bottle-creativity-dew-collection-glass-vase-micro-landscape-succulent-moss-land-2",
    "categorySlug": "tabletop-vessels",
    "sku": "1005011564848162",
    "name": {
      "en": "Glass Vase"
    },
    "price": {
      "amount": 22,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/multi-size-glass-bottle-creativity-dew-collection-glass-vase-micro-landscape-succulent-moss-land-2/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/multi-size-glass-bottle-creativity-dew-collection-glass-vase-micro-landscape-succulent-moss-land-2/detail-1.webp",
      "/images/imported/aliexpress/multi-size-glass-bottle-creativity-dew-collection-glass-vase-micro-landscape-succulent-moss-land-2/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative vessel"
      },
      {
        "name": "Material",
        "value": "Glass"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or plant styling"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      },
      {
        "name": "Shape",
        "value": "Bud, Bottle, Round"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Bud",
          "Bottle",
          "Round"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005011564848162-small-bud",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bud"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/multi-size-glass-bottle-creativity-dew-collection-glass-vase-micro-landscape-succulent-moss-land-2/main.avif",
        "available": true
      },
      {
        "sku": "1005011564848162-small-bottle",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bottle"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/multi-size-glass-bottle-creativity-dew-collection-glass-vase-micro-landscape-succulent-moss-land-2/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005011564848162-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/multi-size-glass-bottle-creativity-dew-collection-glass-vase-micro-landscape-succulent-moss-land-2/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005011564848162-medium-bud",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bud"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/multi-size-glass-bottle-creativity-dew-collection-glass-vase-micro-landscape-succulent-moss-land-2/main.avif",
        "available": true
      },
      {
        "sku": "1005011564848162-medium-bottle",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bottle"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/multi-size-glass-bottle-creativity-dew-collection-glass-vase-micro-landscape-succulent-moss-land-2/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005011564848162-medium-round",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Round"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/multi-size-glass-bottle-creativity-dew-collection-glass-vase-micro-landscape-succulent-moss-land-2/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005011564848162-large-bud",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bud"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/multi-size-glass-bottle-creativity-dew-collection-glass-vase-micro-landscape-succulent-moss-land-2/main.avif",
        "available": true
      },
      {
        "sku": "1005011564848162-large-bottle",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bottle"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/multi-size-glass-bottle-creativity-dew-collection-glass-vase-micro-landscape-succulent-moss-land-2/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005011564848162-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/multi-size-glass-bottle-creativity-dew-collection-glass-vase-micro-landscape-succulent-moss-land-2/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "creativity-dew-collection-glass-vase-multi-size-glass-bottle-micro-landscape-succulent-moss-land",
    "categorySlug": "tabletop-vessels",
    "sku": "1005011572053113",
    "name": {
      "en": "Glass Vase"
    },
    "price": {
      "amount": 22,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/creativity-dew-collection-glass-vase-multi-size-glass-bottle-micro-landscape-succulent-moss-land/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/creativity-dew-collection-glass-vase-multi-size-glass-bottle-micro-landscape-succulent-moss-land/detail-1.webp",
      "/images/imported/aliexpress/creativity-dew-collection-glass-vase-multi-size-glass-bottle-micro-landscape-succulent-moss-land/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative vessel"
      },
      {
        "name": "Material",
        "value": "Glass"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or plant styling"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      },
      {
        "name": "Shape",
        "value": "Bud, Bottle, Round"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Bud",
          "Bottle",
          "Round"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005011572053113-small-bud",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bud"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/creativity-dew-collection-glass-vase-multi-size-glass-bottle-micro-landscape-succulent-moss-land/main.avif",
        "available": true
      },
      {
        "sku": "1005011572053113-small-bottle",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bottle"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/creativity-dew-collection-glass-vase-multi-size-glass-bottle-micro-landscape-succulent-moss-land/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005011572053113-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/creativity-dew-collection-glass-vase-multi-size-glass-bottle-micro-landscape-succulent-moss-land/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005011572053113-medium-bud",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bud"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/creativity-dew-collection-glass-vase-multi-size-glass-bottle-micro-landscape-succulent-moss-land/main.avif",
        "available": true
      },
      {
        "sku": "1005011572053113-medium-bottle",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bottle"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/creativity-dew-collection-glass-vase-multi-size-glass-bottle-micro-landscape-succulent-moss-land/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005011572053113-medium-round",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Round"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/creativity-dew-collection-glass-vase-multi-size-glass-bottle-micro-landscape-succulent-moss-land/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005011572053113-large-bud",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bud"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/creativity-dew-collection-glass-vase-multi-size-glass-bottle-micro-landscape-succulent-moss-land/main.avif",
        "available": true
      },
      {
        "sku": "1005011572053113-large-bottle",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bottle"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/creativity-dew-collection-glass-vase-multi-size-glass-bottle-micro-landscape-succulent-moss-land/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005011572053113-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/creativity-dew-collection-glass-vase-multi-size-glass-bottle-micro-landscape-succulent-moss-land/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "modern-minimalist-striped-ceramic-vase-unique-vintage-painted-design-for-flower-arrangement-high",
    "categorySlug": "tabletop-vessels",
    "sku": "1005011607162044",
    "name": {
      "en": "Vintage Minimalist Ceramic Vase"
    },
    "price": {
      "amount": 15,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/modern-minimalist-striped-ceramic-vase-unique-vintage-painted-design-for-flower-arrangement-high/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/modern-minimalist-striped-ceramic-vase-unique-vintage-painted-design-for-flower-arrangement-high/detail-1.webp",
      "/images/imported/aliexpress/modern-minimalist-striped-ceramic-vase-unique-vintage-painted-design-for-flower-arrangement-high/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative vessel"
      },
      {
        "name": "Material",
        "value": "Ceramic"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or plant styling"
      },
      {
        "name": "Color",
        "value": "Red Stripe, Green Stripe"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      }
    ],
    "options": [
      {
        "name": "Color",
        "values": [
          "Red Stripe",
          "Green Stripe"
        ]
      },
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005011607162044-red-stripe-small",
        "optionValues": {
          "Color": "Red Stripe",
          "Size": "Small"
        },
        "price": 15,
        "currency": "USD",
        "image": "/images/imported/aliexpress/modern-minimalist-striped-ceramic-vase-unique-vintage-painted-design-for-flower-arrangement-high/main.avif",
        "available": true
      },
      {
        "sku": "1005011607162044-red-stripe-medium",
        "optionValues": {
          "Color": "Red Stripe",
          "Size": "Medium"
        },
        "price": 18,
        "currency": "USD",
        "image": "/images/imported/aliexpress/modern-minimalist-striped-ceramic-vase-unique-vintage-painted-design-for-flower-arrangement-high/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005011607162044-red-stripe-large",
        "optionValues": {
          "Color": "Red Stripe",
          "Size": "Large"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/modern-minimalist-striped-ceramic-vase-unique-vintage-painted-design-for-flower-arrangement-high/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005011607162044-green-stripe-small",
        "optionValues": {
          "Color": "Green Stripe",
          "Size": "Small"
        },
        "price": 15,
        "currency": "USD",
        "image": "/images/imported/aliexpress/modern-minimalist-striped-ceramic-vase-unique-vintage-painted-design-for-flower-arrangement-high/main.avif",
        "available": true
      },
      {
        "sku": "1005011607162044-green-stripe-medium",
        "optionValues": {
          "Color": "Green Stripe",
          "Size": "Medium"
        },
        "price": 18,
        "currency": "USD",
        "image": "/images/imported/aliexpress/modern-minimalist-striped-ceramic-vase-unique-vintage-painted-design-for-flower-arrangement-high/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005011607162044-green-stripe-large",
        "optionValues": {
          "Color": "Green Stripe",
          "Size": "Large"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/modern-minimalist-striped-ceramic-vase-unique-vintage-painted-design-for-flower-arrangement-high/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "creative-superhero-bookends-metallic-design-heavy-duty-book-holder-and-desk-organizer-unique-off",
    "categorySlug": "desk-accents",
    "sku": "1005011671740851",
    "name": {
      "en": "Metal Bookends"
    },
    "price": {
      "amount": 23,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/creative-superhero-bookends-metallic-design-heavy-duty-book-holder-and-desk-organizer-unique-off/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/creative-superhero-bookends-metallic-design-heavy-duty-book-holder-and-desk-organizer-unique-off/detail-1.webp",
      "/images/imported/aliexpress/creative-superhero-bookends-metallic-design-heavy-duty-book-holder-and-desk-organizer-unique-off/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Storage accent"
      },
      {
        "name": "Material",
        "value": "Metal"
      },
      {
        "name": "Suggested Use",
        "value": "Desk styling and organization"
      },
      {
        "name": "Design",
        "value": "Classic, Minimal"
      }
    ],
    "options": [
      {
        "name": "Set Size",
        "values": [
          "Single",
          "Pair"
        ]
      },
      {
        "name": "Design",
        "values": [
          "Classic",
          "Minimal"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005011671740851-single-classic",
        "optionValues": {
          "Set Size": "Single",
          "Design": "Classic"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/creative-superhero-bookends-metallic-design-heavy-duty-book-holder-and-desk-organizer-unique-off/main.avif",
        "available": true
      },
      {
        "sku": "1005011671740851-single-minimal",
        "optionValues": {
          "Set Size": "Single",
          "Design": "Minimal"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/creative-superhero-bookends-metallic-design-heavy-duty-book-holder-and-desk-organizer-unique-off/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005011671740851-pair-classic",
        "optionValues": {
          "Set Size": "Pair",
          "Design": "Classic"
        },
        "price": 31,
        "currency": "USD",
        "image": "/images/imported/aliexpress/creative-superhero-bookends-metallic-design-heavy-duty-book-holder-and-desk-organizer-unique-off/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005011671740851-pair-minimal",
        "optionValues": {
          "Set Size": "Pair",
          "Design": "Minimal"
        },
        "price": 31,
        "currency": "USD",
        "image": "/images/imported/aliexpress/creative-superhero-bookends-metallic-design-heavy-duty-book-holder-and-desk-organizer-unique-off/main.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "ceramic-vase-vase-bone-china-high-end-flower-arrangement-ornament-dining-table-entrance-floral-d",
    "categorySlug": "tabletop-vessels",
    "sku": "1005011689244032",
    "name": {
      "en": "Floral Ceramic Vase"
    },
    "price": {
      "amount": 14,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/ceramic-vase-vase-bone-china-high-end-flower-arrangement-ornament-dining-table-entrance-floral-d/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/ceramic-vase-vase-bone-china-high-end-flower-arrangement-ornament-dining-table-entrance-floral-d/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative vessel"
      },
      {
        "name": "Material",
        "value": "Ceramic"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or plant styling"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      },
      {
        "name": "Shape",
        "value": "Bud, Bottle, Round"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Bud",
          "Bottle",
          "Round"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005011689244032-small-bud",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bud"
        },
        "price": 14,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-vase-vase-bone-china-high-end-flower-arrangement-ornament-dining-table-entrance-floral-d/main.webp",
        "available": true
      },
      {
        "sku": "1005011689244032-small-bottle",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bottle"
        },
        "price": 14,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-vase-vase-bone-china-high-end-flower-arrangement-ornament-dining-table-entrance-floral-d/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005011689244032-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 14,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-vase-vase-bone-china-high-end-flower-arrangement-ornament-dining-table-entrance-floral-d/main.webp",
        "available": true
      },
      {
        "sku": "1005011689244032-medium-bud",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bud"
        },
        "price": 17,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-vase-vase-bone-china-high-end-flower-arrangement-ornament-dining-table-entrance-floral-d/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005011689244032-medium-bottle",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bottle"
        },
        "price": 17,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-vase-vase-bone-china-high-end-flower-arrangement-ornament-dining-table-entrance-floral-d/main.webp",
        "available": true
      },
      {
        "sku": "1005011689244032-medium-round",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Round"
        },
        "price": 17,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-vase-vase-bone-china-high-end-flower-arrangement-ornament-dining-table-entrance-floral-d/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005011689244032-large-bud",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bud"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-vase-vase-bone-china-high-end-flower-arrangement-ornament-dining-table-entrance-floral-d/main.webp",
        "available": true
      },
      {
        "sku": "1005011689244032-large-bottle",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bottle"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-vase-vase-bone-china-high-end-flower-arrangement-ornament-dining-table-entrance-floral-d/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005011689244032-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-vase-vase-bone-china-high-end-flower-arrangement-ornament-dining-table-entrance-floral-d/main.webp",
        "available": true
      }
    ]
  },
  {
    "slug": "portable-ethnic-style-coin-purse-flower-cotton-linen-cute-zero-wallet-lightweight-korean-style-e",
    "categorySlug": "entryway-objects",
    "sku": "1005011808850716",
    "name": {
      "en": "Linen Storage Bag"
    },
    "price": {
      "amount": 43,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/portable-ethnic-style-coin-purse-flower-cotton-linen-cute-zero-wallet-lightweight-korean-style-e/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/portable-ethnic-style-coin-purse-flower-cotton-linen-cute-zero-wallet-lightweight-korean-style-e/detail-1.webp",
      "/images/imported/aliexpress/portable-ethnic-style-coin-purse-flower-cotton-linen-cute-zero-wallet-lightweight-korean-style-e/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Ambient lighting accent"
      },
      {
        "name": "Material",
        "value": "Cotton linen fabric"
      },
      {
        "name": "Suggested Use",
        "value": "Entryway catchall styling"
      },
      {
        "name": "Pattern",
        "value": "Black Floral, White Floral, Green Leaf"
      }
    ],
    "options": [
      {
        "name": "Pattern",
        "values": [
          "Black Floral",
          "White Floral",
          "Green Leaf"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005011808850716-black-floral",
        "optionValues": {
          "Pattern": "Black Floral"
        },
        "price": 43,
        "currency": "USD",
        "image": "/images/imported/aliexpress/portable-ethnic-style-coin-purse-flower-cotton-linen-cute-zero-wallet-lightweight-korean-style-e/main.avif",
        "available": true
      },
      {
        "sku": "1005011808850716-white-floral",
        "optionValues": {
          "Pattern": "White Floral"
        },
        "price": 43,
        "currency": "USD",
        "image": "/images/imported/aliexpress/portable-ethnic-style-coin-purse-flower-cotton-linen-cute-zero-wallet-lightweight-korean-style-e/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005011808850716-green-leaf",
        "optionValues": {
          "Pattern": "Green Leaf"
        },
        "price": 43,
        "currency": "USD",
        "image": "/images/imported/aliexpress/portable-ethnic-style-coin-purse-flower-cotton-linen-cute-zero-wallet-lightweight-korean-style-e/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "luxury-home-wall-mounted-tea-cup-and-saucer-display-rack-cup-plate-hanging-storage-rack-coffee-c",
    "categorySlug": "tabletop-vessels",
    "sku": "1005011828274170",
    "name": {
      "en": "Wall Mounted Metal Rack"
    },
    "price": {
      "amount": 21,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/luxury-home-wall-mounted-tea-cup-and-saucer-display-rack-cup-plate-hanging-storage-rack-coffee-c/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/luxury-home-wall-mounted-tea-cup-and-saucer-display-rack-cup-plate-hanging-storage-rack-coffee-c/detail-1.webp"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative tray"
      },
      {
        "name": "Material",
        "value": "Metal"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or small-room styling"
      },
      {
        "name": "Size",
        "value": "Small, Large"
      },
      {
        "name": "Shape",
        "value": "Round, Oval, Rectangular"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Round",
          "Oval",
          "Rectangular"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005011828274170-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/luxury-home-wall-mounted-tea-cup-and-saucer-display-rack-cup-plate-hanging-storage-rack-coffee-c/main.avif",
        "available": true
      },
      {
        "sku": "1005011828274170-small-oval",
        "optionValues": {
          "Size": "Small",
          "Shape": "Oval"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/luxury-home-wall-mounted-tea-cup-and-saucer-display-rack-cup-plate-hanging-storage-rack-coffee-c/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005011828274170-small-rectangular",
        "optionValues": {
          "Size": "Small",
          "Shape": "Rectangular"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/luxury-home-wall-mounted-tea-cup-and-saucer-display-rack-cup-plate-hanging-storage-rack-coffee-c/main.avif",
        "available": true
      },
      {
        "sku": "1005011828274170-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/luxury-home-wall-mounted-tea-cup-and-saucer-display-rack-cup-plate-hanging-storage-rack-coffee-c/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005011828274170-large-oval",
        "optionValues": {
          "Size": "Large",
          "Shape": "Oval"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/luxury-home-wall-mounted-tea-cup-and-saucer-display-rack-cup-plate-hanging-storage-rack-coffee-c/main.avif",
        "available": true
      },
      {
        "sku": "1005011828274170-large-rectangular",
        "optionValues": {
          "Size": "Large",
          "Shape": "Rectangular"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/luxury-home-wall-mounted-tea-cup-and-saucer-display-rack-cup-plate-hanging-storage-rack-coffee-c/detail-1.webp",
        "available": true
      }
    ]
  },
  {
    "slug": "wooden-coat-hook-wall-hooks-japanese-black-walnut-wood-hook-decorative-rustic-hook-storage-rack-",
    "categorySlug": "entryway-objects",
    "sku": "1005011829948271",
    "name": {
      "en": "Black Rustic Wood Hook"
    },
    "price": {
      "amount": 18,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/wooden-coat-hook-wall-hooks-japanese-black-walnut-wood-hook-decorative-rustic-hook-storage-rack-/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/wooden-coat-hook-wall-hooks-japanese-black-walnut-wood-hook-decorative-rustic-hook-storage-rack-/detail-1.webp",
      "/images/imported/aliexpress/wooden-coat-hook-wall-hooks-japanese-black-walnut-wood-hook-decorative-rustic-hook-storage-rack-/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Storage accent"
      },
      {
        "name": "Material",
        "value": "Wood"
      },
      {
        "name": "Color",
        "value": "Black"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or small-room styling"
      },
      {
        "name": "Pack Size",
        "value": "1 pcs, 2 pcs, 5 pcs"
      }
    ],
    "options": [
      {
        "name": "Pack Size",
        "values": [
          "1 pcs",
          "2 pcs",
          "5 pcs"
        ]
      },
      {
        "name": "Mount Type",
        "values": [
          "Wall Mounted",
          "Door Mounted"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005011829948271-1-pcs-wall-mounted",
        "optionValues": {
          "Pack Size": "1 pcs",
          "Mount Type": "Wall Mounted"
        },
        "price": 18,
        "currency": "USD",
        "image": "/images/imported/aliexpress/wooden-coat-hook-wall-hooks-japanese-black-walnut-wood-hook-decorative-rustic-hook-storage-rack-/main.avif",
        "available": true
      },
      {
        "sku": "1005011829948271-1-pcs-door-mounted",
        "optionValues": {
          "Pack Size": "1 pcs",
          "Mount Type": "Door Mounted"
        },
        "price": 18,
        "currency": "USD",
        "image": "/images/imported/aliexpress/wooden-coat-hook-wall-hooks-japanese-black-walnut-wood-hook-decorative-rustic-hook-storage-rack-/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005011829948271-2-pcs-wall-mounted",
        "optionValues": {
          "Pack Size": "2 pcs",
          "Mount Type": "Wall Mounted"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/wooden-coat-hook-wall-hooks-japanese-black-walnut-wood-hook-decorative-rustic-hook-storage-rack-/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005011829948271-2-pcs-door-mounted",
        "optionValues": {
          "Pack Size": "2 pcs",
          "Mount Type": "Door Mounted"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/wooden-coat-hook-wall-hooks-japanese-black-walnut-wood-hook-decorative-rustic-hook-storage-rack-/main.avif",
        "available": true
      },
      {
        "sku": "1005011829948271-5-pcs-wall-mounted",
        "optionValues": {
          "Pack Size": "5 pcs",
          "Mount Type": "Wall Mounted"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/wooden-coat-hook-wall-hooks-japanese-black-walnut-wood-hook-decorative-rustic-hook-storage-rack-/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005011829948271-5-pcs-door-mounted",
        "optionValues": {
          "Pack Size": "5 pcs",
          "Mount Type": "Door Mounted"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/wooden-coat-hook-wall-hooks-japanese-black-walnut-wood-hook-decorative-rustic-hook-storage-rack-/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "1-3-5pcs-dolphin-tail-wall-coat-racks-clothes-hanging-hooks-home-whale-tail-screw-wall-towel-hol",
    "categorySlug": "entryway-objects",
    "sku": "1005011856682974",
    "name": {
      "en": "Hook"
    },
    "price": {
      "amount": 22,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/1-3-5pcs-dolphin-tail-wall-coat-racks-clothes-hanging-hooks-home-whale-tail-screw-wall-towel-hol/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/1-3-5pcs-dolphin-tail-wall-coat-racks-clothes-hanging-hooks-home-whale-tail-screw-wall-towel-hol/detail-1.avif",
      "/images/imported/aliexpress/1-3-5pcs-dolphin-tail-wall-coat-racks-clothes-hanging-hooks-home-whale-tail-screw-wall-towel-hol/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Storage accent"
      },
      {
        "name": "Pack Size",
        "value": "1 pcs, 3 pcs, 5 pcs"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or small-room styling"
      }
    ],
    "options": [
      {
        "name": "Pack Size",
        "values": [
          "1 pcs",
          "3 pcs",
          "5 pcs"
        ]
      },
      {
        "name": "Finish",
        "values": [
          "Natural",
          "Dark"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005011856682974-1-pcs-natural",
        "optionValues": {
          "Pack Size": "1 pcs",
          "Finish": "Natural"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/1-3-5pcs-dolphin-tail-wall-coat-racks-clothes-hanging-hooks-home-whale-tail-screw-wall-towel-hol/main.webp",
        "available": true
      },
      {
        "sku": "1005011856682974-1-pcs-dark",
        "optionValues": {
          "Pack Size": "1 pcs",
          "Finish": "Dark"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/1-3-5pcs-dolphin-tail-wall-coat-racks-clothes-hanging-hooks-home-whale-tail-screw-wall-towel-hol/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005011856682974-3-pcs-natural",
        "optionValues": {
          "Pack Size": "3 pcs",
          "Finish": "Natural"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/1-3-5pcs-dolphin-tail-wall-coat-racks-clothes-hanging-hooks-home-whale-tail-screw-wall-towel-hol/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005011856682974-3-pcs-dark",
        "optionValues": {
          "Pack Size": "3 pcs",
          "Finish": "Dark"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/1-3-5pcs-dolphin-tail-wall-coat-racks-clothes-hanging-hooks-home-whale-tail-screw-wall-towel-hol/main.webp",
        "available": true
      },
      {
        "sku": "1005011856682974-5-pcs-natural",
        "optionValues": {
          "Pack Size": "5 pcs",
          "Finish": "Natural"
        },
        "price": 30,
        "currency": "USD",
        "image": "/images/imported/aliexpress/1-3-5pcs-dolphin-tail-wall-coat-racks-clothes-hanging-hooks-home-whale-tail-screw-wall-towel-hol/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005011856682974-5-pcs-dark",
        "optionValues": {
          "Pack Size": "5 pcs",
          "Finish": "Dark"
        },
        "price": 30,
        "currency": "USD",
        "image": "/images/imported/aliexpress/1-3-5pcs-dolphin-tail-wall-coat-racks-clothes-hanging-hooks-home-whale-tail-screw-wall-towel-hol/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "diy-wooden-owl-library-casa-figurines-miniatures-bookend-assembled-houses-with-light-for-friends",
    "categorySlug": "desk-accents",
    "sku": "1005011880982166",
    "name": {
      "en": "Wood Bookend"
    },
    "price": {
      "amount": 44,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/diy-wooden-owl-library-casa-figurines-miniatures-bookend-assembled-houses-with-light-for-friends/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/diy-wooden-owl-library-casa-figurines-miniatures-bookend-assembled-houses-with-light-for-friends/detail-1.webp",
      "/images/imported/aliexpress/diy-wooden-owl-library-casa-figurines-miniatures-bookend-assembled-houses-with-light-for-friends/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Ambient lighting accent"
      },
      {
        "name": "Material",
        "value": "Wood"
      },
      {
        "name": "Suggested Use",
        "value": "Desk styling and organization"
      },
      {
        "name": "Design",
        "value": "Owl, Library"
      }
    ],
    "options": [
      {
        "name": "Set Size",
        "values": [
          "Single",
          "Pair"
        ]
      },
      {
        "name": "Design",
        "values": [
          "Owl",
          "Library"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005011880982166-single-owl",
        "optionValues": {
          "Set Size": "Single",
          "Design": "Owl"
        },
        "price": 44,
        "currency": "USD",
        "image": "/images/imported/aliexpress/diy-wooden-owl-library-casa-figurines-miniatures-bookend-assembled-houses-with-light-for-friends/main.avif",
        "available": true
      },
      {
        "sku": "1005011880982166-single-library",
        "optionValues": {
          "Set Size": "Single",
          "Design": "Library"
        },
        "price": 44,
        "currency": "USD",
        "image": "/images/imported/aliexpress/diy-wooden-owl-library-casa-figurines-miniatures-bookend-assembled-houses-with-light-for-friends/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005011880982166-pair-owl",
        "optionValues": {
          "Set Size": "Pair",
          "Design": "Owl"
        },
        "price": 52,
        "currency": "USD",
        "image": "/images/imported/aliexpress/diy-wooden-owl-library-casa-figurines-miniatures-bookend-assembled-houses-with-light-for-friends/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005011880982166-pair-library",
        "optionValues": {
          "Set Size": "Pair",
          "Design": "Library"
        },
        "price": 52,
        "currency": "USD",
        "image": "/images/imported/aliexpress/diy-wooden-owl-library-casa-figurines-miniatures-bookend-assembled-houses-with-light-for-friends/main.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "5pcs-self-adhesive-wooden-hook-home-accessories-bathroom-wall-hook-bedroom-coat-storage-rack-tow",
    "categorySlug": "entryway-objects",
    "sku": "1005011917686604",
    "name": {
      "en": "Wood Hook"
    },
    "price": {
      "amount": 25,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/5pcs-self-adhesive-wooden-hook-home-accessories-bathroom-wall-hook-bedroom-coat-storage-rack-tow/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/5pcs-self-adhesive-wooden-hook-home-accessories-bathroom-wall-hook-bedroom-coat-storage-rack-tow/detail-1.webp"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Storage accent"
      },
      {
        "name": "Material",
        "value": "Wood"
      },
      {
        "name": "Pack Size",
        "value": "5 pcs"
      },
      {
        "name": "Suggested Use",
        "value": "Entryway catchall styling"
      },
      {
        "name": "Size",
        "value": "Small, Large"
      },
      {
        "name": "Shape",
        "value": "Round, Oval, Rectangular"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Round",
          "Oval",
          "Rectangular"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005011917686604-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/5pcs-self-adhesive-wooden-hook-home-accessories-bathroom-wall-hook-bedroom-coat-storage-rack-tow/main.avif",
        "available": true
      },
      {
        "sku": "1005011917686604-small-oval",
        "optionValues": {
          "Size": "Small",
          "Shape": "Oval"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/5pcs-self-adhesive-wooden-hook-home-accessories-bathroom-wall-hook-bedroom-coat-storage-rack-tow/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005011917686604-small-rectangular",
        "optionValues": {
          "Size": "Small",
          "Shape": "Rectangular"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/5pcs-self-adhesive-wooden-hook-home-accessories-bathroom-wall-hook-bedroom-coat-storage-rack-tow/main.avif",
        "available": true
      },
      {
        "sku": "1005011917686604-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/5pcs-self-adhesive-wooden-hook-home-accessories-bathroom-wall-hook-bedroom-coat-storage-rack-tow/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005011917686604-large-oval",
        "optionValues": {
          "Size": "Large",
          "Shape": "Oval"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/5pcs-self-adhesive-wooden-hook-home-accessories-bathroom-wall-hook-bedroom-coat-storage-rack-tow/main.avif",
        "available": true
      },
      {
        "sku": "1005011917686604-large-rectangular",
        "optionValues": {
          "Size": "Large",
          "Shape": "Rectangular"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/5pcs-self-adhesive-wooden-hook-home-accessories-bathroom-wall-hook-bedroom-coat-storage-rack-tow/detail-1.webp",
        "available": true
      }
    ]
  },
  {
    "slug": "new-6-hooks-wooden-key-holder-decorative-open-shelf-key-hanger-rack-wall-decor-key-rack-home-ent",
    "categorySlug": "entryway-objects",
    "sku": "1005011938695413",
    "name": {
      "en": "Wood Hook"
    },
    "price": {
      "amount": 22,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/new-6-hooks-wooden-key-holder-decorative-open-shelf-key-hanger-rack-wall-decor-key-rack-home-ent/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/new-6-hooks-wooden-key-holder-decorative-open-shelf-key-hanger-rack-wall-decor-key-rack-home-ent/detail-1.webp",
      "/images/imported/aliexpress/new-6-hooks-wooden-key-holder-decorative-open-shelf-key-hanger-rack-wall-decor-key-rack-home-ent/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Storage accent"
      },
      {
        "name": "Material",
        "value": "Wood"
      },
      {
        "name": "Suggested Use",
        "value": "Entryway catchall styling"
      },
      {
        "name": "Size",
        "value": "Small, Large"
      },
      {
        "name": "Shape",
        "value": "Round, Oval, Rectangular"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Round",
          "Oval",
          "Rectangular"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005011938695413-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/new-6-hooks-wooden-key-holder-decorative-open-shelf-key-hanger-rack-wall-decor-key-rack-home-ent/main.avif",
        "available": true
      },
      {
        "sku": "1005011938695413-small-oval",
        "optionValues": {
          "Size": "Small",
          "Shape": "Oval"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/new-6-hooks-wooden-key-holder-decorative-open-shelf-key-hanger-rack-wall-decor-key-rack-home-ent/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005011938695413-small-rectangular",
        "optionValues": {
          "Size": "Small",
          "Shape": "Rectangular"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/new-6-hooks-wooden-key-holder-decorative-open-shelf-key-hanger-rack-wall-decor-key-rack-home-ent/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005011938695413-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/new-6-hooks-wooden-key-holder-decorative-open-shelf-key-hanger-rack-wall-decor-key-rack-home-ent/main.avif",
        "available": true
      },
      {
        "sku": "1005011938695413-large-oval",
        "optionValues": {
          "Size": "Large",
          "Shape": "Oval"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/new-6-hooks-wooden-key-holder-decorative-open-shelf-key-hanger-rack-wall-decor-key-rack-home-ent/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005011938695413-large-rectangular",
        "optionValues": {
          "Size": "Large",
          "Shape": "Rectangular"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/new-6-hooks-wooden-key-holder-decorative-open-shelf-key-hanger-rack-wall-decor-key-rack-home-ent/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "gustav-klimt-ceramic-vase-luxury-klimt-kiss-flower-vase-for-wedding-birthday-gifts-office-home-d",
    "categorySlug": "tabletop-vessels",
    "sku": "1005011940766550",
    "name": {
      "en": "Ceramic Vase"
    },
    "price": {
      "amount": 21,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/gustav-klimt-ceramic-vase-luxury-klimt-kiss-flower-vase-for-wedding-birthday-gifts-office-home-d/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/gustav-klimt-ceramic-vase-luxury-klimt-kiss-flower-vase-for-wedding-birthday-gifts-office-home-d/detail-1.webp",
      "/images/imported/aliexpress/gustav-klimt-ceramic-vase-luxury-klimt-kiss-flower-vase-for-wedding-birthday-gifts-office-home-d/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative vessel"
      },
      {
        "name": "Material",
        "value": "Ceramic"
      },
      {
        "name": "Suggested Use",
        "value": "Desk styling and organization"
      },
      {
        "name": "Design",
        "value": "Klimt Kiss, Floral Gold"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      }
    ],
    "options": [
      {
        "name": "Design",
        "values": [
          "Klimt Kiss",
          "Floral Gold"
        ]
      },
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005011940766550-klimt-kiss-small",
        "optionValues": {
          "Design": "Klimt Kiss",
          "Size": "Small"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/gustav-klimt-ceramic-vase-luxury-klimt-kiss-flower-vase-for-wedding-birthday-gifts-office-home-d/main.avif",
        "available": true
      },
      {
        "sku": "1005011940766550-klimt-kiss-medium",
        "optionValues": {
          "Design": "Klimt Kiss",
          "Size": "Medium"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/gustav-klimt-ceramic-vase-luxury-klimt-kiss-flower-vase-for-wedding-birthday-gifts-office-home-d/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005011940766550-klimt-kiss-large",
        "optionValues": {
          "Design": "Klimt Kiss",
          "Size": "Large"
        },
        "price": 27,
        "currency": "USD",
        "image": "/images/imported/aliexpress/gustav-klimt-ceramic-vase-luxury-klimt-kiss-flower-vase-for-wedding-birthday-gifts-office-home-d/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005011940766550-floral-gold-small",
        "optionValues": {
          "Design": "Floral Gold",
          "Size": "Small"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/gustav-klimt-ceramic-vase-luxury-klimt-kiss-flower-vase-for-wedding-birthday-gifts-office-home-d/main.avif",
        "available": true
      },
      {
        "sku": "1005011940766550-floral-gold-medium",
        "optionValues": {
          "Design": "Floral Gold",
          "Size": "Medium"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/gustav-klimt-ceramic-vase-luxury-klimt-kiss-flower-vase-for-wedding-birthday-gifts-office-home-d/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005011940766550-floral-gold-large",
        "optionValues": {
          "Design": "Floral Gold",
          "Size": "Large"
        },
        "price": 27,
        "currency": "USD",
        "image": "/images/imported/aliexpress/gustav-klimt-ceramic-vase-luxury-klimt-kiss-flower-vase-for-wedding-birthday-gifts-office-home-d/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "vintage-wedding-mailbox-standing-mailbox-metal-storage-case-suitable-for-outdoor-use-size41x21x2",
    "categorySlug": "tabletop-vessels",
    "sku": "1005012030881843",
    "name": {
      "en": "Vintage Metal Storage Box"
    },
    "price": {
      "amount": 25,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/vintage-wedding-mailbox-standing-mailbox-metal-storage-case-suitable-for-outdoor-use-size41x21x2/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/vintage-wedding-mailbox-standing-mailbox-metal-storage-case-suitable-for-outdoor-use-size41x21x2/detail-1.avif",
      "/images/imported/aliexpress/vintage-wedding-mailbox-standing-mailbox-metal-storage-case-suitable-for-outdoor-use-size41x21x2/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Cosmetic storage jar"
      },
      {
        "name": "Material",
        "value": "Metal"
      },
      {
        "name": "Suggested Use",
        "value": "Entryway catchall styling"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      }
    ],
    "options": [
      {
        "name": "Finish",
        "values": [
          "Brass",
          "Matte Black"
        ]
      },
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005012030881843-brass-small",
        "optionValues": {
          "Finish": "Brass",
          "Size": "Small"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/vintage-wedding-mailbox-standing-mailbox-metal-storage-case-suitable-for-outdoor-use-size41x21x2/main.webp",
        "available": true
      },
      {
        "sku": "1005012030881843-brass-medium",
        "optionValues": {
          "Finish": "Brass",
          "Size": "Medium"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/vintage-wedding-mailbox-standing-mailbox-metal-storage-case-suitable-for-outdoor-use-size41x21x2/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005012030881843-brass-large",
        "optionValues": {
          "Finish": "Brass",
          "Size": "Large"
        },
        "price": 31,
        "currency": "USD",
        "image": "/images/imported/aliexpress/vintage-wedding-mailbox-standing-mailbox-metal-storage-case-suitable-for-outdoor-use-size41x21x2/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012030881843-matte-black-small",
        "optionValues": {
          "Finish": "Matte Black",
          "Size": "Small"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/vintage-wedding-mailbox-standing-mailbox-metal-storage-case-suitable-for-outdoor-use-size41x21x2/main.webp",
        "available": true
      },
      {
        "sku": "1005012030881843-matte-black-medium",
        "optionValues": {
          "Finish": "Matte Black",
          "Size": "Medium"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/vintage-wedding-mailbox-standing-mailbox-metal-storage-case-suitable-for-outdoor-use-size41x21x2/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005012030881843-matte-black-large",
        "optionValues": {
          "Finish": "Matte Black",
          "Size": "Large"
        },
        "price": 31,
        "currency": "USD",
        "image": "/images/imported/aliexpress/vintage-wedding-mailbox-standing-mailbox-metal-storage-case-suitable-for-outdoor-use-size41x21x2/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "portable-cotton-linen-drawstring-pocket-dustproof-straw-storage-bag-drawstring-pouch-home",
    "categorySlug": "entryway-objects",
    "sku": "1005012060688305",
    "name": {
      "en": "Linen Storage Bag"
    },
    "price": {
      "amount": 31,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/portable-cotton-linen-drawstring-pocket-dustproof-straw-storage-bag-drawstring-pouch-home/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/portable-cotton-linen-drawstring-pocket-dustproof-straw-storage-bag-drawstring-pouch-home/detail-1.avif",
      "/images/imported/aliexpress/portable-cotton-linen-drawstring-pocket-dustproof-straw-storage-bag-drawstring-pouch-home/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Storage accent"
      },
      {
        "name": "Material",
        "value": "Cotton linen fabric"
      },
      {
        "name": "Suggested Use",
        "value": "Entryway catchall styling"
      },
      {
        "name": "Pattern",
        "value": "Natural, Cream, Pink"
      },
      {
        "name": "Color",
        "value": "Natural, Blue, Gray"
      }
    ],
    "options": [
      {
        "name": "Pattern",
        "values": [
          "Natural",
          "Cream",
          "Pink"
        ]
      },
      {
        "name": "Color",
        "values": [
          "Natural",
          "Blue",
          "Gray"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005012060688305-natural-natural",
        "optionValues": {
          "Pattern": "Natural",
          "Color": "Natural"
        },
        "price": 31,
        "currency": "USD",
        "image": "/images/imported/aliexpress/portable-cotton-linen-drawstring-pocket-dustproof-straw-storage-bag-drawstring-pouch-home/main.webp",
        "available": true
      },
      {
        "sku": "1005012060688305-natural-blue",
        "optionValues": {
          "Pattern": "Natural",
          "Color": "Blue"
        },
        "price": 31,
        "currency": "USD",
        "image": "/images/imported/aliexpress/portable-cotton-linen-drawstring-pocket-dustproof-straw-storage-bag-drawstring-pouch-home/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005012060688305-natural-gray",
        "optionValues": {
          "Pattern": "Natural",
          "Color": "Gray"
        },
        "price": 31,
        "currency": "USD",
        "image": "/images/imported/aliexpress/portable-cotton-linen-drawstring-pocket-dustproof-straw-storage-bag-drawstring-pouch-home/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012060688305-cream-natural",
        "optionValues": {
          "Pattern": "Cream",
          "Color": "Natural"
        },
        "price": 31,
        "currency": "USD",
        "image": "/images/imported/aliexpress/portable-cotton-linen-drawstring-pocket-dustproof-straw-storage-bag-drawstring-pouch-home/main.webp",
        "available": true
      },
      {
        "sku": "1005012060688305-cream-blue",
        "optionValues": {
          "Pattern": "Cream",
          "Color": "Blue"
        },
        "price": 31,
        "currency": "USD",
        "image": "/images/imported/aliexpress/portable-cotton-linen-drawstring-pocket-dustproof-straw-storage-bag-drawstring-pouch-home/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005012060688305-cream-gray",
        "optionValues": {
          "Pattern": "Cream",
          "Color": "Gray"
        },
        "price": 31,
        "currency": "USD",
        "image": "/images/imported/aliexpress/portable-cotton-linen-drawstring-pocket-dustproof-straw-storage-bag-drawstring-pouch-home/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012060688305-pink-natural",
        "optionValues": {
          "Pattern": "Pink",
          "Color": "Natural"
        },
        "price": 31,
        "currency": "USD",
        "image": "/images/imported/aliexpress/portable-cotton-linen-drawstring-pocket-dustproof-straw-storage-bag-drawstring-pouch-home/main.webp",
        "available": true
      },
      {
        "sku": "1005012060688305-pink-blue",
        "optionValues": {
          "Pattern": "Pink",
          "Color": "Blue"
        },
        "price": 31,
        "currency": "USD",
        "image": "/images/imported/aliexpress/portable-cotton-linen-drawstring-pocket-dustproof-straw-storage-bag-drawstring-pouch-home/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005012060688305-pink-gray",
        "optionValues": {
          "Pattern": "Pink",
          "Color": "Gray"
        },
        "price": 31,
        "currency": "USD",
        "image": "/images/imported/aliexpress/portable-cotton-linen-drawstring-pocket-dustproof-straw-storage-bag-drawstring-pouch-home/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "percha-door-to-clothing-over-the-door-5-hooks-door-hanger-hook-hook-clothes-hat-towel-hanger-kit",
    "categorySlug": "tabletop-vessels",
    "sku": "1005012160528953",
    "name": {
      "en": "Hook"
    },
    "price": {
      "amount": 25,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/percha-door-to-clothing-over-the-door-5-hooks-door-hanger-hook-hook-clothes-hat-towel-hanger-kit/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/percha-door-to-clothing-over-the-door-5-hooks-door-hanger-hook-hook-clothes-hat-towel-hanger-kit/detail-1.avif",
      "/images/imported/aliexpress/percha-door-to-clothing-over-the-door-5-hooks-door-hanger-hook-hook-clothes-hat-towel-hanger-kit/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Storage accent"
      },
      {
        "name": "Suggested Use",
        "value": "Entryway catchall styling"
      },
      {
        "name": "Color",
        "value": "White, Black"
      }
    ],
    "options": [
      {
        "name": "Color",
        "values": [
          "White",
          "Black"
        ]
      },
      {
        "name": "Finish",
        "values": [
          "Natural",
          "Dark"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005012160528953-white-natural",
        "optionValues": {
          "Color": "White",
          "Finish": "Natural"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/percha-door-to-clothing-over-the-door-5-hooks-door-hanger-hook-hook-clothes-hat-towel-hanger-kit/main.webp",
        "available": true
      },
      {
        "sku": "1005012160528953-white-dark",
        "optionValues": {
          "Color": "White",
          "Finish": "Dark"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/percha-door-to-clothing-over-the-door-5-hooks-door-hanger-hook-hook-clothes-hat-towel-hanger-kit/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005012160528953-black-natural",
        "optionValues": {
          "Color": "Black",
          "Finish": "Natural"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/percha-door-to-clothing-over-the-door-5-hooks-door-hanger-hook-hook-clothes-hat-towel-hanger-kit/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012160528953-black-dark",
        "optionValues": {
          "Color": "Black",
          "Finish": "Dark"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/percha-door-to-clothing-over-the-door-5-hooks-door-hanger-hook-hook-clothes-hat-towel-hanger-kit/main.webp",
        "available": true
      }
    ]
  },
  {
    "slug": "1pc-glass-terrarium-for-mountain-views-moss-planter-hydroponic-plant-container-multifunctional-c",
    "categorySlug": "tabletop-vessels",
    "sku": "1005012170346977",
    "name": {
      "en": "Glass Vase"
    },
    "price": {
      "amount": 16,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/1pc-glass-terrarium-for-mountain-views-moss-planter-hydroponic-plant-container-multifunctional-c/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/1pc-glass-terrarium-for-mountain-views-moss-planter-hydroponic-plant-container-multifunctional-c/detail-1.webp",
      "/images/imported/aliexpress/1pc-glass-terrarium-for-mountain-views-moss-planter-hydroponic-plant-container-multifunctional-c/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative vessel"
      },
      {
        "name": "Material",
        "value": "Glass"
      },
      {
        "name": "Pack Size",
        "value": "1 pcs"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or plant styling"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      },
      {
        "name": "Shape",
        "value": "Bud, Bottle, Round"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Bud",
          "Bottle",
          "Round"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005012170346977-small-bud",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bud"
        },
        "price": 16,
        "currency": "USD",
        "image": "/images/imported/aliexpress/1pc-glass-terrarium-for-mountain-views-moss-planter-hydroponic-plant-container-multifunctional-c/main.avif",
        "available": true
      },
      {
        "sku": "1005012170346977-small-bottle",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bottle"
        },
        "price": 16,
        "currency": "USD",
        "image": "/images/imported/aliexpress/1pc-glass-terrarium-for-mountain-views-moss-planter-hydroponic-plant-container-multifunctional-c/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005012170346977-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 16,
        "currency": "USD",
        "image": "/images/imported/aliexpress/1pc-glass-terrarium-for-mountain-views-moss-planter-hydroponic-plant-container-multifunctional-c/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012170346977-medium-bud",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bud"
        },
        "price": 19,
        "currency": "USD",
        "image": "/images/imported/aliexpress/1pc-glass-terrarium-for-mountain-views-moss-planter-hydroponic-plant-container-multifunctional-c/main.avif",
        "available": true
      },
      {
        "sku": "1005012170346977-medium-bottle",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bottle"
        },
        "price": 19,
        "currency": "USD",
        "image": "/images/imported/aliexpress/1pc-glass-terrarium-for-mountain-views-moss-planter-hydroponic-plant-container-multifunctional-c/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005012170346977-medium-round",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Round"
        },
        "price": 19,
        "currency": "USD",
        "image": "/images/imported/aliexpress/1pc-glass-terrarium-for-mountain-views-moss-planter-hydroponic-plant-container-multifunctional-c/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012170346977-large-bud",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bud"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/1pc-glass-terrarium-for-mountain-views-moss-planter-hydroponic-plant-container-multifunctional-c/main.avif",
        "available": true
      },
      {
        "sku": "1005012170346977-large-bottle",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bottle"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/1pc-glass-terrarium-for-mountain-views-moss-planter-hydroponic-plant-container-multifunctional-c/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005012170346977-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/1pc-glass-terrarium-for-mountain-views-moss-planter-hydroponic-plant-container-multifunctional-c/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "1pc-pink-bow-shaped-storage-tray-3d-printed-bow-shaped-jewelry-storage-tray-home-decoration-girl",
    "categorySlug": "tabletop-vessels",
    "sku": "1005012190306523",
    "name": {
      "en": "Tray"
    },
    "price": {
      "amount": 25,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/1pc-pink-bow-shaped-storage-tray-3d-printed-bow-shaped-jewelry-storage-tray-home-decoration-girl/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/1pc-pink-bow-shaped-storage-tray-3d-printed-bow-shaped-jewelry-storage-tray-home-decoration-girl/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative tray"
      },
      {
        "name": "Pack Size",
        "value": "1 pcs"
      },
      {
        "name": "Color",
        "value": "Pink, White"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or small-room styling"
      },
      {
        "name": "Size",
        "value": "Small, Large"
      }
    ],
    "options": [
      {
        "name": "Color",
        "values": [
          "Pink",
          "White"
        ]
      },
      {
        "name": "Size",
        "values": [
          "Small",
          "Large"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005012190306523-pink-small",
        "optionValues": {
          "Color": "Pink",
          "Size": "Small"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/1pc-pink-bow-shaped-storage-tray-3d-printed-bow-shaped-jewelry-storage-tray-home-decoration-girl/main.webp",
        "available": true
      },
      {
        "sku": "1005012190306523-pink-large",
        "optionValues": {
          "Color": "Pink",
          "Size": "Large"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/1pc-pink-bow-shaped-storage-tray-3d-printed-bow-shaped-jewelry-storage-tray-home-decoration-girl/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012190306523-white-small",
        "optionValues": {
          "Color": "White",
          "Size": "Small"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/1pc-pink-bow-shaped-storage-tray-3d-printed-bow-shaped-jewelry-storage-tray-home-decoration-girl/main.webp",
        "available": true
      },
      {
        "sku": "1005012190306523-white-large",
        "optionValues": {
          "Color": "White",
          "Size": "Large"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/1pc-pink-bow-shaped-storage-tray-3d-printed-bow-shaped-jewelry-storage-tray-home-decoration-girl/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "2pcs-wooden-hydroponic-plant-vases-with-reative-glass-tube-containers-decorative-vase-for-office",
    "categorySlug": "tabletop-vessels",
    "sku": "1005012226523566",
    "name": {
      "en": "Wooden Hydroponic Vase Set"
    },
    "price": {
      "amount": 16,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/2pcs-wooden-hydroponic-plant-vases-with-reative-glass-tube-containers-decorative-vase-for-office/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/2pcs-wooden-hydroponic-plant-vases-with-reative-glass-tube-containers-decorative-vase-for-office/detail-1.webp"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative vessel"
      },
      {
        "name": "Material",
        "value": "Glass"
      },
      {
        "name": "Pack Size",
        "value": "2 pcs"
      },
      {
        "name": "Suggested Use",
        "value": "Desk styling and organization"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      },
      {
        "name": "Shape",
        "value": "Bud, Bottle, Round"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Bud",
          "Bottle",
          "Round"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005012226523566-small-bud",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bud"
        },
        "price": 16,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2pcs-wooden-hydroponic-plant-vases-with-reative-glass-tube-containers-decorative-vase-for-office/main.avif",
        "available": true
      },
      {
        "sku": "1005012226523566-small-bottle",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bottle"
        },
        "price": 16,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2pcs-wooden-hydroponic-plant-vases-with-reative-glass-tube-containers-decorative-vase-for-office/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005012226523566-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 16,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2pcs-wooden-hydroponic-plant-vases-with-reative-glass-tube-containers-decorative-vase-for-office/main.avif",
        "available": true
      },
      {
        "sku": "1005012226523566-medium-bud",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bud"
        },
        "price": 19,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2pcs-wooden-hydroponic-plant-vases-with-reative-glass-tube-containers-decorative-vase-for-office/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005012226523566-medium-bottle",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bottle"
        },
        "price": 19,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2pcs-wooden-hydroponic-plant-vases-with-reative-glass-tube-containers-decorative-vase-for-office/main.avif",
        "available": true
      },
      {
        "sku": "1005012226523566-medium-round",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Round"
        },
        "price": 19,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2pcs-wooden-hydroponic-plant-vases-with-reative-glass-tube-containers-decorative-vase-for-office/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005012226523566-large-bud",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bud"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2pcs-wooden-hydroponic-plant-vases-with-reative-glass-tube-containers-decorative-vase-for-office/main.avif",
        "available": true
      },
      {
        "sku": "1005012226523566-large-bottle",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bottle"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2pcs-wooden-hydroponic-plant-vases-with-reative-glass-tube-containers-decorative-vase-for-office/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005012226523566-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2pcs-wooden-hydroponic-plant-vases-with-reative-glass-tube-containers-decorative-vase-for-office/main.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "glass-micro-landscape-bottle-diy-ecological-terrarium-jar-for-moss-succulents-desktop-decor-livi",
    "categorySlug": "tabletop-vessels",
    "sku": "1005012293410947",
    "name": {
      "en": "Glass Organizer"
    },
    "price": {
      "amount": 16,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/glass-micro-landscape-bottle-diy-ecological-terrarium-jar-for-moss-succulents-desktop-decor-livi/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/glass-micro-landscape-bottle-diy-ecological-terrarium-jar-for-moss-succulents-desktop-decor-livi/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Cosmetic storage jar"
      },
      {
        "name": "Material",
        "value": "Glass"
      },
      {
        "name": "Suggested Use",
        "value": "Desk styling and organization"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      },
      {
        "name": "Shape",
        "value": "Bud, Bottle, Round"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Bud",
          "Bottle",
          "Round"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005012293410947-small-bud",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bud"
        },
        "price": 16,
        "currency": "USD",
        "image": "/images/imported/aliexpress/glass-micro-landscape-bottle-diy-ecological-terrarium-jar-for-moss-succulents-desktop-decor-livi/main.webp",
        "available": true
      },
      {
        "sku": "1005012293410947-small-bottle",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bottle"
        },
        "price": 16,
        "currency": "USD",
        "image": "/images/imported/aliexpress/glass-micro-landscape-bottle-diy-ecological-terrarium-jar-for-moss-succulents-desktop-decor-livi/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012293410947-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 16,
        "currency": "USD",
        "image": "/images/imported/aliexpress/glass-micro-landscape-bottle-diy-ecological-terrarium-jar-for-moss-succulents-desktop-decor-livi/main.webp",
        "available": true
      },
      {
        "sku": "1005012293410947-medium-bud",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bud"
        },
        "price": 19,
        "currency": "USD",
        "image": "/images/imported/aliexpress/glass-micro-landscape-bottle-diy-ecological-terrarium-jar-for-moss-succulents-desktop-decor-livi/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012293410947-medium-bottle",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bottle"
        },
        "price": 19,
        "currency": "USD",
        "image": "/images/imported/aliexpress/glass-micro-landscape-bottle-diy-ecological-terrarium-jar-for-moss-succulents-desktop-decor-livi/main.webp",
        "available": true
      },
      {
        "sku": "1005012293410947-medium-round",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Round"
        },
        "price": 19,
        "currency": "USD",
        "image": "/images/imported/aliexpress/glass-micro-landscape-bottle-diy-ecological-terrarium-jar-for-moss-succulents-desktop-decor-livi/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012293410947-large-bud",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bud"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/glass-micro-landscape-bottle-diy-ecological-terrarium-jar-for-moss-succulents-desktop-decor-livi/main.webp",
        "available": true
      },
      {
        "sku": "1005012293410947-large-bottle",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bottle"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/glass-micro-landscape-bottle-diy-ecological-terrarium-jar-for-moss-succulents-desktop-decor-livi/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012293410947-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/glass-micro-landscape-bottle-diy-ecological-terrarium-jar-for-moss-succulents-desktop-decor-livi/main.webp",
        "available": true
      }
    ]
  },
  {
    "slug": "american-light-luxury-ceramic-vase-flower-arrangement-high-end-home-living-room-european-retro-d",
    "categorySlug": "tabletop-vessels",
    "sku": "1005012306635047",
    "name": {
      "en": "Ceramic Vase"
    },
    "price": {
      "amount": 45,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/american-light-luxury-ceramic-vase-flower-arrangement-high-end-home-living-room-european-retro-d/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/american-light-luxury-ceramic-vase-flower-arrangement-high-end-home-living-room-european-retro-d/detail-1.webp",
      "/images/imported/aliexpress/american-light-luxury-ceramic-vase-flower-arrangement-high-end-home-living-room-european-retro-d/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative vessel"
      },
      {
        "name": "Material",
        "value": "Ceramic"
      },
      {
        "name": "Suggested Use",
        "value": "Desk styling and organization"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      },
      {
        "name": "Shape",
        "value": "Bud, Bottle, Round"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Bud",
          "Bottle",
          "Round"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005012306635047-small-bud",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bud"
        },
        "price": 45,
        "currency": "USD",
        "image": "/images/imported/aliexpress/american-light-luxury-ceramic-vase-flower-arrangement-high-end-home-living-room-european-retro-d/main.avif",
        "available": true
      },
      {
        "sku": "1005012306635047-small-bottle",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bottle"
        },
        "price": 45,
        "currency": "USD",
        "image": "/images/imported/aliexpress/american-light-luxury-ceramic-vase-flower-arrangement-high-end-home-living-room-european-retro-d/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005012306635047-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 45,
        "currency": "USD",
        "image": "/images/imported/aliexpress/american-light-luxury-ceramic-vase-flower-arrangement-high-end-home-living-room-european-retro-d/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012306635047-medium-bud",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bud"
        },
        "price": 48,
        "currency": "USD",
        "image": "/images/imported/aliexpress/american-light-luxury-ceramic-vase-flower-arrangement-high-end-home-living-room-european-retro-d/main.avif",
        "available": true
      },
      {
        "sku": "1005012306635047-medium-bottle",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bottle"
        },
        "price": 48,
        "currency": "USD",
        "image": "/images/imported/aliexpress/american-light-luxury-ceramic-vase-flower-arrangement-high-end-home-living-room-european-retro-d/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005012306635047-medium-round",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Round"
        },
        "price": 48,
        "currency": "USD",
        "image": "/images/imported/aliexpress/american-light-luxury-ceramic-vase-flower-arrangement-high-end-home-living-room-european-retro-d/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012306635047-large-bud",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bud"
        },
        "price": 51,
        "currency": "USD",
        "image": "/images/imported/aliexpress/american-light-luxury-ceramic-vase-flower-arrangement-high-end-home-living-room-european-retro-d/main.avif",
        "available": true
      },
      {
        "sku": "1005012306635047-large-bottle",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bottle"
        },
        "price": 51,
        "currency": "USD",
        "image": "/images/imported/aliexpress/american-light-luxury-ceramic-vase-flower-arrangement-high-end-home-living-room-european-retro-d/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005012306635047-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 51,
        "currency": "USD",
        "image": "/images/imported/aliexpress/american-light-luxury-ceramic-vase-flower-arrangement-high-end-home-living-room-european-retro-d/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "glass-terrarium-bottle-succulent-moss-bottle-hydroponic-plant-vase-micro-landscape-container-wit",
    "categorySlug": "tabletop-vessels",
    "sku": "1005012307182175",
    "name": {
      "en": "Glass Vase"
    },
    "price": {
      "amount": 20,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/glass-terrarium-bottle-succulent-moss-bottle-hydroponic-plant-vase-micro-landscape-container-wit/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/glass-terrarium-bottle-succulent-moss-bottle-hydroponic-plant-vase-micro-landscape-container-wit/detail-1.avif",
      "/images/imported/aliexpress/glass-terrarium-bottle-succulent-moss-bottle-hydroponic-plant-vase-micro-landscape-container-wit/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative vessel"
      },
      {
        "name": "Material",
        "value": "Glass"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or plant styling"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      },
      {
        "name": "Shape",
        "value": "Bud, Bottle, Round"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Bud",
          "Bottle",
          "Round"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005012307182175-small-bud",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bud"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/glass-terrarium-bottle-succulent-moss-bottle-hydroponic-plant-vase-micro-landscape-container-wit/main.webp",
        "available": true
      },
      {
        "sku": "1005012307182175-small-bottle",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bottle"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/glass-terrarium-bottle-succulent-moss-bottle-hydroponic-plant-vase-micro-landscape-container-wit/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005012307182175-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/glass-terrarium-bottle-succulent-moss-bottle-hydroponic-plant-vase-micro-landscape-container-wit/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012307182175-medium-bud",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bud"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/glass-terrarium-bottle-succulent-moss-bottle-hydroponic-plant-vase-micro-landscape-container-wit/main.webp",
        "available": true
      },
      {
        "sku": "1005012307182175-medium-bottle",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bottle"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/glass-terrarium-bottle-succulent-moss-bottle-hydroponic-plant-vase-micro-landscape-container-wit/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005012307182175-medium-round",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Round"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/glass-terrarium-bottle-succulent-moss-bottle-hydroponic-plant-vase-micro-landscape-container-wit/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012307182175-large-bud",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bud"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/glass-terrarium-bottle-succulent-moss-bottle-hydroponic-plant-vase-micro-landscape-container-wit/main.webp",
        "available": true
      },
      {
        "sku": "1005012307182175-large-bottle",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bottle"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/glass-terrarium-bottle-succulent-moss-bottle-hydroponic-plant-vase-micro-landscape-container-wit/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005012307182175-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/glass-terrarium-bottle-succulent-moss-bottle-hydroponic-plant-vase-micro-landscape-container-wit/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "retro-brass-container-vase-multifunctional-hanging-storage-box-bedroom-living-room-kitchen-bathr",
    "categorySlug": "tabletop-vessels",
    "sku": "1005012323524009",
    "name": {
      "en": "Metal Vase"
    },
    "price": {
      "amount": 22,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/retro-brass-container-vase-multifunctional-hanging-storage-box-bedroom-living-room-kitchen-bathr/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/retro-brass-container-vase-multifunctional-hanging-storage-box-bedroom-living-room-kitchen-bathr/detail-1.avif",
      "/images/imported/aliexpress/retro-brass-container-vase-multifunctional-hanging-storage-box-bedroom-living-room-kitchen-bathr/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative vessel"
      },
      {
        "name": "Material",
        "value": "Metal"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or plant styling"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      },
      {
        "name": "Shape",
        "value": "Bud, Bottle, Round"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Bud",
          "Bottle",
          "Round"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005012323524009-small-bud",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bud"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/retro-brass-container-vase-multifunctional-hanging-storage-box-bedroom-living-room-kitchen-bathr/main.webp",
        "available": true
      },
      {
        "sku": "1005012323524009-small-bottle",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bottle"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/retro-brass-container-vase-multifunctional-hanging-storage-box-bedroom-living-room-kitchen-bathr/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005012323524009-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/retro-brass-container-vase-multifunctional-hanging-storage-box-bedroom-living-room-kitchen-bathr/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012323524009-medium-bud",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bud"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/retro-brass-container-vase-multifunctional-hanging-storage-box-bedroom-living-room-kitchen-bathr/main.webp",
        "available": true
      },
      {
        "sku": "1005012323524009-medium-bottle",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bottle"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/retro-brass-container-vase-multifunctional-hanging-storage-box-bedroom-living-room-kitchen-bathr/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005012323524009-medium-round",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Round"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/retro-brass-container-vase-multifunctional-hanging-storage-box-bedroom-living-room-kitchen-bathr/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012323524009-large-bud",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bud"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/retro-brass-container-vase-multifunctional-hanging-storage-box-bedroom-living-room-kitchen-bathr/main.webp",
        "available": true
      },
      {
        "sku": "1005012323524009-large-bottle",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bottle"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/retro-brass-container-vase-multifunctional-hanging-storage-box-bedroom-living-room-kitchen-bathr/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005012323524009-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/retro-brass-container-vase-multifunctional-hanging-storage-box-bedroom-living-room-kitchen-bathr/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "handmade-style-modern-ceramic-vase-decorative-ice-cream-porcelain-flower-vases-home-decor-china-",
    "categorySlug": "tabletop-vessels",
    "sku": "1005012325310624",
    "name": {
      "en": "Ceramic Vase"
    },
    "price": {
      "amount": 17,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/handmade-style-modern-ceramic-vase-decorative-ice-cream-porcelain-flower-vases-home-decor-china-/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/handmade-style-modern-ceramic-vase-decorative-ice-cream-porcelain-flower-vases-home-decor-china-/detail-1.webp",
      "/images/imported/aliexpress/handmade-style-modern-ceramic-vase-decorative-ice-cream-porcelain-flower-vases-home-decor-china-/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Cosmetic storage jar"
      },
      {
        "name": "Material",
        "value": "Ceramic"
      },
      {
        "name": "Suggested Use",
        "value": "Cosmetic samples, travel jars, and vanity storage"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      },
      {
        "name": "Shape",
        "value": "Bud, Bottle, Round"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Bud",
          "Bottle",
          "Round"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005012325310624-small-bud",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bud"
        },
        "price": 17,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handmade-style-modern-ceramic-vase-decorative-ice-cream-porcelain-flower-vases-home-decor-china-/main.avif",
        "available": true
      },
      {
        "sku": "1005012325310624-small-bottle",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bottle"
        },
        "price": 17,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handmade-style-modern-ceramic-vase-decorative-ice-cream-porcelain-flower-vases-home-decor-china-/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005012325310624-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 17,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handmade-style-modern-ceramic-vase-decorative-ice-cream-porcelain-flower-vases-home-decor-china-/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012325310624-medium-bud",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bud"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handmade-style-modern-ceramic-vase-decorative-ice-cream-porcelain-flower-vases-home-decor-china-/main.avif",
        "available": true
      },
      {
        "sku": "1005012325310624-medium-bottle",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bottle"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handmade-style-modern-ceramic-vase-decorative-ice-cream-porcelain-flower-vases-home-decor-china-/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005012325310624-medium-round",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Round"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handmade-style-modern-ceramic-vase-decorative-ice-cream-porcelain-flower-vases-home-decor-china-/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012325310624-large-bud",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bud"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handmade-style-modern-ceramic-vase-decorative-ice-cream-porcelain-flower-vases-home-decor-china-/main.avif",
        "available": true
      },
      {
        "sku": "1005012325310624-large-bottle",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bottle"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handmade-style-modern-ceramic-vase-decorative-ice-cream-porcelain-flower-vases-home-decor-china-/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005012325310624-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handmade-style-modern-ceramic-vase-decorative-ice-cream-porcelain-flower-vases-home-decor-china-/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "simple-hydroponic-flower-bottle-transparent-mushroom-glass-vase-glass-aromatherapy-bottle-flower",
    "categorySlug": "tabletop-vessels",
    "sku": "1005012363156719",
    "name": {
      "en": "Mushroom Glass Vase"
    },
    "price": {
      "amount": 29,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/simple-hydroponic-flower-bottle-transparent-mushroom-glass-vase-glass-aromatherapy-bottle-flower/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/simple-hydroponic-flower-bottle-transparent-mushroom-glass-vase-glass-aromatherapy-bottle-flower/detail-1.webp",
      "/images/imported/aliexpress/simple-hydroponic-flower-bottle-transparent-mushroom-glass-vase-glass-aromatherapy-bottle-flower/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative vessel"
      },
      {
        "name": "Material",
        "value": "Glass"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or plant styling"
      },
      {
        "name": "Color",
        "value": "Red, Clear, Smoke Gray, Amber"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      }
    ],
    "options": [
      {
        "name": "Color",
        "values": [
          "Red",
          "Clear",
          "Smoke Gray",
          "Amber"
        ]
      },
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005012363156719-red-small",
        "optionValues": {
          "Color": "Red",
          "Size": "Small"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/simple-hydroponic-flower-bottle-transparent-mushroom-glass-vase-glass-aromatherapy-bottle-flower/main.avif",
        "available": true
      },
      {
        "sku": "1005012363156719-red-medium",
        "optionValues": {
          "Color": "Red",
          "Size": "Medium"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/simple-hydroponic-flower-bottle-transparent-mushroom-glass-vase-glass-aromatherapy-bottle-flower/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005012363156719-red-large",
        "optionValues": {
          "Color": "Red",
          "Size": "Large"
        },
        "price": 35,
        "currency": "USD",
        "image": "/images/imported/aliexpress/simple-hydroponic-flower-bottle-transparent-mushroom-glass-vase-glass-aromatherapy-bottle-flower/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012363156719-clear-small",
        "optionValues": {
          "Color": "Clear",
          "Size": "Small"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/simple-hydroponic-flower-bottle-transparent-mushroom-glass-vase-glass-aromatherapy-bottle-flower/main.avif",
        "available": true
      },
      {
        "sku": "1005012363156719-clear-medium",
        "optionValues": {
          "Color": "Clear",
          "Size": "Medium"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/simple-hydroponic-flower-bottle-transparent-mushroom-glass-vase-glass-aromatherapy-bottle-flower/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005012363156719-clear-large",
        "optionValues": {
          "Color": "Clear",
          "Size": "Large"
        },
        "price": 35,
        "currency": "USD",
        "image": "/images/imported/aliexpress/simple-hydroponic-flower-bottle-transparent-mushroom-glass-vase-glass-aromatherapy-bottle-flower/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012363156719-smoke-gray-small",
        "optionValues": {
          "Color": "Smoke Gray",
          "Size": "Small"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/simple-hydroponic-flower-bottle-transparent-mushroom-glass-vase-glass-aromatherapy-bottle-flower/main.avif",
        "available": true
      },
      {
        "sku": "1005012363156719-smoke-gray-medium",
        "optionValues": {
          "Color": "Smoke Gray",
          "Size": "Medium"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/simple-hydroponic-flower-bottle-transparent-mushroom-glass-vase-glass-aromatherapy-bottle-flower/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005012363156719-smoke-gray-large",
        "optionValues": {
          "Color": "Smoke Gray",
          "Size": "Large"
        },
        "price": 35,
        "currency": "USD",
        "image": "/images/imported/aliexpress/simple-hydroponic-flower-bottle-transparent-mushroom-glass-vase-glass-aromatherapy-bottle-flower/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012363156719-amber-small",
        "optionValues": {
          "Color": "Amber",
          "Size": "Small"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/simple-hydroponic-flower-bottle-transparent-mushroom-glass-vase-glass-aromatherapy-bottle-flower/main.avif",
        "available": true
      },
      {
        "sku": "1005012363156719-amber-medium",
        "optionValues": {
          "Color": "Amber",
          "Size": "Medium"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/simple-hydroponic-flower-bottle-transparent-mushroom-glass-vase-glass-aromatherapy-bottle-flower/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005012363156719-amber-large",
        "optionValues": {
          "Color": "Amber",
          "Size": "Large"
        },
        "price": 35,
        "currency": "USD",
        "image": "/images/imported/aliexpress/simple-hydroponic-flower-bottle-transparent-mushroom-glass-vase-glass-aromatherapy-bottle-flower/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "ceramic-striped-flower-vase-with-dual-handles-hand-painted-small-decorative-vase-for-flower-pamp",
    "categorySlug": "tabletop-vessels",
    "sku": "1005012374367596",
    "name": {
      "en": "Striped Ceramic Vase"
    },
    "price": {
      "amount": 14,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/ceramic-striped-flower-vase-with-dual-handles-hand-painted-small-decorative-vase-for-flower-pamp/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/ceramic-striped-flower-vase-with-dual-handles-hand-painted-small-decorative-vase-for-flower-pamp/detail-1.avif",
      "/images/imported/aliexpress/ceramic-striped-flower-vase-with-dual-handles-hand-painted-small-decorative-vase-for-flower-pamp/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative vessel"
      },
      {
        "name": "Material",
        "value": "Ceramic"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or plant styling"
      },
      {
        "name": "Color",
        "value": "Blue Stripe, Red Stripe"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      }
    ],
    "options": [
      {
        "name": "Color",
        "values": [
          "Blue Stripe",
          "Red Stripe"
        ]
      },
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005012374367596-blue-stripe-small",
        "optionValues": {
          "Color": "Blue Stripe",
          "Size": "Small"
        },
        "price": 14,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-striped-flower-vase-with-dual-handles-hand-painted-small-decorative-vase-for-flower-pamp/main.webp",
        "available": true
      },
      {
        "sku": "1005012374367596-blue-stripe-medium",
        "optionValues": {
          "Color": "Blue Stripe",
          "Size": "Medium"
        },
        "price": 17,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-striped-flower-vase-with-dual-handles-hand-painted-small-decorative-vase-for-flower-pamp/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005012374367596-blue-stripe-large",
        "optionValues": {
          "Color": "Blue Stripe",
          "Size": "Large"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-striped-flower-vase-with-dual-handles-hand-painted-small-decorative-vase-for-flower-pamp/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012374367596-red-stripe-small",
        "optionValues": {
          "Color": "Red Stripe",
          "Size": "Small"
        },
        "price": 14,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-striped-flower-vase-with-dual-handles-hand-painted-small-decorative-vase-for-flower-pamp/main.webp",
        "available": true
      },
      {
        "sku": "1005012374367596-red-stripe-medium",
        "optionValues": {
          "Color": "Red Stripe",
          "Size": "Medium"
        },
        "price": 17,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-striped-flower-vase-with-dual-handles-hand-painted-small-decorative-vase-for-flower-pamp/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005012374367596-red-stripe-large",
        "optionValues": {
          "Color": "Red Stripe",
          "Size": "Large"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-striped-flower-vase-with-dual-handles-hand-painted-small-decorative-vase-for-flower-pamp/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "ice-cream-bar-style-artificial-flowers-with-handmade-ceramic-vases-popular-porcelain-hand-crafte",
    "categorySlug": "tabletop-vessels",
    "sku": "1005012374536769",
    "name": {
      "en": "Ceramic Vase"
    },
    "price": {
      "amount": 15,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/ice-cream-bar-style-artificial-flowers-with-handmade-ceramic-vases-popular-porcelain-hand-crafte/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/ice-cream-bar-style-artificial-flowers-with-handmade-ceramic-vases-popular-porcelain-hand-crafte/detail-1.webp",
      "/images/imported/aliexpress/ice-cream-bar-style-artificial-flowers-with-handmade-ceramic-vases-popular-porcelain-hand-crafte/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Cosmetic storage jar"
      },
      {
        "name": "Material",
        "value": "Ceramic"
      },
      {
        "name": "Suggested Use",
        "value": "Cosmetic samples, travel jars, and vanity storage"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      },
      {
        "name": "Shape",
        "value": "Bud, Bottle, Round"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Bud",
          "Bottle",
          "Round"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005012374536769-small-bud",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bud"
        },
        "price": 15,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ice-cream-bar-style-artificial-flowers-with-handmade-ceramic-vases-popular-porcelain-hand-crafte/main.avif",
        "available": true
      },
      {
        "sku": "1005012374536769-small-bottle",
        "optionValues": {
          "Size": "Small",
          "Shape": "Bottle"
        },
        "price": 15,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ice-cream-bar-style-artificial-flowers-with-handmade-ceramic-vases-popular-porcelain-hand-crafte/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005012374536769-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 15,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ice-cream-bar-style-artificial-flowers-with-handmade-ceramic-vases-popular-porcelain-hand-crafte/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012374536769-medium-bud",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bud"
        },
        "price": 18,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ice-cream-bar-style-artificial-flowers-with-handmade-ceramic-vases-popular-porcelain-hand-crafte/main.avif",
        "available": true
      },
      {
        "sku": "1005012374536769-medium-bottle",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Bottle"
        },
        "price": 18,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ice-cream-bar-style-artificial-flowers-with-handmade-ceramic-vases-popular-porcelain-hand-crafte/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005012374536769-medium-round",
        "optionValues": {
          "Size": "Medium",
          "Shape": "Round"
        },
        "price": 18,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ice-cream-bar-style-artificial-flowers-with-handmade-ceramic-vases-popular-porcelain-hand-crafte/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012374536769-large-bud",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bud"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ice-cream-bar-style-artificial-flowers-with-handmade-ceramic-vases-popular-porcelain-hand-crafte/main.avif",
        "available": true
      },
      {
        "sku": "1005012374536769-large-bottle",
        "optionValues": {
          "Size": "Large",
          "Shape": "Bottle"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ice-cream-bar-style-artificial-flowers-with-handmade-ceramic-vases-popular-porcelain-hand-crafte/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005012374536769-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ice-cream-bar-style-artificial-flowers-with-handmade-ceramic-vases-popular-porcelain-hand-crafte/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "small-green-ceramic-vase-modern-zen-hydroponic-flower-vase-for-home-living-room-desktop-decor",
    "categorySlug": "tabletop-vessels",
    "sku": "1005012381128956",
    "name": {
      "en": "Green Ceramic Vase"
    },
    "price": {
      "amount": 15,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/small-green-ceramic-vase-modern-zen-hydroponic-flower-vase-for-home-living-room-desktop-decor/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/small-green-ceramic-vase-modern-zen-hydroponic-flower-vase-for-home-living-room-desktop-decor/detail-1.avif",
      "/images/imported/aliexpress/small-green-ceramic-vase-modern-zen-hydroponic-flower-vase-for-home-living-room-desktop-decor/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative vessel"
      },
      {
        "name": "Material",
        "value": "Ceramic"
      },
      {
        "name": "Color",
        "value": "Green"
      },
      {
        "name": "Suggested Use",
        "value": "Desk styling and organization"
      },
      {
        "name": "Shape",
        "value": "Tall Vase, Bud Vase, Round Vase, Bottle Vase"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      }
    ],
    "options": [
      {
        "name": "Shape",
        "values": [
          "Tall Vase",
          "Bud Vase",
          "Round Vase",
          "Bottle Vase"
        ]
      },
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005012381128956-tall-vase-small",
        "optionValues": {
          "Shape": "Tall Vase",
          "Size": "Small"
        },
        "price": 15,
        "currency": "USD",
        "image": "/images/imported/aliexpress/small-green-ceramic-vase-modern-zen-hydroponic-flower-vase-for-home-living-room-desktop-decor/main.webp",
        "available": true
      },
      {
        "sku": "1005012381128956-tall-vase-medium",
        "optionValues": {
          "Shape": "Tall Vase",
          "Size": "Medium"
        },
        "price": 18,
        "currency": "USD",
        "image": "/images/imported/aliexpress/small-green-ceramic-vase-modern-zen-hydroponic-flower-vase-for-home-living-room-desktop-decor/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005012381128956-tall-vase-large",
        "optionValues": {
          "Shape": "Tall Vase",
          "Size": "Large"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/small-green-ceramic-vase-modern-zen-hydroponic-flower-vase-for-home-living-room-desktop-decor/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012381128956-bud-vase-small",
        "optionValues": {
          "Shape": "Bud Vase",
          "Size": "Small"
        },
        "price": 15,
        "currency": "USD",
        "image": "/images/imported/aliexpress/small-green-ceramic-vase-modern-zen-hydroponic-flower-vase-for-home-living-room-desktop-decor/main.webp",
        "available": true
      },
      {
        "sku": "1005012381128956-bud-vase-medium",
        "optionValues": {
          "Shape": "Bud Vase",
          "Size": "Medium"
        },
        "price": 18,
        "currency": "USD",
        "image": "/images/imported/aliexpress/small-green-ceramic-vase-modern-zen-hydroponic-flower-vase-for-home-living-room-desktop-decor/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005012381128956-bud-vase-large",
        "optionValues": {
          "Shape": "Bud Vase",
          "Size": "Large"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/small-green-ceramic-vase-modern-zen-hydroponic-flower-vase-for-home-living-room-desktop-decor/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012381128956-round-vase-small",
        "optionValues": {
          "Shape": "Round Vase",
          "Size": "Small"
        },
        "price": 15,
        "currency": "USD",
        "image": "/images/imported/aliexpress/small-green-ceramic-vase-modern-zen-hydroponic-flower-vase-for-home-living-room-desktop-decor/main.webp",
        "available": true
      },
      {
        "sku": "1005012381128956-round-vase-medium",
        "optionValues": {
          "Shape": "Round Vase",
          "Size": "Medium"
        },
        "price": 18,
        "currency": "USD",
        "image": "/images/imported/aliexpress/small-green-ceramic-vase-modern-zen-hydroponic-flower-vase-for-home-living-room-desktop-decor/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005012381128956-round-vase-large",
        "optionValues": {
          "Shape": "Round Vase",
          "Size": "Large"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/small-green-ceramic-vase-modern-zen-hydroponic-flower-vase-for-home-living-room-desktop-decor/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012381128956-bottle-vase-small",
        "optionValues": {
          "Shape": "Bottle Vase",
          "Size": "Small"
        },
        "price": 15,
        "currency": "USD",
        "image": "/images/imported/aliexpress/small-green-ceramic-vase-modern-zen-hydroponic-flower-vase-for-home-living-room-desktop-decor/main.webp",
        "available": true
      },
      {
        "sku": "1005012381128956-bottle-vase-medium",
        "optionValues": {
          "Shape": "Bottle Vase",
          "Size": "Medium"
        },
        "price": 18,
        "currency": "USD",
        "image": "/images/imported/aliexpress/small-green-ceramic-vase-modern-zen-hydroponic-flower-vase-for-home-living-room-desktop-decor/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005012381128956-bottle-vase-large",
        "optionValues": {
          "Shape": "Bottle Vase",
          "Size": "Large"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/small-green-ceramic-vase-modern-zen-hydroponic-flower-vase-for-home-living-room-desktop-decor/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "diy-wooden-book-nook-figurines-miniatures-timeworn-tavern-bookend-with-light-for-friends-birthda",
    "categorySlug": "desk-accents",
    "sku": "1005012392429942",
    "name": {
      "en": "Wood Bookend"
    },
    "price": {
      "amount": 44,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/diy-wooden-book-nook-figurines-miniatures-timeworn-tavern-bookend-with-light-for-friends-birthda/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/diy-wooden-book-nook-figurines-miniatures-timeworn-tavern-bookend-with-light-for-friends-birthda/detail-1.webp",
      "/images/imported/aliexpress/diy-wooden-book-nook-figurines-miniatures-timeworn-tavern-bookend-with-light-for-friends-birthda/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Ambient lighting accent"
      },
      {
        "name": "Material",
        "value": "Wood"
      },
      {
        "name": "Suggested Use",
        "value": "Desk styling and organization"
      },
      {
        "name": "Design",
        "value": "Classic, Minimal"
      }
    ],
    "options": [
      {
        "name": "Set Size",
        "values": [
          "Single",
          "Pair"
        ]
      },
      {
        "name": "Design",
        "values": [
          "Classic",
          "Minimal"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005012392429942-single-classic",
        "optionValues": {
          "Set Size": "Single",
          "Design": "Classic"
        },
        "price": 44,
        "currency": "USD",
        "image": "/images/imported/aliexpress/diy-wooden-book-nook-figurines-miniatures-timeworn-tavern-bookend-with-light-for-friends-birthda/main.avif",
        "available": true
      },
      {
        "sku": "1005012392429942-single-minimal",
        "optionValues": {
          "Set Size": "Single",
          "Design": "Minimal"
        },
        "price": 44,
        "currency": "USD",
        "image": "/images/imported/aliexpress/diy-wooden-book-nook-figurines-miniatures-timeworn-tavern-bookend-with-light-for-friends-birthda/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005012392429942-pair-classic",
        "optionValues": {
          "Set Size": "Pair",
          "Design": "Classic"
        },
        "price": 52,
        "currency": "USD",
        "image": "/images/imported/aliexpress/diy-wooden-book-nook-figurines-miniatures-timeworn-tavern-bookend-with-light-for-friends-birthda/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012392429942-pair-minimal",
        "optionValues": {
          "Set Size": "Pair",
          "Design": "Minimal"
        },
        "price": 52,
        "currency": "USD",
        "image": "/images/imported/aliexpress/diy-wooden-book-nook-figurines-miniatures-timeworn-tavern-bookend-with-light-for-friends-birthda/main.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "handmade-colorful-lovely-murano-glass-flower-craft-ornaments-wedding-valentine-s-day-favors-gift",
    "categorySlug": "tabletop-vessels",
    "sku": "1005012409370626",
    "name": {
      "en": "Colorful Glass Flower Stems"
    },
    "price": {
      "amount": 19,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/handmade-colorful-lovely-murano-glass-flower-craft-ornaments-wedding-valentine-s-day-favors-gift/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/handmade-colorful-lovely-murano-glass-flower-craft-ornaments-wedding-valentine-s-day-favors-gift/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative vessel"
      },
      {
        "name": "Material",
        "value": "Glass"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or plant styling"
      },
      {
        "name": "Color",
        "value": "Pink, Yellow, Purple, White, Mint, Orange"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      }
    ],
    "options": [
      {
        "name": "Color",
        "values": [
          "Pink",
          "Yellow",
          "Purple",
          "White",
          "Mint",
          "Orange"
        ]
      },
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005012409370626-pink-small",
        "optionValues": {
          "Color": "Pink",
          "Size": "Small"
        },
        "price": 19,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handmade-colorful-lovely-murano-glass-flower-craft-ornaments-wedding-valentine-s-day-favors-gift/main.webp",
        "available": true
      },
      {
        "sku": "1005012409370626-pink-medium",
        "optionValues": {
          "Color": "Pink",
          "Size": "Medium"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handmade-colorful-lovely-murano-glass-flower-craft-ornaments-wedding-valentine-s-day-favors-gift/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012409370626-pink-large",
        "optionValues": {
          "Color": "Pink",
          "Size": "Large"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handmade-colorful-lovely-murano-glass-flower-craft-ornaments-wedding-valentine-s-day-favors-gift/main.webp",
        "available": true
      },
      {
        "sku": "1005012409370626-yellow-small",
        "optionValues": {
          "Color": "Yellow",
          "Size": "Small"
        },
        "price": 19,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handmade-colorful-lovely-murano-glass-flower-craft-ornaments-wedding-valentine-s-day-favors-gift/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012409370626-yellow-medium",
        "optionValues": {
          "Color": "Yellow",
          "Size": "Medium"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handmade-colorful-lovely-murano-glass-flower-craft-ornaments-wedding-valentine-s-day-favors-gift/main.webp",
        "available": true
      },
      {
        "sku": "1005012409370626-yellow-large",
        "optionValues": {
          "Color": "Yellow",
          "Size": "Large"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handmade-colorful-lovely-murano-glass-flower-craft-ornaments-wedding-valentine-s-day-favors-gift/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012409370626-purple-small",
        "optionValues": {
          "Color": "Purple",
          "Size": "Small"
        },
        "price": 19,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handmade-colorful-lovely-murano-glass-flower-craft-ornaments-wedding-valentine-s-day-favors-gift/main.webp",
        "available": true
      },
      {
        "sku": "1005012409370626-purple-medium",
        "optionValues": {
          "Color": "Purple",
          "Size": "Medium"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handmade-colorful-lovely-murano-glass-flower-craft-ornaments-wedding-valentine-s-day-favors-gift/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012409370626-purple-large",
        "optionValues": {
          "Color": "Purple",
          "Size": "Large"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handmade-colorful-lovely-murano-glass-flower-craft-ornaments-wedding-valentine-s-day-favors-gift/main.webp",
        "available": true
      },
      {
        "sku": "1005012409370626-white-small",
        "optionValues": {
          "Color": "White",
          "Size": "Small"
        },
        "price": 19,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handmade-colorful-lovely-murano-glass-flower-craft-ornaments-wedding-valentine-s-day-favors-gift/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012409370626-white-medium",
        "optionValues": {
          "Color": "White",
          "Size": "Medium"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handmade-colorful-lovely-murano-glass-flower-craft-ornaments-wedding-valentine-s-day-favors-gift/main.webp",
        "available": true
      },
      {
        "sku": "1005012409370626-white-large",
        "optionValues": {
          "Color": "White",
          "Size": "Large"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handmade-colorful-lovely-murano-glass-flower-craft-ornaments-wedding-valentine-s-day-favors-gift/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012409370626-mint-small",
        "optionValues": {
          "Color": "Mint",
          "Size": "Small"
        },
        "price": 19,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handmade-colorful-lovely-murano-glass-flower-craft-ornaments-wedding-valentine-s-day-favors-gift/main.webp",
        "available": true
      },
      {
        "sku": "1005012409370626-mint-medium",
        "optionValues": {
          "Color": "Mint",
          "Size": "Medium"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handmade-colorful-lovely-murano-glass-flower-craft-ornaments-wedding-valentine-s-day-favors-gift/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012409370626-mint-large",
        "optionValues": {
          "Color": "Mint",
          "Size": "Large"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handmade-colorful-lovely-murano-glass-flower-craft-ornaments-wedding-valentine-s-day-favors-gift/main.webp",
        "available": true
      },
      {
        "sku": "1005012409370626-orange-small",
        "optionValues": {
          "Color": "Orange",
          "Size": "Small"
        },
        "price": 19,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handmade-colorful-lovely-murano-glass-flower-craft-ornaments-wedding-valentine-s-day-favors-gift/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012409370626-orange-medium",
        "optionValues": {
          "Color": "Orange",
          "Size": "Medium"
        },
        "price": 22,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handmade-colorful-lovely-murano-glass-flower-craft-ornaments-wedding-valentine-s-day-favors-gift/main.webp",
        "available": true
      },
      {
        "sku": "1005012409370626-orange-large",
        "optionValues": {
          "Color": "Orange",
          "Size": "Large"
        },
        "price": 25,
        "currency": "USD",
        "image": "/images/imported/aliexpress/handmade-colorful-lovely-murano-glass-flower-craft-ornaments-wedding-valentine-s-day-favors-gift/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "12pcs-bulletin-boards-bohemian-living-room-decoration-wall-decor-large-felt-wall-tiles-cork-boar",
    "categorySlug": "desk-accents",
    "sku": "1005012465821315",
    "name": {
      "en": "Decor Accent"
    },
    "price": {
      "amount": 21,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/12pcs-bulletin-boards-bohemian-living-room-decoration-wall-decor-large-felt-wall-tiles-cork-boar/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/12pcs-bulletin-boards-bohemian-living-room-decoration-wall-decor-large-felt-wall-tiles-cork-boar/detail-1.avif",
      "/images/imported/aliexpress/12pcs-bulletin-boards-bohemian-living-room-decoration-wall-decor-large-felt-wall-tiles-cork-boar/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Home decor accent"
      },
      {
        "name": "Pack Size",
        "value": "12 pcs"
      },
      {
        "name": "Suggested Use",
        "value": "Desk styling and organization"
      },
      {
        "name": "Design",
        "value": "Classic, Minimal"
      }
    ],
    "options": [
      {
        "name": "Set Size",
        "values": [
          "Single",
          "Pair"
        ]
      },
      {
        "name": "Design",
        "values": [
          "Classic",
          "Minimal"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005012465821315-single-classic",
        "optionValues": {
          "Set Size": "Single",
          "Design": "Classic"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/12pcs-bulletin-boards-bohemian-living-room-decoration-wall-decor-large-felt-wall-tiles-cork-boar/main.webp",
        "available": true
      },
      {
        "sku": "1005012465821315-single-minimal",
        "optionValues": {
          "Set Size": "Single",
          "Design": "Minimal"
        },
        "price": 21,
        "currency": "USD",
        "image": "/images/imported/aliexpress/12pcs-bulletin-boards-bohemian-living-room-decoration-wall-decor-large-felt-wall-tiles-cork-boar/detail-1.avif",
        "available": true
      },
      {
        "sku": "1005012465821315-pair-classic",
        "optionValues": {
          "Set Size": "Pair",
          "Design": "Classic"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/12pcs-bulletin-boards-bohemian-living-room-decoration-wall-decor-large-felt-wall-tiles-cork-boar/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012465821315-pair-minimal",
        "optionValues": {
          "Set Size": "Pair",
          "Design": "Minimal"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/12pcs-bulletin-boards-bohemian-living-room-decoration-wall-decor-large-felt-wall-tiles-cork-boar/main.webp",
        "available": true
      }
    ]
  },
  {
    "slug": "ceramic-double-ear-soap-dish-silver-decorative-aromatherapy-jewelry-tray-with-high-stand-ring-di",
    "categorySlug": "entryway-objects",
    "sku": "1005012509585222",
    "name": {
      "en": "Ceramic Tray"
    },
    "price": {
      "amount": 26,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/ceramic-double-ear-soap-dish-silver-decorative-aromatherapy-jewelry-tray-with-high-stand-ring-di/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/ceramic-double-ear-soap-dish-silver-decorative-aromatherapy-jewelry-tray-with-high-stand-ring-di/detail-1.webp",
      "/images/imported/aliexpress/ceramic-double-ear-soap-dish-silver-decorative-aromatherapy-jewelry-tray-with-high-stand-ring-di/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative tray"
      },
      {
        "name": "Material",
        "value": "Ceramic"
      },
      {
        "name": "Color",
        "value": "Silver"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or small-room styling"
      },
      {
        "name": "Size",
        "value": "Small, Large"
      },
      {
        "name": "Shape",
        "value": "Round, Oval, Rectangular"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Round",
          "Oval",
          "Rectangular"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005012509585222-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-double-ear-soap-dish-silver-decorative-aromatherapy-jewelry-tray-with-high-stand-ring-di/main.avif",
        "available": true
      },
      {
        "sku": "1005012509585222-small-oval",
        "optionValues": {
          "Size": "Small",
          "Shape": "Oval"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-double-ear-soap-dish-silver-decorative-aromatherapy-jewelry-tray-with-high-stand-ring-di/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005012509585222-small-rectangular",
        "optionValues": {
          "Size": "Small",
          "Shape": "Rectangular"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-double-ear-soap-dish-silver-decorative-aromatherapy-jewelry-tray-with-high-stand-ring-di/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012509585222-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-double-ear-soap-dish-silver-decorative-aromatherapy-jewelry-tray-with-high-stand-ring-di/main.avif",
        "available": true
      },
      {
        "sku": "1005012509585222-large-oval",
        "optionValues": {
          "Size": "Large",
          "Shape": "Oval"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-double-ear-soap-dish-silver-decorative-aromatherapy-jewelry-tray-with-high-stand-ring-di/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005012509585222-large-rectangular",
        "optionValues": {
          "Size": "Large",
          "Shape": "Rectangular"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/ceramic-double-ear-soap-dish-silver-decorative-aromatherapy-jewelry-tray-with-high-stand-ring-di/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "cute-cartoon-animal-ceramic-key-holder-bowl-entryway-shoe-cabinet-tabletop-sundries-storage-home",
    "categorySlug": "entryway-objects",
    "sku": "1005012521917484",
    "name": {
      "en": "Ceramic Bowl"
    },
    "price": {
      "amount": 23,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/cute-cartoon-animal-ceramic-key-holder-bowl-entryway-shoe-cabinet-tabletop-sundries-storage-home/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/cute-cartoon-animal-ceramic-key-holder-bowl-entryway-shoe-cabinet-tabletop-sundries-storage-home/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative tray"
      },
      {
        "name": "Material",
        "value": "Ceramic"
      },
      {
        "name": "Suggested Use",
        "value": "Entryway catchall styling"
      },
      {
        "name": "Animal",
        "value": "Rabbit, Bunny, Dinosaur, Bear, Chick, Cat"
      },
      {
        "name": "Size",
        "value": "Small, Large"
      }
    ],
    "options": [
      {
        "name": "Animal",
        "values": [
          "Rabbit",
          "Bunny",
          "Dinosaur",
          "Bear",
          "Chick",
          "Cat"
        ]
      },
      {
        "name": "Size",
        "values": [
          "Small",
          "Large"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005012521917484-rabbit-small",
        "optionValues": {
          "Animal": "Rabbit",
          "Size": "Small"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cute-cartoon-animal-ceramic-key-holder-bowl-entryway-shoe-cabinet-tabletop-sundries-storage-home/main.webp",
        "available": true
      },
      {
        "sku": "1005012521917484-rabbit-large",
        "optionValues": {
          "Animal": "Rabbit",
          "Size": "Large"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cute-cartoon-animal-ceramic-key-holder-bowl-entryway-shoe-cabinet-tabletop-sundries-storage-home/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012521917484-bunny-small",
        "optionValues": {
          "Animal": "Bunny",
          "Size": "Small"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cute-cartoon-animal-ceramic-key-holder-bowl-entryway-shoe-cabinet-tabletop-sundries-storage-home/main.webp",
        "available": true
      },
      {
        "sku": "1005012521917484-bunny-large",
        "optionValues": {
          "Animal": "Bunny",
          "Size": "Large"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cute-cartoon-animal-ceramic-key-holder-bowl-entryway-shoe-cabinet-tabletop-sundries-storage-home/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012521917484-dinosaur-small",
        "optionValues": {
          "Animal": "Dinosaur",
          "Size": "Small"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cute-cartoon-animal-ceramic-key-holder-bowl-entryway-shoe-cabinet-tabletop-sundries-storage-home/main.webp",
        "available": true
      },
      {
        "sku": "1005012521917484-dinosaur-large",
        "optionValues": {
          "Animal": "Dinosaur",
          "Size": "Large"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cute-cartoon-animal-ceramic-key-holder-bowl-entryway-shoe-cabinet-tabletop-sundries-storage-home/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012521917484-bear-small",
        "optionValues": {
          "Animal": "Bear",
          "Size": "Small"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cute-cartoon-animal-ceramic-key-holder-bowl-entryway-shoe-cabinet-tabletop-sundries-storage-home/main.webp",
        "available": true
      },
      {
        "sku": "1005012521917484-bear-large",
        "optionValues": {
          "Animal": "Bear",
          "Size": "Large"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cute-cartoon-animal-ceramic-key-holder-bowl-entryway-shoe-cabinet-tabletop-sundries-storage-home/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012521917484-chick-small",
        "optionValues": {
          "Animal": "Chick",
          "Size": "Small"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cute-cartoon-animal-ceramic-key-holder-bowl-entryway-shoe-cabinet-tabletop-sundries-storage-home/main.webp",
        "available": true
      },
      {
        "sku": "1005012521917484-chick-large",
        "optionValues": {
          "Animal": "Chick",
          "Size": "Large"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cute-cartoon-animal-ceramic-key-holder-bowl-entryway-shoe-cabinet-tabletop-sundries-storage-home/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012521917484-cat-small",
        "optionValues": {
          "Animal": "Cat",
          "Size": "Small"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cute-cartoon-animal-ceramic-key-holder-bowl-entryway-shoe-cabinet-tabletop-sundries-storage-home/main.webp",
        "available": true
      },
      {
        "sku": "1005012521917484-cat-large",
        "optionValues": {
          "Animal": "Cat",
          "Size": "Large"
        },
        "price": 26,
        "currency": "USD",
        "image": "/images/imported/aliexpress/cute-cartoon-animal-ceramic-key-holder-bowl-entryway-shoe-cabinet-tabletop-sundries-storage-home/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "conch-shell-ceramic-key-storage-tray-nautical-trinket-jewelry-coin-organizer-for-entryway-desk-t",
    "categorySlug": "tabletop-vessels",
    "sku": "1005012546984052",
    "name": {
      "en": "Shell Ceramic Tray"
    },
    "price": {
      "amount": 20,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/conch-shell-ceramic-key-storage-tray-nautical-trinket-jewelry-coin-organizer-for-entryway-desk-t/main.webp",
    "localGalleryImages": [
      "/images/imported/aliexpress/conch-shell-ceramic-key-storage-tray-nautical-trinket-jewelry-coin-organizer-for-entryway-desk-t/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative tray"
      },
      {
        "name": "Material",
        "value": "Ceramic"
      },
      {
        "name": "Suggested Use",
        "value": "Desk styling and organization"
      },
      {
        "name": "Size",
        "value": "Small, Large"
      },
      {
        "name": "Shape",
        "value": "Round, Oval, Rectangular"
      }
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "Small",
          "Large"
        ]
      },
      {
        "name": "Shape",
        "values": [
          "Round",
          "Oval",
          "Rectangular"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005012546984052-small-round",
        "optionValues": {
          "Size": "Small",
          "Shape": "Round"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/conch-shell-ceramic-key-storage-tray-nautical-trinket-jewelry-coin-organizer-for-entryway-desk-t/main.webp",
        "available": true
      },
      {
        "sku": "1005012546984052-small-oval",
        "optionValues": {
          "Size": "Small",
          "Shape": "Oval"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/conch-shell-ceramic-key-storage-tray-nautical-trinket-jewelry-coin-organizer-for-entryway-desk-t/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012546984052-small-rectangular",
        "optionValues": {
          "Size": "Small",
          "Shape": "Rectangular"
        },
        "price": 20,
        "currency": "USD",
        "image": "/images/imported/aliexpress/conch-shell-ceramic-key-storage-tray-nautical-trinket-jewelry-coin-organizer-for-entryway-desk-t/main.webp",
        "available": true
      },
      {
        "sku": "1005012546984052-large-round",
        "optionValues": {
          "Size": "Large",
          "Shape": "Round"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/conch-shell-ceramic-key-storage-tray-nautical-trinket-jewelry-coin-organizer-for-entryway-desk-t/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012546984052-large-oval",
        "optionValues": {
          "Size": "Large",
          "Shape": "Oval"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/conch-shell-ceramic-key-storage-tray-nautical-trinket-jewelry-coin-organizer-for-entryway-desk-t/main.webp",
        "available": true
      },
      {
        "sku": "1005012546984052-large-rectangular",
        "optionValues": {
          "Size": "Large",
          "Shape": "Rectangular"
        },
        "price": 23,
        "currency": "USD",
        "image": "/images/imported/aliexpress/conch-shell-ceramic-key-storage-tray-nautical-trinket-jewelry-coin-organizer-for-entryway-desk-t/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "3-styles-matte-white-abstract-ceramic-hydroponic-vase-minimalist-coffee-table-tabletop-floral-ho",
    "categorySlug": "tabletop-vessels",
    "sku": "1005012585217943",
    "name": {
      "en": "White Minimalist Ceramic Vase"
    },
    "price": {
      "amount": 29,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/3-styles-matte-white-abstract-ceramic-hydroponic-vase-minimalist-coffee-table-tabletop-floral-ho/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/3-styles-matte-white-abstract-ceramic-hydroponic-vase-minimalist-coffee-table-tabletop-floral-ho/detail-1.webp"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Decorative vessel"
      },
      {
        "name": "Material",
        "value": "Ceramic"
      },
      {
        "name": "Color",
        "value": "White"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or plant styling"
      },
      {
        "name": "Style",
        "value": "Style 1, Style 2, Style 3"
      },
      {
        "name": "Size",
        "value": "Small, Medium, Large"
      }
    ],
    "options": [
      {
        "name": "Style",
        "values": [
          "Style 1",
          "Style 2",
          "Style 3"
        ]
      },
      {
        "name": "Size",
        "values": [
          "Small",
          "Medium",
          "Large"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005012585217943-style-1-small",
        "optionValues": {
          "Style": "Style 1",
          "Size": "Small"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/3-styles-matte-white-abstract-ceramic-hydroponic-vase-minimalist-coffee-table-tabletop-floral-ho/main.avif",
        "available": true
      },
      {
        "sku": "1005012585217943-style-1-medium",
        "optionValues": {
          "Style": "Style 1",
          "Size": "Medium"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/3-styles-matte-white-abstract-ceramic-hydroponic-vase-minimalist-coffee-table-tabletop-floral-ho/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005012585217943-style-1-large",
        "optionValues": {
          "Style": "Style 1",
          "Size": "Large"
        },
        "price": 35,
        "currency": "USD",
        "image": "/images/imported/aliexpress/3-styles-matte-white-abstract-ceramic-hydroponic-vase-minimalist-coffee-table-tabletop-floral-ho/main.avif",
        "available": true
      },
      {
        "sku": "1005012585217943-style-2-small",
        "optionValues": {
          "Style": "Style 2",
          "Size": "Small"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/3-styles-matte-white-abstract-ceramic-hydroponic-vase-minimalist-coffee-table-tabletop-floral-ho/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005012585217943-style-2-medium",
        "optionValues": {
          "Style": "Style 2",
          "Size": "Medium"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/3-styles-matte-white-abstract-ceramic-hydroponic-vase-minimalist-coffee-table-tabletop-floral-ho/main.avif",
        "available": true
      },
      {
        "sku": "1005012585217943-style-2-large",
        "optionValues": {
          "Style": "Style 2",
          "Size": "Large"
        },
        "price": 35,
        "currency": "USD",
        "image": "/images/imported/aliexpress/3-styles-matte-white-abstract-ceramic-hydroponic-vase-minimalist-coffee-table-tabletop-floral-ho/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005012585217943-style-3-small",
        "optionValues": {
          "Style": "Style 3",
          "Size": "Small"
        },
        "price": 29,
        "currency": "USD",
        "image": "/images/imported/aliexpress/3-styles-matte-white-abstract-ceramic-hydroponic-vase-minimalist-coffee-table-tabletop-floral-ho/main.avif",
        "available": true
      },
      {
        "sku": "1005012585217943-style-3-medium",
        "optionValues": {
          "Style": "Style 3",
          "Size": "Medium"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/3-styles-matte-white-abstract-ceramic-hydroponic-vase-minimalist-coffee-table-tabletop-floral-ho/detail-1.webp",
        "available": true
      },
      {
        "sku": "1005012585217943-style-3-large",
        "optionValues": {
          "Style": "Style 3",
          "Size": "Large"
        },
        "price": 35,
        "currency": "USD",
        "image": "/images/imported/aliexpress/3-styles-matte-white-abstract-ceramic-hydroponic-vase-minimalist-coffee-table-tabletop-floral-ho/main.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "brass-coffee-cup-holder-vintage-european-mug-rack-wall-mounted-display-stand-bar-cups-saucers-or",
    "categorySlug": "tabletop-vessels",
    "sku": "1005012602776387",
    "name": {
      "en": "Vintage Wall Mounted Metal Holder"
    },
    "price": {
      "amount": 24,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/brass-coffee-cup-holder-vintage-european-mug-rack-wall-mounted-display-stand-bar-cups-saucers-or/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/brass-coffee-cup-holder-vintage-european-mug-rack-wall-mounted-display-stand-bar-cups-saucers-or/detail-2.avif"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Storage accent"
      },
      {
        "name": "Material",
        "value": "Metal"
      },
      {
        "name": "Suggested Use",
        "value": "Shelf, tabletop, or small-room styling"
      },
      {
        "name": "Pack Size",
        "value": "1 pcs, 2 pcs, 5 pcs"
      }
    ],
    "options": [
      {
        "name": "Pack Size",
        "values": [
          "1 pcs",
          "2 pcs",
          "5 pcs"
        ]
      },
      {
        "name": "Mount Type",
        "values": [
          "Wall Mounted",
          "Door Mounted"
        ]
      }
    ],
    "variants": [
      {
        "sku": "1005012602776387-1-pcs-wall-mounted",
        "optionValues": {
          "Pack Size": "1 pcs",
          "Mount Type": "Wall Mounted"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/brass-coffee-cup-holder-vintage-european-mug-rack-wall-mounted-display-stand-bar-cups-saucers-or/main.avif",
        "available": true
      },
      {
        "sku": "1005012602776387-1-pcs-door-mounted",
        "optionValues": {
          "Pack Size": "1 pcs",
          "Mount Type": "Door Mounted"
        },
        "price": 24,
        "currency": "USD",
        "image": "/images/imported/aliexpress/brass-coffee-cup-holder-vintage-european-mug-rack-wall-mounted-display-stand-bar-cups-saucers-or/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012602776387-2-pcs-wall-mounted",
        "optionValues": {
          "Pack Size": "2 pcs",
          "Mount Type": "Wall Mounted"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/brass-coffee-cup-holder-vintage-european-mug-rack-wall-mounted-display-stand-bar-cups-saucers-or/main.avif",
        "available": true
      },
      {
        "sku": "1005012602776387-2-pcs-door-mounted",
        "optionValues": {
          "Pack Size": "2 pcs",
          "Mount Type": "Door Mounted"
        },
        "price": 28,
        "currency": "USD",
        "image": "/images/imported/aliexpress/brass-coffee-cup-holder-vintage-european-mug-rack-wall-mounted-display-stand-bar-cups-saucers-or/detail-2.avif",
        "available": true
      },
      {
        "sku": "1005012602776387-5-pcs-wall-mounted",
        "optionValues": {
          "Pack Size": "5 pcs",
          "Mount Type": "Wall Mounted"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/brass-coffee-cup-holder-vintage-european-mug-rack-wall-mounted-display-stand-bar-cups-saucers-or/main.avif",
        "available": true
      },
      {
        "sku": "1005012602776387-5-pcs-door-mounted",
        "optionValues": {
          "Pack Size": "5 pcs",
          "Mount Type": "Door Mounted"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/brass-coffee-cup-holder-vintage-european-mug-rack-wall-mounted-display-stand-bar-cups-saucers-or/detail-2.avif",
        "available": true
      }
    ]
  },
  {
    "slug": "2018-brand-new-men-s-fashion-linen-striped-pocket-squares-for-men-square-handkerchief-wedding-vi",
    "categorySlug": "entryway-objects",
    "sku": "32857285273",
    "name": {
      "en": "Vintage Striped Linen"
    },
    "price": {
      "amount": 32,
      "currency": "USD"
    },
    "localImage": "/images/imported/aliexpress/2018-brand-new-men-s-fashion-linen-striped-pocket-squares-for-men-square-handkerchief-wedding-vi/main.avif",
    "localGalleryImages": [
      "/images/imported/aliexpress/2018-brand-new-men-s-fashion-linen-striped-pocket-squares-for-men-square-handkerchief-wedding-vi/detail-1.webp"
    ],
    "specifications": [
      {
        "name": "Product Type",
        "value": "Textile accent"
      },
      {
        "name": "Material",
        "value": "Cotton linen fabric"
      },
      {
        "name": "Suggested Use",
        "value": "Entryway catchall styling"
      },
      {
        "name": "Pattern",
        "value": "Blue Stripe, Red Stripe, Black Stripe"
      },
      {
        "name": "Color",
        "value": "Natural, Blue, Gray"
      }
    ],
    "options": [
      {
        "name": "Pattern",
        "values": [
          "Blue Stripe",
          "Red Stripe",
          "Black Stripe"
        ]
      },
      {
        "name": "Color",
        "values": [
          "Natural",
          "Blue",
          "Gray"
        ]
      }
    ],
    "variants": [
      {
        "sku": "32857285273-blue-stripe-natural",
        "optionValues": {
          "Pattern": "Blue Stripe",
          "Color": "Natural"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2018-brand-new-men-s-fashion-linen-striped-pocket-squares-for-men-square-handkerchief-wedding-vi/main.avif",
        "available": true
      },
      {
        "sku": "32857285273-blue-stripe-blue",
        "optionValues": {
          "Pattern": "Blue Stripe",
          "Color": "Blue"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2018-brand-new-men-s-fashion-linen-striped-pocket-squares-for-men-square-handkerchief-wedding-vi/detail-1.webp",
        "available": true
      },
      {
        "sku": "32857285273-blue-stripe-gray",
        "optionValues": {
          "Pattern": "Blue Stripe",
          "Color": "Gray"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2018-brand-new-men-s-fashion-linen-striped-pocket-squares-for-men-square-handkerchief-wedding-vi/main.avif",
        "available": true
      },
      {
        "sku": "32857285273-red-stripe-natural",
        "optionValues": {
          "Pattern": "Red Stripe",
          "Color": "Natural"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2018-brand-new-men-s-fashion-linen-striped-pocket-squares-for-men-square-handkerchief-wedding-vi/detail-1.webp",
        "available": true
      },
      {
        "sku": "32857285273-red-stripe-blue",
        "optionValues": {
          "Pattern": "Red Stripe",
          "Color": "Blue"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2018-brand-new-men-s-fashion-linen-striped-pocket-squares-for-men-square-handkerchief-wedding-vi/main.avif",
        "available": true
      },
      {
        "sku": "32857285273-red-stripe-gray",
        "optionValues": {
          "Pattern": "Red Stripe",
          "Color": "Gray"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2018-brand-new-men-s-fashion-linen-striped-pocket-squares-for-men-square-handkerchief-wedding-vi/detail-1.webp",
        "available": true
      },
      {
        "sku": "32857285273-black-stripe-natural",
        "optionValues": {
          "Pattern": "Black Stripe",
          "Color": "Natural"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2018-brand-new-men-s-fashion-linen-striped-pocket-squares-for-men-square-handkerchief-wedding-vi/main.avif",
        "available": true
      },
      {
        "sku": "32857285273-black-stripe-blue",
        "optionValues": {
          "Pattern": "Black Stripe",
          "Color": "Blue"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2018-brand-new-men-s-fashion-linen-striped-pocket-squares-for-men-square-handkerchief-wedding-vi/detail-1.webp",
        "available": true
      },
      {
        "sku": "32857285273-black-stripe-gray",
        "optionValues": {
          "Pattern": "Black Stripe",
          "Color": "Gray"
        },
        "price": 32,
        "currency": "USD",
        "image": "/images/imported/aliexpress/2018-brand-new-men-s-fashion-linen-striped-pocket-squares-for-men-square-handkerchief-wedding-vi/main.avif",
        "available": true
      }
    ]
  }
];

const removedWatermarkedProductSlugs = new Set([
  "linen-catchall-box",
  "slate-door-bowl"
]);

const reviewBySlug = new Map(importedReviewProducts.map((review) => [review.targetSlug, review]));

const overriddenProducts: Product[] = baseProducts.map((product) => {
  const review = reviewBySlug.get(product.slug);

  if (!review) {
    return product;
  }

  return {
    ...product,
    name: review.name?.en ? review.name : product.name,
    summary: review.summary?.en ? review.summary : { en: summaryFromReview(review, product.name.en) },
    description: review.description?.en ? review.description : { en: descriptionFromReview(review) },
    details: detailsFromReview(review),
    material: { en: materialFromReview(review) || product.material.en },
    dimensions: { en: dimensionsFromReview(review) || product.dimensions.en },
    care: { en: careFromReview(review) },
    bestFor: { en: bestForFromReview(review) },
    giftNote: { en: giftNoteFromReview(review) },
    family: { en: familyFromReview(review) || product.family.en },
    price: { amount: review.price?.amount ?? product.price.amount, currency: "USD" },
    image: review.localImage || product.image,
    galleryImages: review.localGalleryImages?.length ? review.localGalleryImages : product.galleryImages,
    sku: review.sku,
    specifications: review.specifications ?? [],
    options: review.options ?? [],
    variants: review.variants ?? []
  };
});

export const importedProducts: Product[] = [
  ...overriddenProducts.filter((product) => !removedWatermarkedProductSlugs.has(product.slug)),
  ...appendedReviewProducts.map(productFromReview)
];

function productFromReview(review: ImportedReviewProduct): Product {
  const title = review.name?.en || "Home Accent";
  const slug = review.slug || slugFromTitle(title);

  return {
    id: `prod-${slug}`,
    slug,
    categorySlug: review.categorySlug || "entryway-objects",
    name: { en: title },
    summary: review.summary?.en ? review.summary : { en: summaryFromReview(review, title) },
    description: review.description?.en ? review.description : { en: descriptionFromReview(review) },
    details: detailsFromReview(review),
    material: { en: materialFromReview(review) || "Home decor material" },
    dimensions: { en: dimensionsFromReview(review) || "See available specifications" },
    care: { en: careFromReview(review) },
    bestFor: { en: bestForFromReview(review) },
    giftNote: { en: giftNoteFromReview(review) },
    family: { en: familyFromReview(review) || "home accents" },
    price: { amount: review.price?.amount ?? 24, currency: "USD" },
    image: review.localImage || "",
    galleryImages: review.localGalleryImages ?? [],
    palette: paletteFromCategory(review.categorySlug),
    sku: review.sku,
    specifications: review.specifications ?? [],
    options: review.options ?? [],
    variants: review.variants ?? []
  };
}

function detailsFromReview(review: ImportedReviewProduct): Product["details"] {
  return detailSentencesFromReview(review).map((detail) => ({ en: detail })).slice(0, 4);
}

function findSpecification(review: ImportedReviewProduct, name: string): string {
  return (review.specifications ?? []).find((item) => item.name.toLowerCase() === name.toLowerCase())?.value ?? "";
}

function findOption(review: ImportedReviewProduct, name: string): string {
  return (review.options ?? []).find((item) => item.name.toLowerCase() === name.toLowerCase())?.values?.[0] ?? "";
}

function materialFromReview(review: ImportedReviewProduct): string {
  return findSpecification(review, "Material") || keywordFromTitle(review.name?.en, MATERIAL_KEYWORDS);
}

function dimensionsFromReview(review: ImportedReviewProduct): string {
  return (
    findSpecification(review, "Size") ||
    findSpecification(review, "Dimensions") ||
    findSpecification(review, "Capacity") ||
    findSpecification(review, "Pack Size") ||
    findOption(review, "Size") ||
    findOption(review, "Capacity") ||
    ""
  );
}

function careFromReview(review: ImportedReviewProduct): string {
  const material = materialFromReview(review).toLowerCase();
  if (/glass|ceramic|porcelain/.test(material)) return "Hand wash or wipe clean with a soft cloth; avoid hard impacts.";
  if (/linen|cotton|fabric/.test(material)) return "Spot clean gently and air dry fully before storing.";
  if (/wood|bamboo|rattan|wicker/.test(material)) return "Dust dry and keep away from prolonged moisture.";
  if (/metal|brass|iron|steel/.test(material)) return "Wipe dry after cleaning to help preserve the finish.";
  return "Wipe gently with a soft dry cloth.";
}

function bestForFromReview(review: ImportedReviewProduct): string {
  return findSpecification(review, "Suggested Use") || inferBestForFromTitle(review.name?.en);
}

function giftNoteFromReview(review: ImportedReviewProduct): string {
  const subject = subjectFromTitle(review.name?.en) || "home accent";
  return `A practical ${subject} for everyday styling, organizing, or small gifting.`;
}

function familyFromReview(review: ImportedReviewProduct): string {
  return findSpecification(review, "Product Type") || subjectFromProductType(findSpecification(review, "Suggested Use"));
}

function detailSentencesFromReview(review: ImportedReviewProduct): string[] {
  const title = review.name?.en || "Product";
  const material = materialFromReview(review);
  const dimensions = dimensionsFromReview(review);
  const color = findSpecification(review, "Color") || findOption(review, "Color") || findOption(review, "Pattern");
  const use = bestForFromReview(review);
  const details: string[] = [];

  if (material) details.push(`${material} construction matched to ${subjectFromTitle(title) || "the product"}.`);
  if (dimensions) details.push(`Available specification: ${dimensions}.`);
  if (color) details.push(`Selectable finish or style: ${color}.`);
  if (use) details.push(`Suited for ${use.toLowerCase()}.`);

  return details.length > 0 ? details : [`${title} selected for everyday home use.`];
}

function inferBestForFromTitle(title: string | undefined): string {
  const normalized = String(title || "").toLowerCase();
  if (/cream|cosmetic|makeup|sample|travel/.test(normalized)) return "Cosmetic samples, travel jars, and vanity storage";
  if (/vase|flower|plant|moss/.test(normalized)) return "Shelf, tabletop, or plant styling";
  if (/hook|key|entry|door/.test(normalized)) return "Entryway organization and wall storage";
  if (/tray|dish|bowl|plate/.test(normalized)) return "Jewelry, keys, tabletop catchalls, and decorative display";
  if (/bag|box|organizer|storage/.test(normalized)) return "Small accessory storage and drawer organization";
  return "Shelf, tabletop, or small-room styling";
}

function summaryFromReview(review: ImportedReviewProduct, fallbackTitle: string): string {
  const title = review.name?.en || fallbackTitle || "Home accent";
  const productType = findSpecification(review, "Product Type");
  const material = materialFromReview(review);
  const suggestedUse = bestForFromReview(review);
  const titleSubject = subjectFromTitle(title);

  if (material && suggestedUse) {
    return `${material} ${titleSubject} for ${suggestedUse.toLowerCase()}.`;
  }

  if (productType && suggestedUse) {
    return `${capitalize(productType)} for ${suggestedUse.toLowerCase()}.`;
  }

  if (material) {
    return `${material} ${titleSubject} with a compact decorative profile.`;
  }

  if (suggestedUse) {
    return `${capitalize(titleSubject)} for ${suggestedUse.toLowerCase()}.`;
  }

  return `${capitalize(titleSubject)} for tabletop styling, storage, or shelf display.`;
}

function descriptionFromReview(review: ImportedReviewProduct): string {
  const title = review.name?.en || "This home accent";
  const productType = findSpecification(review, "Product Type");
  const material = materialFromReview(review);
  const dimensions = dimensionsFromReview(review);
  const suggestedUse = bestForFromReview(review);
  const parts = [material, dimensions ? `available in ${dimensions}` : "", suggestedUse ? `suited for ${suggestedUse.toLowerCase()}` : ""].filter(Boolean);

  if (parts.length > 0) {
    return `${title} is a ${productType ? productType.toLowerCase() : subjectFromTitle(title)} with ${parts.join(", ")}.`;
  }

  return `${title} is a compact home accent for tabletop styling, shelf moments, and everyday decorative use.`;
}

function paletteFromCategory(categorySlug: string | undefined): string {
  if (categorySlug === "tabletop-vessels") return "#D8E7DF";
  if (categorySlug === "scent-glow") return "#C99746";
  if (categorySlug === "desk-accents") return "#E8DDCC";
  return "#F0E8D8";
}

function subjectFromProductType(productType: string): string {
  const normalized = String(productType || "").toLowerCase();
  if (normalized.includes("tray")) return "tray";
  if (normalized.includes("vessel")) return "vase";
  if (normalized.includes("jar")) return "jar";
  if (normalized.includes("storage")) return "organizer";
  if (normalized.includes("lighting")) return "lamp";
  if (normalized.includes("decor")) return "decor accent";
  return "";
}

function subjectFromTitle(title: string | undefined): string {
  const normalized = String(title || "").toLowerCase();
  const subjects: Array<[string, string]> = [
    ["bookends", "bookends"],
    ["jar", "jar"],
    ["vial", "vial"],
    ["tray", "tray"],
    ["vase", "vase"],
    ["hook", "hook"],
    ["bookend", "bookend"],
    ["lamp", "lamp"],
    ["bag", "storage bag"],
    ["box", "storage box"],
    ["bowl", "bowl"],
    ["holder", "holder"],
    ["rack", "rack"],
    ["basket", "basket"],
    ["pillow", "pillow cover"],
    ["runner", "table runner"],
    ["cloth", "textile accent"],
    ["case", "storage case"],
    ["organizer", "organizer"],
    ["dish", "dish"],
    ["plate", "plate"]
  ];

  return subjects.find(([keyword]) => normalized.includes(keyword))?.[1] || "home accent";
}

function keywordFromTitle(title: string | undefined, keywords: string[]): string {
  const normalized = String(title || "").toLowerCase();
  return keywords.find((keyword) => normalized.includes(keyword)) || "";
}

function capitalize(value: string): string {
  return value.replace(/^\w/, (letter) => letter.toUpperCase());
}

function slugFromTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 96) || "home-accent";
}
