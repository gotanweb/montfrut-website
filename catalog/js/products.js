/* CAT-PROD-001 — Approved development catalog; commercial review pending.
 * Stable product IDs 101–112 never reuse the retired demonstration IDs 1–10.
 * Variant groups: required, single; option adjustments are nonnegative USD.
 * flavors is optional: additional filter membership; flavor remains the primary value.
 * All photographs are existing, illustrative placeholders, not approved for publication.
 * Ingredient lists, finished-product allergens and cross-contact need verification.
 * Empty allergyTags means not yet verified, never allergen-free.
 * ID 110: the provisional white-chocolate name requires commercial verification.
 * ID 108: bourbon describes a flavor; its flavoring type is unconfirmed.
 * Best Seller and Special Collection assignments require Montfrut approval.
 */
const catalogTaxonomy = {
  "categories": [
    {
      "value": "Chocolate Bars",
      "label": {
        "es": "Barras de chocolate",
        "en": "Chocolate Bars"
      }
    },
    {
      "value": "Chocolate Bonbons",
      "label": {
        "es": "Bombones de chocolate",
        "en": "Chocolate Bonbons"
      }
    },
    {
      "value": "Chocolate Hearts",
      "label": {
        "es": "Corazones de chocolate",
        "en": "Chocolate Hearts"
      }
    },
    {
      "value": "Chocolate Cups",
      "label": {
        "es": "Vasitos de chocolate",
        "en": "Chocolate Cups"
      }
    },
    {
      "value": "Mendiants",
      "label": {
        "es": "Mendiants",
        "en": "Mendiants"
      }
    }
  ],
  "flavors": [
    {
      "value": "Dubai",
      "label": {
        "es": "Dubai",
        "en": "Dubai"
      }
    },
    {
      "value": "Dark Chocolate",
      "label": {
        "es": "Chocolate amargo",
        "en": "Dark Chocolate"
      }
    },
    {
      "value": "White Chocolate",
      "label": {
        "es": "Chocolate blanco",
        "en": "White Chocolate"
      }
    },
    {
      "value": "Strawberry",
      "label": {
        "es": "Fresa",
        "en": "Strawberry"
      }
    },
    {
      "value": "Caramel",
      "label": {
        "es": "Caramelo",
        "en": "Caramel"
      }
    },
    {
      "value": "Nuts",
      "label": {
        "es": "Frutos secos",
        "en": "Nuts"
      }
    },
    {
      "value": "Dried Fruit",
      "label": {
        "es": "Frutas deshidratadas",
        "en": "Dried Fruit"
      }
    },
    {
      "value": "Blueberry",
      "label": {
        "es": "Arándanos",
        "en": "Blueberry"
      }
    },
    {
      "value": "Orange & Bourbon",
      "label": {
        "es": "Naranja y bourbon",
        "en": "Orange & Bourbon"
      }
    }
  ]
};

