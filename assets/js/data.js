/* ==========================================================================
   Ladies Emporium — Fictional Boutique Showcase Catalog & Content Data
   ========================================================================== */

window.LE_DATA = {
  categories: [
    {
      slug: "sarees",
      name: "Sarees",
      subtitle: "Banarasi, Organza & Silk Drapes",
      image: "assets/images/Woman_wearing_silk_saree_01.png",
      url: "sarees.html"
    },
    {
      slug: "kurtis",
      name: "Kurtis",
      subtitle: "Chikankari, Anarkali & Everyday",
      image: "assets/images/Woman_wearing_Anarkali_kurti.png",
      url: "kurtis.html"
    },
    {
      slug: "salwar-suits",
      name: "Salwar Suits",
      subtitle: "Palazzo, Sharara & Festive Sets",
      image: "assets/images/Model_wearing_silk_salwar_suit.png",
      url: "salwar-suits.html"
    },
    {
      slug: "dress-materials",
      name: "Dress Materials",
      subtitle: "Unstitched Silk & Cotton Suits",
      image: "assets/images/Folded_textile_sets_on_pedestal.png",
      url: "dress-materials.html"
    },
    {
      slug: "western-wear",
      name: "Western Wear",
      subtitle: "Midi Dresses, Co-ords & Silhouettes",
      image: "assets/images/Woman_wearing_pink_dress.png",
      url: "western-wear.html"
    },
    {
      slug: "lehengas",
      name: "Lehengas",
      subtitle: "Wedding, Sangeet & Trousseau",
      image: "assets/images/Woman_wearing_embroidered_silk.png",
      url: "lehengas.html"
    },
    {
      slug: "tops-tunics",
      name: "Tops and Tunics",
      subtitle: "Breezy Blouses & Fusion Tunics",
      image: "assets/images/Woman_wearing_embroidered_tunic.png",
      url: "shop.html?category=tops-tunics"
    },
    {
      slug: "dupattas",
      name: "Dupattas",
      subtitle: "Zari, Phulkari & Sheer Organza",
      image: "assets/images/Silk_dupatta_draped_over_kurta.png",
      url: "shop.html?category=dupattas"
    },
    {
      slug: "accessories",
      name: "Fashion Accessories",
      subtitle: "Potli Clutches, Jhumkas & Stoles",
      image: "assets/images/Embellished_velvet_bridal_potli_bag.png",
      url: "accessories.html"
    }
  ],

  colours: [
    { name: "Dusty Rose", hex: "#A65F72" },
    { name: "Slate Blue", hex: "#52677F" },
    { name: "Blush Pink", hex: "#E8C6C8" },
    { name: "Ivory Cream", hex: "#F3ECE8" },
    { name: "Deep Plum", hex: "#302D35" },
    { name: "Sage Olive", hex: "#7C8C7E" },
    { name: "Champagne Gold", hex: "#C8A97E" }
  ],

  products: [
    {
      id: "le-sar-01",
      name: "Aanya Zari Woven Katan Silk Saree",
      category: "sarees",
      categoryLabel: "Sarees",
      collection: "Wedding Wear",
      badgeText: "Signature Piece",
      enquiryNote: "Details & Custom Drape Styling on Enquiry",
      sizes: ["Free Size"],
      colours: ["Dusty Rose", "Champagne Gold"],
      image: "assets/images/Woman_wearing_Katan_silk_saree.png",
      gallery: [
        "assets/images/Woman_wearing_Katan_silk_saree.png",
        "assets/images/Woman_wearing_silk_saree_01.png",
        "assets/images/Woman_wearing_silk_saree.png",
        "assets/images/Women_posing_in_ethnic_wear.png"
      ],
      popularity: 98,
      isNewArrival: true,
      isFeatured: true,
      fabric: "Soft Art Katan Silk with antique zari pallu",
      care: "Dry clean only. Store wrapped in breathable muslin.",
      description: "A luminous Dusty Rose woven saree accented with delicate floral zari motifs along the border and a contrasting unstitched blouse piece."
    },
    {
      id: "le-kur-01",
      name: "Meher Lucknowi Chikankari Straight Kurti",
      category: "kurtis",
      categoryLabel: "Kurtis",
      collection: "Everyday Elegance",
      badgeText: "New Season",
      enquiryNote: "Available in Multiple Colours & Sizes",
      sizes: ["XS", "S", "M", "L", "XL", "XXL"],
      colours: ["Slate Blue", "Ivory Cream"],
      image: "assets/images/Woman_wearing_cotton_kurti_portrait.png",
      gallery: [
        "assets/images/Woman_wearing_cotton_kurti_portrait.png",
        "assets/images/Woman_wearing_Anarkali_kurti.png",
        "assets/images/Woman_walking_on_terrace.png",
        "assets/images/Woman_wearing_palazzo_kurta_set.png"
      ],
      popularity: 95,
      isNewArrival: true,
      isFeatured: true,
      fabric: "100% Breathable Mul Cotton with tonal threadwork",
      care: "Gentle cold hand wash separately.",
      description: "Effortless everyday elegance tailored in soft Slate Blue cotton with subtle floral embroidery along the yoke and cuffs."
    },
    {
      id: "le-wes-01",
      name: "Soraia Pleated Midi Wrap Dress",
      category: "western-wear",
      categoryLabel: "Western Wear",
      collection: "Casual Fashion",
      badgeText: "Lookbook Pick",
      enquiryNote: "Custom Fit Alterations Available on Enquiry",
      sizes: ["XS", "S", "M", "L", "XL"],
      colours: ["Slate Blue", "Dusty Rose"],
      image: "assets/images/Woman_wearing_pleated_dress.png",
      gallery: [
        "assets/images/Woman_wearing_pleated_dress.png",
        "assets/images/Woman_wearing_pink_dress.png",
        "assets/images/Woman_seated_in_minimalist_studio.png",
        "assets/images/Woman_wearing_embroidered_tunic.png"
      ],
      popularity: 92,
      isNewArrival: true,
      isFeatured: true,
      fabric: "Lightweight Georgette Crepe with soft lining",
      care: "Machine wash gentle cycle in cold water.",
      description: "Flattering A-line midi silhouette with soft knife pleats, flutter sleeves, and a detachable waist tie for desk-to-dinner poise."
    },
    {
      id: "le-sal-01",
      name: "Noor Mirror-Work Chanderi Salwar Suit",
      category: "salwar-suits",
      categoryLabel: "Salwar Suits",
      collection: "Festive Collection",
      badgeText: "Festive Edit",
      enquiryNote: "Includes Organza Dupatta • Enquire for Availability",
      sizes: ["S", "M", "L", "XL", "XXL"],
      colours: ["Dusty Rose", "Blush Pink"],
      image: "assets/images/Model_wearing_silk_salwar_suit.png",
      gallery: [
        "assets/images/Model_wearing_silk_salwar_suit.png",
        "assets/images/Woman_wearing_silk_salwar_suit.png",
        "assets/images/Women_posing_in_ethnic_wear.png",
        "assets/images/Silk_dupatta_draped_over_kurta.png"
      ],
      popularity: 90,
      isNewArrival: true,
      isFeatured: true,
      fabric: "Chanderi Silk Blend kurta with santoon trouser & organza dupatta",
      care: "Dry clean recommended.",
      description: "Three-piece festive ensemble featuring delicate faux-mirror yokes, scalloped organza dupatta, and relaxed tapered pants."
    },
    {
      id: "le-leh-01",
      name: "Zoya Sequin Embroidered Reception Lehenga",
      category: "lehengas",
      categoryLabel: "Lehengas",
      collection: "Wedding Wear",
      badgeText: "Trousseau Edit",
      enquiryNote: "Made-to-Measure Consultations on Enquiry",
      sizes: ["S", "M", "L", "XL"],
      colours: ["Dusty Rose", "Deep Plum"],
      image: "assets/images/Woman_wearing_embroidered_silk.png",
      gallery: [
        "assets/images/Woman_wearing_embroidered_silk.png",
        "assets/images/Woman_wearing_embroidered_lehenga.png",
        "assets/images/Model_twirling_in_floral_lehenga.png",
        "assets/images/Woman_wearing_velvet_sharara.png"
      ],
      popularity: 94,
      isNewArrival: true,
      isFeatured: true,
      fabric: "Raw Silk Blend with tonal resham and micro-sequin work",
      care: "Specialist dry clean only.",
      description: "A sweeping semi-stitched flared lehenga paired with a tailored sweetheart blouse and sheer net dupatta for sangeet and wedding nights."
    },
    {
      id: "le-dm-01",
      name: "Tara Handblock Cotton Dress Material Set",
      category: "dress-materials",
      categoryLabel: "Dress Materials",
      collection: "Everyday Elegance",
      badgeText: "Artisan Weave",
      enquiryNote: "Unstitched 3-Piece Set • Enquire for Yardage",
      sizes: ["Free Size"],
      colours: ["Slate Blue", "Ivory Cream"],
      image: "assets/images/Folded_textile_sets_on_pedestal.png",
      gallery: [
        "assets/images/Folded_textile_sets_on_pedestal.png",
        "assets/images/Silk_dupatta_draped_over_kurta.png",
        "assets/images/Women_posing_in_ethnic_wear.png",
        "assets/images/Woman_walking_on_terrace.png"
      ],
      popularity: 84,
      isNewArrival: true,
      isFeatured: false,
      fabric: "2.5m Printed Cotton Top, 2.5m Solid Bottom, 2.25m Malmal Dupatta",
      care: "Hand wash cold with mild detergent.",
      description: "Tailor it your way—an airy unstitched cotton three-piece fabric set featuring artisan slate-blue botanical prints."
    },
    {
      id: "le-top-01",
      name: "Ira Embroidered Peplum Fusion Tunic",
      category: "tops-tunics",
      categoryLabel: "Tops and Tunics",
      collection: "Casual Fashion",
      badgeText: "New Arrival",
      enquiryNote: "Boutique Showcase • Enquire for Details",
      sizes: ["XS", "S", "M", "L", "XL"],
      colours: ["Blush Pink", "Ivory Cream"],
      image: "assets/images/Woman_wearing_embroidered_tunic.png",
      gallery: [
        "assets/images/Woman_wearing_embroidered_tunic.png",
        "assets/images/Woman_wearing_pleated_dress.png",
        "assets/images/Woman_seated_in_minimalist_studio.png",
        "assets/images/Woman_walking_on_terrace.png"
      ],
      popularity: 82,
      isNewArrival: true,
      isFeatured: false,
      fabric: "Viscose Slub Linen",
      care: "Machine wash gentle.",
      description: "A modern blush tunic with gathered waist detailing and delicate thread motifs—pairs effortlessly with denim or culottes."
    },
    {
      id: "le-acc-01",
      name: "Ruhani Pearl & Zari Bridal Potli Bag",
      category: "accessories",
      categoryLabel: "Fashion Accessories",
      collection: "Festive Collection",
      badgeText: "Handcrafted",
      enquiryNote: "Gift & Trousseau Packaging on Enquiry",
      sizes: ["Free Size"],
      colours: ["Dusty Rose", "Champagne Gold"],
      image: "assets/images/Embellished_velvet_bridal_potli_bag.png",
      gallery: [
        "assets/images/Embellished_velvet_bridal_potli_bag.png",
        "assets/images/Fashion_accessories_displayed.png",
        "assets/images/Woman_wearing_embroidered_lehenga.png",
        "assets/images/Woman_wearing_silk_salwar_suit.png"
      ],
      popularity: 88,
      isNewArrival: true,
      isFeatured: true,
      fabric: "Velvet & Silk Satin with faux pearl drawstring",
      care: "Spot clean with dry soft cloth.",
      description: "Hand-finished festive potli clutch adorned with pearl tassels and subtle metallic embroidery to elevate ethnic outfits."
    },
    {
      id: "le-sar-02",
      name: "Kavya Floral Organza Pearl Saree",
      category: "sarees",
      categoryLabel: "Sarees",
      collection: "Festive Collection",
      badgeText: "Featured Drape",
      enquiryNote: "Blouse Tailoring Support on Enquiry",
      sizes: ["Free Size"],
      colours: ["Blush Pink", "Ivory Cream"],
      image: "assets/images/Woman_wearing_silk_saree_01.png",
      gallery: [
        "assets/images/Woman_wearing_silk_saree_01.png",
        "assets/images/Woman_wearing_Katan_silk_saree.png",
        "assets/images/Woman_wearing_silk_saree.png",
        "assets/images/Silk_dupatta_draped_over_kurta.png"
      ],
      popularity: 87,
      isNewArrival: false,
      isFeatured: true,
      fabric: "Featherlight Silk Organza with scalloped pearl border",
      care: "Dry clean only.",
      description: "Dreamy pastel organza saree featuring subtle digital botanicals and dainty hand-tacked pearl edging."
    },
    {
      id: "le-sar-03",
      name: "Vani Slate Blue Linen Zari Saree",
      category: "sarees",
      categoryLabel: "Sarees",
      collection: "Everyday Elegance",
      badgeText: "Daywear Drape",
      enquiryNote: "Enquire for Shade & Border Options",
      sizes: ["Free Size"],
      colours: ["Slate Blue", "Champagne Gold"],
      image: "assets/images/Woman_wearing_silk_saree_01.png",
      gallery: [
        "assets/images/Woman_wearing_silk_saree_01.png",
        "assets/images/Women_posing_in_ethnic_wear.png",
        "assets/images/Woman_wearing_Katan_silk_saree.png",
        "assets/images/Woman_wearing_silk_saree.png"
      ],
      popularity: 81,
      isNewArrival: false,
      isFeatured: false,
      fabric: "Pure Linen Cotton Blend with silver-gold temple border",
      care: "Dry clean or gentle cold wash.",
      description: "Crisp yet fluid linen-blend saree in signature Slate Blue for refined daytime events and cultural gatherings."
    },
    {
      id: "le-kur-02",
      name: "Anaya Flared Anarkali Festive Kurti",
      category: "kurtis",
      categoryLabel: "Kurtis",
      collection: "Festive Collection",
      badgeText: "Festive Pick",
      enquiryNote: "Available with Matching Dupatta on Enquiry",
      sizes: ["S", "M", "L", "XL", "XXL"],
      colours: ["Dusty Rose", "Champagne Gold"],
      image: "assets/images/Woman_wearing_Anarkali_kurti.png",
      gallery: [
        "assets/images/Woman_wearing_Anarkali_kurti.png",
        "assets/images/Woman_wearing_cotton_kurti_portrait.png",
        "assets/images/Woman_wearing_silk_salwar_suit.png",
        "assets/images/Woman_wearing_velvet_sharara.png"
      ],
      popularity: 86,
      isNewArrival: false,
      isFeatured: true,
      fabric: "Rayon Silk with gota-patti hem",
      care: "Dry clean or gentle hand wash.",
      description: "Graceful calf-length flared Anarkali kurti finished with delicate gota lace around the neckline and sleeves."
    },
    {
      id: "le-kur-03",
      name: "Diya Indigo & Rose A-Line Cotton Kurti",
      category: "kurtis",
      categoryLabel: "Kurtis",
      collection: "Casual Fashion",
      badgeText: "Everyday Edit",
      enquiryNote: "Enquire for Size Chart & Availability",
      sizes: ["XS", "S", "M", "L", "XL"],
      colours: ["Slate Blue", "Dusty Rose"],
      image: "assets/images/Woman_wearing_cotton_kurti_portrait.png",
      gallery: [
        "assets/images/Woman_wearing_cotton_kurti_portrait.png",
        "assets/images/Woman_walking_on_terrace.png",
        "assets/images/Woman_wearing_Anarkali_kurti.png",
        "assets/images/Woman_wearing_embroidered_tunic.png"
      ],
      popularity: 79,
      isNewArrival: false,
      isFeatured: false,
      fabric: "Combed Cambric Cotton",
      care: "Machine wash cold.",
      description: "Easy-breezy A-line everyday kurti with side pockets and contrasting piping detail."
    },
    {
      id: "le-sal-02",
      name: "Rhea Silk Palazzo Kurta Set",
      category: "salwar-suits",
      categoryLabel: "Salwar Suits",
      collection: "Everyday Elegance",
      badgeText: "Boutique Edit",
      enquiryNote: "Custom Length Options on Enquiry",
      sizes: ["S", "M", "L", "XL"],
      colours: ["Slate Blue", "Blush Pink"],
      image: "assets/images/Woman_wearing_palazzo_kurta_set.png",
      gallery: [
        "assets/images/Woman_wearing_palazzo_kurta_set.png",
        "assets/images/Model_wearing_silk_salwar_suit.png",
        "assets/images/Women_posing_in_ethnic_wear.png",
        "assets/images/Silk_dupatta_draped_over_kurta.png"
      ],
      popularity: 83,
      isNewArrival: false,
      isFeatured: false,
      fabric: "Modal Satin Silk with printed chiffon dupatta",
      care: "Dry clean only.",
      description: "Fluid wide-leg palazzo suit set in Slate Blue with pintuck detailing and a feather-soft drape."
    },
    {
      id: "le-sal-03",
      name: "Sana Velvet Zardozi Sharara Ensemble",
      category: "salwar-suits",
      categoryLabel: "Salwar Suits",
      collection: "Wedding Wear",
      badgeText: "Evening Luxe",
      enquiryNote: "Bridal & Festive Styling on Enquiry",
      sizes: ["S", "M", "L", "XL"],
      colours: ["Deep Plum", "Dusty Rose"],
      image: "assets/images/Woman_wearing_velvet_sharara.png",
      gallery: [
        "assets/images/Woman_wearing_velvet_sharara.png",
        "assets/images/Woman_wearing_embroidered_lehenga.png",
        "assets/images/Model_wearing_silk_salwar_suit.png",
        "assets/images/Woman_wearing_silk_salwar_suit.png"
      ],
      popularity: 89,
      isNewArrival: false,
      isFeatured: true,
      fabric: "Micro Silk Velvet with flared georgette sharara",
      care: "Dry clean only.",
      description: "Regal festive sharara suit crafted with intricate metallic thread accents for evening receptions and celebrations."
    },
    {
      id: "le-dm-02",
      name: "Nandini Banarasi Silk Brocade Unstitched Suit",
      category: "dress-materials",
      categoryLabel: "Dress Materials",
      collection: "Festive Collection",
      badgeText: "Heritage Brocade",
      enquiryNote: "Unstitched Fabric Set • Enquire for Details",
      sizes: ["Free Size"],
      colours: ["Dusty Rose", "Champagne Gold"],
      image: "assets/images/Folded_textile_sets_on_pedestal.png",
      gallery: [
        "assets/images/Folded_textile_sets_on_pedestal.png",
        "assets/images/Woman_wearing_silk_salwar_suit.png",
        "assets/images/Silk_dupatta_draped_over_kurta.png",
        "assets/images/Woman_wearing_Katan_silk_saree.png"
      ],
      popularity: 80,
      isNewArrival: false,
      isFeatured: false,
      fabric: "Banarasi Silk Blend fabric set with jacquard dupatta",
      care: "Dry clean only.",
      description: "Lustrous unstitched brocade dress material featuring woven floral buttis for custom-tailored festive suits."
    },
    {
      id: "le-wes-02",
      name: "Clara Tailored Linen Co-ord Set",
      category: "western-wear",
      categoryLabel: "Western Wear",
      collection: "Everyday Elegance",
      badgeText: "Modern Tailoring",
      enquiryNote: "Available as Separates or Co-ord on Enquiry",
      sizes: ["XS", "S", "M", "L", "XL"],
      colours: ["Ivory Cream", "Sage Olive"],
      image: "assets/images/Woman_wearing_pleated_dress.png",
      gallery: [
        "assets/images/Woman_seated_in_minimalist_studio.png",
        "assets/images/Woman_wearing_pleated_dress.png",
        "assets/images/Woman_wearing_pink_dress.png",
        "assets/images/Woman_wearing_embroidered_tunic.png"
      ],
      popularity: 85,
      isNewArrival: false,
      isFeatured: true,
      fabric: "Breathable European-style Linen Viscose",
      care: "Gentle cold machine wash.",
      description: "Relaxed tailored blazer-vest and high-waist wide trousers designed for effortless polished travel and brunch looks."
    },
    {
      id: "le-wes-03",
      name: "Elena Satin Tiered Evening Maxi Dress",
      category: "western-wear",
      categoryLabel: "Western Wear",
      collection: "Festive Collection",
      badgeText: "Soirée Edit",
      enquiryNote: "Enquire for Shade & Sizing Details",
      sizes: ["XS", "S", "M", "L"],
      colours: ["Dusty Rose", "Deep Plum"],
      image: "assets/images/Woman_wearing_pink_dress.png",
      gallery: [
        "assets/images/Woman_wearing_pink_dress.png",
        "assets/images/Woman_seated_in_minimalist_studio.png",
        "assets/images/Woman_wearing_pleated_dress.png",
        "assets/images/Woman_wearing_velvet_sharara.png"
      ],
      popularity: 83,
      isNewArrival: false,
      isFeatured: false,
      fabric: "Silky Poly-Satin Crepe",
      care: "Hand wash cold or dry clean.",
      description: "Flowing tiered maxi dress in Dusty Rose satin with subtle balloon sleeves and gathered empire bodice."
    },
    {
      id: "le-leh-02",
      name: "Meera Pastel Organza Floral Lehenga",
      category: "lehengas",
      categoryLabel: "Lehengas",
      collection: "Festive Collection",
      badgeText: "Day Wedding",
      enquiryNote: "Custom Blouse & Dupatta Styling on Enquiry",
      sizes: ["S", "M", "L", "XL"],
      colours: ["Blush Pink", "Sage Olive"],
      image: "assets/images/Woman_wearing_embroidered_silk.png",
      gallery: [
        "assets/images/Model_twirling_in_floral_lehenga.png",
        "assets/images/Woman_wearing_embroidered_silk.png",
        "assets/images/Woman_wearing_embroidered_lehenga.png",
        "assets/images/Woman_wearing_embroidered_tunic.png"
      ],
      popularity: 88,
      isNewArrival: false,
      isFeatured: false,
      fabric: "Printed Organza over Satin Cancan lining",
      care: "Dry clean only.",
      description: "Airy daytime-wedding lehenga adorned with hand-painted floral motifs and an embroidered sweetheart choli."
    },
    {
      id: "le-top-02",
      name: "Maya Tie-Neck Georgette Blouse Top",
      category: "tops-tunics",
      categoryLabel: "Tops and Tunics",
      collection: "Everyday Elegance",
      badgeText: "Work & Brunch",
      enquiryNote: "Enquire for Available Sizes",
      sizes: ["XS", "S", "M", "L", "XL"],
      colours: ["Slate Blue", "Ivory Cream"],
      image: "assets/images/Woman_wearing_palazzo_kurta_set.png",
      gallery: [
        "assets/images/Woman_wearing_palazzo_kurta_set.png",
        "assets/images/Woman_seated_in_minimalist_studio.png",
        "assets/images/Woman_wearing_embroidered_tunic.png",
        "assets/images/Woman_walking_on_terrace.png"
      ],
      popularity: 76,
      isNewArrival: false,
      isFeatured: false,
      fabric: "Sheer-lined Georgette",
      care: "Machine wash cold gentle.",
      description: "Refined pussy-bow blouse with cuffed sleeves—tailored for office polish or weekend layering."
    },
    {
      id: "le-dup-01",
      name: "Suhana Zari Scalloped Organza Dupatta",
      category: "dupattas",
      categoryLabel: "Dupattas",
      collection: "Festive Collection",
      badgeText: "Finishing Accent",
      enquiryNote: "2.4m Drape • Enquire for Shade Matching",
      sizes: ["Free Size"],
      colours: ["Dusty Rose", "Champagne Gold"],
      image: "assets/images/Silk_dupatta_draped_over_kurta.png",
      gallery: [
        "assets/images/Silk_dupatta_draped_over_kurta.png",
        "assets/images/Model_wearing_silk_salwar_suit.png",
        "assets/images/Woman_wearing_silk_salwar_suit.png",
        "assets/images/Women_posing_in_ethnic_wear.png"
      ],
      popularity: 80,
      isNewArrival: false,
      isFeatured: false,
      fabric: "Pure Silk Organza (2.4 meters)",
      care: "Dry clean only.",
      description: "Translucent Dusty Rose organza dupatta framed with delicate zari scallop embroidery to elevate plain kurtas."
    },
    {
      id: "le-dup-02",
      name: "Alia Woven Bandhani Silk Stole Dupatta",
      category: "dupattas",
      categoryLabel: "Dupattas",
      collection: "Everyday Elegance",
      badgeText: "Artisan Stole",
      enquiryNote: "Enquire for Wholesale or Individual Pieces",
      sizes: ["Free Size"],
      colours: ["Slate Blue", "Blush Pink"],
      image: "assets/images/Silk_dupatta_draped_over_kurta.png",
      gallery: [
        "assets/images/Silk_dupatta_draped_over_kurta.png",
        "assets/images/Women_posing_in_ethnic_wear.png",
        "assets/images/Folded_textile_sets_on_pedestal.png",
        "assets/images/Woman_wearing_silk_saree_01.png"
      ],
      popularity: 74,
      isNewArrival: false,
      isFeatured: false,
      fabric: "Modal Silk Blend (2.3 meters)",
      care: "Dry clean recommended.",
      description: "Soft-drape Slate Blue modal silk dupatta finished with subtle tassel edging and timeless motifs."
    },
    {
      id: "le-acc-02",
      name: "Kaveri Kundan & Meenakari Chandbali Jhumkas",
      category: "accessories",
      categoryLabel: "Fashion Accessories",
      collection: "Wedding Wear",
      badgeText: "Statement Jewel",
      enquiryNote: "Curated Jewellery Showcase • Enquire Now",
      sizes: ["Free Size"],
      colours: ["Blush Pink", "Champagne Gold"],
      image: "assets/images/Embellished_velvet_bridal_potli_bag.png",
      gallery: [
        "assets/images/Fashion_accessories_displayed.png",
        "assets/images/Embellished_velvet_bridal_potli_bag.png",
        "assets/images/Woman_wearing_embroidered_lehenga.png",
        "assets/images/Woman_wearing_silk_salwar_suit.png"
      ],
      popularity: 91,
      isNewArrival: false,
      isFeatured: true,
      fabric: "Gold-plated brass alloy with faux pearls & kundan stones",
      care: "Keep away from perfume and moisture; store in zip pouch.",
      description: "Statement festive chandbali earrings crafted with blush enamel detailing and dainty pearl drops."
    }
  ],

  reviews: [
    {
      name: "Anjali Deshmukh",
      city: "Pune (Demo Testimonial)",
      item: "Aanya Zari Woven Saree",
      quote: "The Dusty Rose shade and woven pallu look effortlessly graceful. Sending an enquiry for custom blouse styling was quick and welcoming."
    },
    {
      name: "Roshni Nair",
      city: "Bengaluru (Demo Testimonial)",
      item: "Meher Chikankari Kurti",
      quote: "I loved browsing the lookbook by colour and size, saving my favourite pieces, and requesting full fabric details in one click."
    },
    {
      name: "Simran Kaur",
      city: "Chandigarh (Demo Testimonial)",
      item: "Soraia Pleated Midi Dress",
      quote: "The balance of traditional Indian weaves and contemporary western silhouettes makes Ladies Emporium such an inspiring showcase."
    }
  ],

  faqs: [
    {
      category: "Showcase & Enquiries",
      question: "How do I enquire about pricing, availability, or custom tailoring for a piece?",
      answer: "Simply click the 'Enquire Now' button on any product card, quick-preview modal, or product detail page. You can submit a quick detail enquiry form or connect directly via the WhatsApp chat icon."
    },
    {
      category: "Showcase & Enquiries",
      question: "Is Ladies Emporium an online checkout store or a fashion product showcase?",
      answer: "Ladies Emporium is a curated boutique showcase website designed to present our ethnic wear, western wear, and accessories collections with easy enquiry options for pricing, sizing, and styling appointments."
    },
    {
      category: "Sizing & Styling",
      question: "What sizes are showcased across Kurtis, Salwar Suits, and Western Wear?",
      answer: "Ready-to-wear kurtis, salwar suits, tops, and dresses are showcased in sizes XS through XXL. Sarees, unstitched dress materials, dupattas, and accessories are offered in Free Size."
    },
    {
      category: "Showcase & Enquiries",
      question: "Can I shortlist multiple outfits before sending an enquiry?",
      answer: "Yes! Click the heart icon on any piece to save it to your 'Saved Looks' shortlist. Your shortlist stays saved in your browser so you can review or enquire about your favourites anytime."
    },
    {
      category: "Fabric & Care",
      question: "How should silk sarees and embroidered festive outfits be cared for?",
      answer: "We recommend dry cleaning silk, organza, zari, and mirror-work garments, and storing them folded in breathable cotton or muslin bags away from direct sunlight."
    },
    {
      category: "Showcase & Enquiries",
      question: "How does the WhatsApp floating icon work?",
      answer: "The green WhatsApp icon at the bottom-right corner opens a pre-filled demo enquiry message so visitors can preview instant boutique styling assistance on any device."
    }
  ]
};