const products = [
  {
    "id": 101,
    "status": "available",
    "variants": [],
    "translations": {
      "es": {
        "name": "Barra Dubai Grande",
        "shortDescription": "Barra grande de chocolate amargo con relleno Dubai, ideal para disfrutar o compartir.",
        "longDescription": "Barra grande de chocolate amargo con relleno Dubai, ideal para disfrutar o compartir.",
        "ingredients": "La información completa de ingredientes y alérgenos de este producto está pendiente de revisión comercial. Consultá a Montfrut antes de elegirlo si tenés alergias o restricciones alimentarias.",
        "flavorNotes": [
          "Chocolate amargo",
          "Relleno Dubai"
        ]
      },
      "en": {
        "name": "Large Dubai Bar",
        "shortDescription": "Large dark chocolate bar with Dubai filling, ideal for enjoying or sharing.",
        "longDescription": "Large dark chocolate bar with Dubai filling, ideal for enjoying or sharing.",
        "ingredients": "Complete ingredient and allergen information for this product is pending commercial review. Please consult Montfrut before choosing it if you have food allergies or dietary restrictions.",
        "flavorNotes": [
          "Dark chocolate",
          "Dubai filling"
        ]
      }
    },
    "category": "Chocolate Bars",
    "flavor": "Dubai",
    "price": 24,
    "image": "assets/img/dark_chocolate_bar.png",
    "galleryImages": [
      "assets/img/dark_chocolate_bar.png",
      "assets/img/mendiant-trio-03.png",
      "assets/img/hazelnut_bonbons.png"
    ],
    "allergyTags": [],
    "isBestSeller": false,
    "isSpecialCollection": false
  },
  {
    "id": 102,
    "status": "available",
    "variants": [],
    "translations": {
      "es": {
        "name": "Mendiant Trio x6",
        "shortDescription": "Selección de seis mendiants en tres variedades, decorados con una combinación de frutas, almendras, semillas y sprinkles.",
        "longDescription": "La presentación fija incluye dos mendiants de fresa, dos de chocolate blanco y dos de chocolate amargo, decorados con almendras, frambuesas, semillas de calabaza y sprinkles. No incluye variantes seleccionables.",
        "ingredients": "La información completa de ingredientes y alérgenos de este producto está pendiente de revisión comercial. Consultá a Montfrut antes de elegirlo si tenés alergias o restricciones alimentarias.",
        "flavorNotes": [
          "Fresa",
          "Chocolate blanco",
          "Chocolate amargo"
        ]
      },
      "en": {
        "name": "Mendiant Trio x6",
        "shortDescription": "A selection of six mendiants in three varieties, decorated with a combination of fruit, almonds, seeds, and sprinkles.",
        "longDescription": "The fixed assortment includes two strawberry, two white chocolate, and two dark chocolate mendiants, decorated with almonds, raspberries, pumpkin seeds, and sprinkles. There are no selectable variants.",
        "ingredients": "Complete ingredient and allergen information for this product is pending commercial review. Please consult Montfrut before choosing it if you have food allergies or dietary restrictions.",
        "flavorNotes": [
          "Strawberry",
          "White chocolate",
          "Dark chocolate"
        ]
      }
    },
    "category": "Mendiants",
    "flavor": "Strawberry",
    "flavors": [
      "Strawberry",
      "White Chocolate",
      "Dark Chocolate"
    ],
    "price": 25,
    "image": "assets/img/mendiant-trio-01.png",
    "galleryImages": [
      "assets/img/mendiant-trio-01.png",
      "assets/img/mendiant-trio-03.png",
      "assets/img/mendiant-trio-04.png"
    ],
    "allergyTags": [],
    "isBestSeller": false,
    "isSpecialCollection": false
  },
  {
    "id": 103,
    "status": "available",
    "variants": [
      {
        "id": "presentation",
        "label": {
          "es": "Presentación",
          "en": "Presentation"
        },
        "required": true,
        "selection": "single",
        "options": [
          {
            "id": "pieces-6",
            "label": {
              "es": "6 unidades",
              "en": "6 pieces"
            },
            "priceAdjustment": 0,
            "available": true
          },
          {
            "id": "pieces-9",
            "label": {
              "es": "9 unidades",
              "en": "9 pieces"
            },
            "priceAdjustment": 10,
            "available": true
          },
          {
            "id": "pieces-12",
            "label": {
              "es": "12 unidades",
              "en": "12 pieces"
            },
            "priceAdjustment": 19,
            "available": true
          }
        ]
      }
    ],
    "translations": {
      "es": {
        "name": "Bombones Dubai",
        "shortDescription": "Bombones de chocolate amargo con relleno Dubai, disponibles en cajas de 6, 9 o 12 unidades.",
        "longDescription": "Bombones de chocolate amargo con relleno Dubai, disponibles en cajas de 6, 9 o 12 unidades.",
        "ingredients": "La información completa de ingredientes y alérgenos de este producto está pendiente de revisión comercial. Consultá a Montfrut antes de elegirlo si tenés alergias o restricciones alimentarias.",
        "flavorNotes": [
          "Chocolate amargo",
          "Relleno Dubai"
        ]
      },
      "en": {
        "name": "Dubai Bonbons",
        "shortDescription": "Dark chocolate bonbons with Dubai filling, available in boxes of 6, 9, or 12 pieces.",
        "longDescription": "Dark chocolate bonbons with Dubai filling, available in boxes of 6, 9, or 12 pieces.",
        "ingredients": "Complete ingredient and allergen information for this product is pending commercial review. Please consult Montfrut before choosing it if you have food allergies or dietary restrictions.",
        "flavorNotes": [
          "Dark chocolate",
          "Dubai filling"
        ]
      }
    },
    "category": "Chocolate Bonbons",
    "flavor": "Dubai",
    "price": 24,
    "image": "assets/img/hazelnut_bonbons.png",
    "galleryImages": [
      "assets/img/hazelnut_bonbons.png",
      "assets/img/pistachio_bonbons.png",
      "assets/img/classic_truffles.png"
    ],
    "allergyTags": [],
    "isBestSeller": false,
    "isSpecialCollection": false
  },
  {
    "id": 104,
    "status": "available",
    "variants": [
      {
        "id": "toppings",
        "label": {
          "es": "Toppings",
          "en": "Toppings"
        },
        "required": true,
        "selection": "single",
        "options": [
          {
            "id": "nuts",
            "label": {
              "es": "Frutos secos",
              "en": "Nuts"
            },
            "priceAdjustment": 0,
            "available": true
          },
          {
            "id": "dried-fruit",
            "label": {
              "es": "Frutas deshidratadas",
              "en": "Dried Fruit"
            },
            "priceAdjustment": 0,
            "available": true
          }
        ]
      }
    ],
    "translations": {
      "es": {
        "name": "Barras con frutos",
        "shortDescription": "Barras de chocolate con una selección de frutos. Elegí entre frutos secos o frutas deshidratadas.",
        "longDescription": "Barras de chocolate con una selección de frutos. Elegí entre frutos secos o frutas deshidratadas.",
        "ingredients": "La información completa de ingredientes y alérgenos de este producto está pendiente de revisión comercial. Consultá a Montfrut antes de elegirlo si tenés alergias o restricciones alimentarias.",
        "flavorNotes": [
          "Frutos secos o frutas deshidratadas"
        ]
      },
      "en": {
        "name": "Chocolate Bars with Toppings",
        "shortDescription": "Chocolate bars with your choice of nuts or dried fruit toppings.",
        "longDescription": "Chocolate bars with your choice of nuts or dried fruit toppings.",
        "ingredients": "Complete ingredient and allergen information for this product is pending commercial review. Please consult Montfrut before choosing it if you have food allergies or dietary restrictions.",
        "flavorNotes": [
          "Nuts or dried fruit"
        ]
      }
    },
    "category": "Chocolate Bars",
    "flavor": "Nuts",
    "flavors": [
      "Nuts",
      "Dried Fruit"
    ],
    "price": 15,
    "image": "assets/img/mendiant-trio-03.png",
    "galleryImages": [
      "assets/img/mendiant-trio-03.png",
      "assets/img/dark_chocolate_bar.png"
    ],
    "allergyTags": [],
    "isBestSeller": false,
    "isSpecialCollection": false
  },
  {
    "id": 105,
    "status": "available",
    "variants": [],
    "translations": {
      "es": {
        "name": "Barra Dubai Mediana",
        "shortDescription": "Barra de chocolate amargo de 30 g con relleno Dubai, en una presentación individual.",
        "longDescription": "Barra de chocolate amargo de 30 g con relleno Dubai, en una presentación individual.",
        "ingredients": "La información completa de ingredientes y alérgenos de este producto está pendiente de revisión comercial. Consultá a Montfrut antes de elegirlo si tenés alergias o restricciones alimentarias.",
        "flavorNotes": [
          "Chocolate amargo",
          "Relleno Dubai"
        ]
      },
      "en": {
        "name": "Medium Dubai Bar",
        "shortDescription": "A 30 g dark chocolate bar with Dubai filling, in an individual presentation.",
        "longDescription": "A 30 g dark chocolate bar with Dubai filling, in an individual presentation.",
        "ingredients": "Complete ingredient and allergen information for this product is pending commercial review. Please consult Montfrut before choosing it if you have food allergies or dietary restrictions.",
        "flavorNotes": [
          "Dark chocolate",
          "Dubai filling"
        ]
      }
    },
    "category": "Chocolate Bars",
    "flavor": "Dubai",
    "price": 16,
    "image": "assets/img/dark_chocolate_bar.png",
    "galleryImages": [
      "assets/img/dark_chocolate_bar.png",
      "assets/img/hazelnut_bonbons.png"
    ],
    "allergyTags": [],
    "isBestSeller": false,
    "isSpecialCollection": false
  },
  {
    "id": 106,
    "status": "available",
    "variants": [
      {
        "id": "filling",
        "label": {
          "es": "Sabor/relleno",
          "en": "Flavor/filling"
        },
        "required": true,
        "selection": "single",
        "options": [
          {
            "id": "strawberry",
            "label": {
              "es": "Fresa",
              "en": "Strawberry"
            },
            "priceAdjustment": 0,
            "available": true
          },
          {
            "id": "dubai",
            "label": {
              "es": "Dubai",
              "en": "Dubai"
            },
            "priceAdjustment": 0,
            "available": true
          }
        ]
      }
    ],
    "translations": {
      "es": {
        "name": "Corazones 3D x4",
        "shortDescription": "Cuatro corazones tridimensionales. Elegí entre corazones sólidos con sabor a fresa o corazones de chocolate amargo con relleno Dubai.",
        "longDescription": "La presentación contiene cuatro corazones de una única variedad: sólidos con sabor a fresa o rellenos de Dubai con cobertura de chocolate amargo. No se mezclan variedades dentro de la presentación.",
        "ingredients": "La información completa de ingredientes y alérgenos de este producto está pendiente de revisión comercial. Consultá a Montfrut antes de elegirlo si tenés alergias o restricciones alimentarias.",
        "flavorNotes": [
          "Fresa o Dubai"
        ]
      },
      "en": {
        "name": "3D Hearts x4",
        "shortDescription": "Four 3D chocolate hearts. Choose solid strawberry-flavored hearts or dark chocolate hearts with Dubai filling.",
        "longDescription": "Each presentation contains four hearts of one variety: solid strawberry-flavored hearts or Dubai-filled hearts with a dark chocolate coating. Varieties cannot be mixed within the presentation.",
        "ingredients": "Complete ingredient and allergen information for this product is pending commercial review. Please consult Montfrut before choosing it if you have food allergies or dietary restrictions.",
        "flavorNotes": [
          "Strawberry or Dubai"
        ]
      }
    },
    "category": "Chocolate Hearts",
    "flavor": "Strawberry",
    "flavors": [
      "Strawberry",
      "Dubai"
    ],
    "price": 25,
    "image": "assets/img/mendiant-trio-02.png",
    "galleryImages": [
      "assets/img/mendiant-trio-02.png",
      "assets/img/pistachio_bonbons.png"
    ],
    "allergyTags": [],
    "isBestSeller": false,
    "isSpecialCollection": false
  },
  {
    "id": 107,
    "status": "available",
    "variants": [],
    "translations": {
      "es": {
        "name": "Vasito relleno Dubai",
        "shortDescription": "Vasito de chocolate amargo con relleno Dubai, en una presentación de 130 g.",
        "longDescription": "Vasito de chocolate amargo con relleno Dubai, en una presentación de 130 g.",
        "ingredients": "La información completa de ingredientes y alérgenos de este producto está pendiente de revisión comercial. Consultá a Montfrut antes de elegirlo si tenés alergias o restricciones alimentarias.",
        "flavorNotes": [
          "Chocolate amargo",
          "Relleno Dubai"
        ]
      },
      "en": {
        "name": "Dubai-Filled Chocolate Cup",
        "shortDescription": "A 130 g dark chocolate cup with Dubai filling.",
        "longDescription": "A 130 g dark chocolate cup with Dubai filling.",
        "ingredients": "Complete ingredient and allergen information for this product is pending commercial review. Please consult Montfrut before choosing it if you have food allergies or dietary restrictions.",
        "flavorNotes": [
          "Dark chocolate",
          "Dubai filling"
        ]
      }
    },
    "category": "Chocolate Cups",
    "flavor": "Dubai",
    "price": 14,
    "image": "assets/img/hazelnut_bonbons.png",
    "galleryImages": [
      "assets/img/hazelnut_bonbons.png"
    ],
    "allergyTags": [],
    "isBestSeller": false,
    "isSpecialCollection": false
  },
  {
    "id": 108,
    "status": "available",
    "variants": [
      {
        "id": "variety",
        "label": {
          "es": "Variedad",
          "en": "Variety"
        },
        "required": true,
        "selection": "single",
        "options": [
          {
            "id": "caramel",
            "label": {
              "es": "Chocolate caramelo",
              "en": "Caramel Chocolate"
            },
            "priceAdjustment": 0,
            "available": true
          },
          {
            "id": "dark-sea-salt",
            "label": {
              "es": "Chocolate amargo y sal marina",
              "en": "Dark Chocolate & Sea Salt"
            },
            "priceAdjustment": 0,
            "available": true
          },
          {
            "id": "white-blueberry",
            "label": {
              "es": "Chocolate blanco y arándanos",
              "en": "White Chocolate & Blueberry"
            },
            "priceAdjustment": 0,
            "available": true
          },
          {
            "id": "dark-orange-bourbon",
            "label": {
              "es": "Chocolate amargo, naranja y bourbon",
              "en": "Dark Chocolate, Orange & Bourbon"
            },
            "priceAdjustment": 0,
            "available": true
          }
        ]
      }
    ],
    "translations": {
      "es": {
        "name": "Mendiants x6",
        "shortDescription": "Seis mendiants de una única variedad a elección, combinando chocolate y toppings seleccionados.",
        "longDescription": "La caja contiene seis unidades iguales. Chocolate caramelo o chocolate amargo y sal marina: con semillas de calabaza, almendras y sprinkles. Chocolate blanco y arándanos: con arándanos deshidratados, semillas de calabaza y sprinkles. Chocolate amargo, naranja y bourbon: con sabor a naranja y bourbon, decorado con naranja confitada. No se combinan variedades.",
        "ingredients": "La información completa de ingredientes y alérgenos de este producto está pendiente de revisión comercial. Consultá a Montfrut antes de elegirlo si tenés alergias o restricciones alimentarias.",
        "flavorNotes": [
          "Caramelo",
          "Chocolate amargo y sal marina",
          "Chocolate blanco y arándanos",
          "Naranja y bourbon"
        ]
      },
      "en": {
        "name": "Mendiants x6",
        "shortDescription": "Six mendiants in one variety of your choice, combining chocolate with selected toppings.",
        "longDescription": "Each box contains six pieces of the same variety. Caramel chocolate or dark chocolate and sea salt: with pumpkin seeds, almonds, and sprinkles. White chocolate and blueberry: with dried blueberries, pumpkin seeds, and sprinkles. Dark chocolate, orange, and bourbon: with orange and bourbon flavor, decorated with candied orange. Varieties cannot be combined.",
        "ingredients": "Complete ingredient and allergen information for this product is pending commercial review. Please consult Montfrut before choosing it if you have food allergies or dietary restrictions.",
        "flavorNotes": [
          "Caramel",
          "Dark chocolate and sea salt",
          "White chocolate and blueberry",
          "Orange and bourbon"
        ]
      }
    },
    "category": "Mendiants",
    "flavor": "Caramel",
    "flavors": [
      "Caramel",
      "Dark Chocolate",
      "White Chocolate",
      "Blueberry",
      "Orange & Bourbon"
    ],
    "price": 25,
    "image": "assets/img/mendiant-trio-03.png",
    "galleryImages": [
      "assets/img/mendiant-trio-03.png",
      "assets/img/mendiant-trio-02.png",
      "assets/img/mendiant-trio-04.png"
    ],
    "allergyTags": [],
    "isBestSeller": false,
    "isSpecialCollection": false
  },
  {
    "id": 109,
    "status": "available",
    "variants": [],
    "translations": {
      "es": {
        "name": "Barra Dubai Cuadrada",
        "shortDescription": "Barra cuadrada de chocolate amargo con relleno Dubai.",
        "longDescription": "Barra cuadrada de chocolate amargo con relleno Dubai.",
        "ingredients": "La información completa de ingredientes y alérgenos de este producto está pendiente de revisión comercial. Consultá a Montfrut antes de elegirlo si tenés alergias o restricciones alimentarias.",
        "flavorNotes": [
          "Chocolate amargo",
          "Relleno Dubai"
        ]
      },
      "en": {
        "name": "Square Dubai Bar",
        "shortDescription": "Square dark chocolate bar with Dubai filling.",
        "longDescription": "Square dark chocolate bar with Dubai filling.",
        "ingredients": "Complete ingredient and allergen information for this product is pending commercial review. Please consult Montfrut before choosing it if you have food allergies or dietary restrictions.",
        "flavorNotes": [
          "Dark chocolate",
          "Dubai filling"
        ]
      }
    },
    "category": "Chocolate Bars",
    "flavor": "Dubai",
    "price": 22,
    "image": "assets/img/dark_chocolate_bar.png",
    "galleryImages": [
      "assets/img/dark_chocolate_bar.png",
      "assets/img/pistachio_bonbons.png"
    ],
    "allergyTags": [],
    "isBestSeller": false,
    "isSpecialCollection": false
  },
  {
    "id": 110,
    "status": "available",
    "variants": [],
    "translations": {
      "es": {
        "name": "Barra 3D de Chocolate Blanco y Fresa",
        "shortDescription": "Barra sólida blanca decorada con corazones 3D de chocolate blanco y fresa.",
        "longDescription": "Base sólida de cobertura blanca, decorada con corazones tridimensionales de cobertura blanca con fresas liofilizadas molidas e incorporadas a la mezcla.",
        "ingredients": "La información completa de ingredientes y alérgenos de este producto está pendiente de revisión comercial. Consultá a Montfrut antes de elegirlo si tenés alergias o restricciones alimentarias.",
        "flavorNotes": [
          "Cobertura blanca",
          "Fresa"
        ]
      },
      "en": {
        "name": "White Chocolate & Strawberry 3D Bar",
        "shortDescription": "Solid white chocolate-style bar decorated with raised strawberry-flavored white chocolate hearts.",
        "longDescription": "A solid white confectionery coating base, decorated with three-dimensional white coating hearts with ground freeze-dried strawberries incorporated into the mixture.",
        "ingredients": "Complete ingredient and allergen information for this product is pending commercial review. Please consult Montfrut before choosing it if you have food allergies or dietary restrictions.",
        "flavorNotes": [
          "White coating",
          "Strawberry"
        ]
      }
    },
    "category": "Chocolate Bars",
    "flavor": "White Chocolate",
    "flavors": [
      "White Chocolate",
      "Strawberry"
    ],
    "price": 20,
    "image": "assets/img/mendiant-trio-04.png",
    "galleryImages": [
      "assets/img/mendiant-trio-04.png",
      "assets/img/mendiant-trio-02.png"
    ],
    "allergyTags": [],
    "isBestSeller": false,
    "isSpecialCollection": false
  },
  {
    "id": 111,
    "status": "available",
    "variants": [],
    "translations": {
      "es": {
        "name": "Barra Corazón Dubai",
        "shortDescription": "Barra de chocolate amargo con forma de corazón y relleno Dubai.",
        "longDescription": "Barra de chocolate amargo con forma de corazón y relleno Dubai.",
        "ingredients": "La información completa de ingredientes y alérgenos de este producto está pendiente de revisión comercial. Consultá a Montfrut antes de elegirlo si tenés alergias o restricciones alimentarias.",
        "flavorNotes": [
          "Chocolate amargo",
          "Relleno Dubai"
        ]
      },
      "en": {
        "name": "Heart-Shaped Dubai Bar",
        "shortDescription": "Heart-shaped dark chocolate bar with Dubai filling.",
        "longDescription": "Heart-shaped dark chocolate bar with Dubai filling.",
        "ingredients": "Complete ingredient and allergen information for this product is pending commercial review. Please consult Montfrut before choosing it if you have food allergies or dietary restrictions.",
        "flavorNotes": [
          "Dark chocolate",
          "Dubai filling"
        ]
      }
    },
    "category": "Chocolate Bars",
    "flavor": "Dubai",
    "price": 24,
    "image": "assets/img/pistachio_bonbons.png",
    "galleryImages": [
      "assets/img/pistachio_bonbons.png",
      "assets/img/dark_chocolate_bar.png"
    ],
    "allergyTags": [],
    "isBestSeller": false,
    "isSpecialCollection": false
  },
  {
    "id": 112,
    "status": "available",
    "variants": [],
    "translations": {
      "es": {
        "name": "Barra con Diseño 3D de Chocolate Amargo",
        "shortDescription": "Barra sólida de chocolate amargo decorada con diseños tridimensionales en relieve.",
        "longDescription": "Barra sólida de chocolate amargo decorada con diseños tridimensionales en relieve.",
        "ingredients": "La información completa de ingredientes y alérgenos de este producto está pendiente de revisión comercial. Consultá a Montfrut antes de elegirlo si tenés alergias o restricciones alimentarias.",
        "flavorNotes": [
          "Chocolate amargo"
        ]
      },
      "en": {
        "name": "Dark Chocolate Bar with 3D Design",
        "shortDescription": "Solid dark chocolate bar decorated with raised three-dimensional designs.",
        "longDescription": "Solid dark chocolate bar decorated with raised three-dimensional designs.",
        "ingredients": "Complete ingredient and allergen information for this product is pending commercial review. Please consult Montfrut before choosing it if you have food allergies or dietary restrictions.",
        "flavorNotes": [
          "Dark chocolate"
        ]
      }
    },
    "category": "Chocolate Bars",
    "flavor": "Dark Chocolate",
    "price": 20,
    "image": "assets/img/dark_chocolate_bar.png",
    "galleryImages": [
      "assets/img/dark_chocolate_bar.png",
      "assets/img/classic_truffles.png"
    ],
    "allergyTags": [],
    "isBestSeller": false,
    "isSpecialCollection": false
  }
];
