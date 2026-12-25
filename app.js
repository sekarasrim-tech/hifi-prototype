// ============================================================================
// Kopi Desa — POS Kasir (User Story KS01 & KS02)
// ============================================================================

const STORAGE_KEYS = {
  OPEN_BILLS: 'kopidesa_open_bills',
  ORDER_HISTORY: 'kopidesa_order_history',
  QRIS_DISPLAY: 'kopidesa_qris_display',
  ORDER_COUNTER: 'kopidesa_order_counter',
  KS02_SEEDED: 'kopidesa_ks02_seeded',
  HISTORY_SEEDED: 'kopidesa_history_seeded',
};

const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400'%3E%3Crect width='600' height='400' fill='%23EAE8E1'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%236B726E' font-family='Plus Jakarta Sans, sans-serif' font-size='22' font-weight='600'%3EFoto Menu Kopi Desa%3C/text%3E%3C/svg%3E";

const MENU_ITEMS = [
  // A. PRASMANAN - LAUK (1-4)
  {
    id: 'gudeg-jogja',
    name: 'Gudeg Jogja',
    type: 'Prasmanan',
    category: 'Lauk',
    subcategory: null,
    price: 18000,
    badge: null,
    description:
      'Nangka muda dimasak perlahan dengan santan dan gula aren khas Yogyakarta, menghadirkan cita rasa manis gurih autentik.',
    image:
      'https://assets.telkomsel.com/public/2024-12/gudeg-jogja.png',
  },
  {
    id: 'opor-ayam',
    name: 'Opor Ayam',
    type: 'Prasmanan',
    category: 'Lauk',
    subcategory: null,
    price: 18000,
    badge: 'Best Seller',
    description:
      'Potongan ayam empuk berkuah santan gurih dengan racikan rempah kunyit, serai, dan daun salam yang harum.',
    image:
      'https://www.dapurkobe.co.id/wp-content/uploads/opor-ayam-kuning-special.jpg',
  },
  {
    id: 'ayam-goreng-kalasan',
    name: 'Ayam Goreng Kalasan',
    type: 'Prasmanan',
    category: 'Lauk',
    subcategory: null,
    price: 18000,
    badge: 'Best Seller',
    description:
      'Ayam goreng khas Kalasan dengan bumbu gurih meresap dan kremesan renyah.',
    image:
      'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'ikan-nila',
    name: 'Ikan Nila Goreng / Bakar',
    type: 'Prasmanan',
    category: 'Lauk',
    subcategory: null,
    price: 22000,
    badge: null,
    description:
      'Ikan nila segar pilihan yang digoreng garing atau dibakar dengan olesan kecap manis dan bumbu rempah desa.',
    image:
      'https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?auto=format&fit=crop&w=800&q=80',
  },

  // A. PRASMANAN - SAYUR DAN PELENGKAP (5-8)
  {
    id: 'sambal-krecek',
    name: 'Sambal Krecek',
    type: 'Prasmanan',
    category: 'Sayur dan Pelengkap',
    subcategory: null,
    price: 8000,
    badge: 'Best Seller',
    description:
      'Krecek kulit sapi kenyal dimasak dengan bumbu santan pedas gurih dan kacang tolo khas Jawa.',
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPJGvP5VIizYCu7NtJriAK6Dv-MmF9bJasUOKTSXsw6b0RDUBMH8aXSDP1&s=10',
  },
  {
    id: 'oseng-tempe-cabe-hijau',
    name: 'Oseng Tempe Cabe Hijau',
    type: 'Prasmanan',
    category: 'Sayur dan Pelengkap',
    subcategory: null,
    price: 7000,
    badge: null,
    description:
      'Tumis tempe potong dadu dengan irisan cabai hijau segar, bawang merah, dan kecap manis.',
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_dY1qcHob_MH3ZE0guBekNod6G2lapllIj-J27Fskb6RN_Ov3Y9ayd5s&s=10',
  },
  {
    id: 'sayur-asem',
    name: 'Sayur Asem',
    type:
      'Prasmanan',
    category: 'Sayur dan Pelengkap',
    subcategory: null,
    price: 8000,
    badge: null,
    description:
      'Sayur berkuah asam segar berisi labu siam, kacang panjang, jagung manis, dan melinjo.',
    image:
      'https://cdn.grid.id/crop/0x0:0x0/1200x630/filters:format(webp):quality(80)/photo/2026/11/10/sayur-asem-betawijpg-20261110101441.jpg',
  },
  {
    id: 'aneka-lalapan-dan-sambal',
    name: 'Aneka Lalapan dan Sambal',
    type: 'Prasmanan',
    category: 'Sayur dan Pelengkap',
    subcategory: null,
    price: 5000,
    badge: null,
    description:
      'Sayuran lalap segar (timun, kemangi, kol, selada) lengkap dengan sambal terasi atau sambal bawang.',
    image:
      'https://www.dapurkobe.co.id/wp-content/uploads/sambal-lalapan-penyet.jpg',
  },

  // B. NON PRASMANAN - MAKANAN UTAMA - MAKANAN KHAS INDONESIA (9-16)
  {
    id: 'nasi-goreng-jawa',
    name: 'Nasi Goreng Jawa',
    type: 'Non Prasmanan',
    category: 'Makanan Utama',
    subcategory: 'Makanan Khas Indonesia',
    price: 25000,
    badge: 'Best Seller',
    description:
      'Nasi goreng bumbu terasi dan bawang putih dengan suwiran ayam kampung, telur mata sapi, dan acar segar.',
    image:
      'https://asset.kompas.com/crops/VcgvggZKE2VHqIAUp1pyHFXXYCs=/202x66:1000x599/1200x800/data/photo/2023/05/07/6456a450d2edd.jpg',
  },
  {
    id: 'soto-ayam-kampung',
    name: 'Soto Ayam Kampung',
    type: 'Non Prasmanan',
    category: 'Makanan Utama',
    subcategory: 'Makanan Khas Indonesia',
    price: 20000,
    badge: null,
    description:
      'Kuah kaldu ayam kuning hangat dengan suwiran ayam kampung, soun, telur rebus, dan taburan koya gurih.',
    image:
      'https://asset.kompas.com/crops/K_zJZAsinC2YWJM1n1w2TDUsBB4=/0x0:1000x667/1200x800/data/photo/2024/01/16/65a5dac64a34e.jpg',
  },
  {
    id: 'gudeg-jogja-komplit',
    name: 'Gudeg Jogja Komplit',
    type: 'Non Prasmanan',
    category: 'Makanan Utama',
    subcategory: 'Makanan Khas Indonesia',
    price: 25000,
    badge: 'Best Seller',
    description:
      'Paket nasi hangat dengan gudeg nangka, sambal krecek, telur pindang, dan ayam suwir opor khas Jogja.',
    image:
      'https://indonesiakaya.com/wp-content/uploads/2023/04/g_Artboard_1.jpg',
  },
  {
    id: 'ayam-penyet-sambal-ijo',
    name: 'Ayam Penyet Sambal Ijo',
    type: 'Non Prasmanan',
    category: 'Makanan Utama',
    subcategory: 'Makanan Khas Indonesia',
    price: 22000,
    badge: null,
    description:
      'Ayam goreng empuk yang dipenyet dengan sambal cabai hijau pedas gurih, tahu, tempe, dan lalapan.',
    image:
      'https://img-global.cpcdn.com/recipes/57b00d1a3389512a/1200x630cq80/photo.jpg',
  },
  {
    id: 'ikan-bakar-jimbaran',
    name: 'Ikan Bakar Jimbaran',
    type: 'Non Prasmanan',
    category: 'Makanan Utama',
    subcategory: 'Makanan Khas Indonesia',
    price: 35000,
    badge: null,
    description:
      'Ikan segar bakar bumbu khas Jimbaran yang kaya rempah, disajikan bersama sambal matah dan nasi putih.',
    image:
      'https://assets-src.ajinomoto.co.id/uploads/visit/2023/10/10/images/thumbnail-ikan-bakar-jimbaran._700d3279961215daac40108a127878cd.png',
  },
  {
    id: 'sate-ayam-sapi',
    name: 'Sate Ayam / Sate Sapi',
    type: 'Non Prasmanan',
    category: 'Makanan Utama',
    subcategory: 'Makanan Khas Indonesia',
    price: 28000,
    badge: null,
    description:
      'Tusukan daging pilihan dibakar di atas arang dengan siraman bumbu kacang kental atau kecap manis.',
    image:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'rawon-daging',
    name: 'Rawon Daging',
    type: 'Non Prasmanan',
    category: 'Makanan Utama',
    subcategory: 'Makanan Khas Indonesia',
    price: 30000,
    badge: null,
    description:
      'Sup daging sapi berkuah hitam pekat khas kluwek Jawa Timur, dilengkapi tauge pendek, telur asin, dan sambal.',
    image:
      'https://sanex.co.id/wp-content/uploads/2024/06/resep-rawon-daging-surabaya_43.jpeg',
  },
  {
    id: 'tongseng-kambing',
    name: 'Tongseng Kambing',
    type: 'Non Prasmanan',
    category: 'Makanan Utama',
    subcategory: 'Makanan Khas Indonesia',
    price: 32000,
    badge: null,
    description:
      'Olahan daging kambing empuk dalam kuah santan rempah manis pedas dengan irisan kol, tomat, dan cabai rawit.',
    image:
      'https://www.unileverfoodsolutions.co.id/dam/global-ufs/mcos/SEA/calcmenu/recipes/ID-recipes/red-meats-&-red-meat-dishes/lamb-tongseng/main-header.jpg',
  },

  // B. NON PRASMANAN - MAKANAN UTAMA - MAKANAN BARAT (17-23)
  {
    id: 'spaghetti-aglio-olio',
    name: 'Spaghetti Aglio Olio',
    type: 'Non Prasmanan',
    category: 'Makanan Utama',
    subcategory: 'Makanan Barat',
    price: 26000,
    badge: null,
    description:
      'Pasta spaghetti al dente ditumis dengan minyak zaitun, bawang putih panggang, cabai kering, dan peterseli.',
    image:
      'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'spaghetti-carbonara',
    name: 'Spaghetti Carbonara',
    type: 'Non Prasmanan',
    category: 'Makanan Utama',
    subcategory: 'Makanan Barat',
    price: 28000,
    badge: 'Best Seller',
    description:
      'Spaghetti saus krim keju parmesan yang lembut, dilengkapi potongan smoked beef renyah dan lada hitam.',
    image:
      'https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'chicken-steak-mushroom',
    name: 'Chicken Steak with Mushroom Sauce',
    type: 'Non Prasmanan',
    category: 'Makanan Utama',
    subcategory: 'Makanan Barat',
    price: 35000,
    badge: 'Best Seller',
    description:
      'Fillet dada ayam panggang juicy dengan saus jamur creamy, kentang goreng, dan sayuran tumis.',
    image:
      'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'beef-steak-blackpepper',
    name: 'Beef Steak Blackpepper',
    type: 'Non Prasmanan',
    category: 'Makanan Utama',
    subcategory: 'Makanan Barat',
    price: 45000,
    badge: null,
    description:
      'Steik daging sapi pilihan dengan saus lada hitam aromatik, disajikan bersama mashed potato dan buncis.',
    image:
      'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'fish-and-chips',
    name: 'Fish & Chips',
    type: 'Non Prasmanan',
    category: 'Makanan Utama',
    subcategory: 'Makanan Barat',
    price: 32000,
    badge: null,
    description:
      'Fillet ikan dori goreng tepung renyah keemasan dengan kentang goreng dan saus tartar segar.',
    image:
      'https://assets.tmecosys.com/image/upload/t_web_rdp_recipe_584x480/img/recipe/ras/Assets/44d0821e0ef635fbb459d44156fe501c/Derivates/03ddcb95a40648b24410d7f62ba22d42c6a1b78c.jpg',
  },
  {
    id: 'classic-beef-burger',
    name: 'Classic Beef Burger',
    type: 'Non Prasmanan',
    category: 'Makanan Utama',
    subcategory: 'Makanan Barat',
    price: 30000,
    badge: null,
    description:
      'Roti brioche lembut dengan patty daging sapi panggang, keju cheddar, selada, tomat, dan saus spesial.',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'chicken-sandwich-fries',
    name: 'Chicken Sandwich with Fries',
    type: 'Non Prasmanan',
    category: 'Makanan Utama',
    subcategory: 'Makanan Barat',
    price: 28000,
    badge: null,
    description:
      'Roti lapis isi ayam panggang berbumbu, sayuran segar, dan saus mayones, lengkap dengan kentang goreng.',
    image:
      'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80',
  },

  // B. NON PRASMANAN - MAKANAN UTAMA - MAKANAN JEPANG (24-28)
  {
    id: 'chicken-katsu-rice',
    name: 'Chicken Katsu with Rice',
    type: 'Non Prasmanan',
    category: 'Makanan Utama',
    subcategory: 'Makanan Jepang',
    price: 28000,
    badge: 'Best Seller',
    description:
      'Ayam goreng tepung panko renyah khas Jepang, disajikan dengan nasi hangat, salad kol, dan saus tonkatsu.',
    image:
      'https://tildaricelive.s3.eu-central-1.amazonaws.com/wp-content/uploads/2021/06/22092411/Chicken-Katsu-Curry.jpg',
  },
  {
    id: 'beef-teriyaki-donburi',
    name: 'Beef Teriyaki Donburi',
    type: 'Non Prasmanan',
    category: 'Makanan Utama',
    subcategory: 'Makanan Jepang',
    price: 32000,
    badge: null,
    description:
      'Irisan daging sapi tipis dimasak saus teriyaki manis gurih di atas semangkuk nasi pulen dan taburan wijen.',
    image:
      'https://ichibansushi.co.id/wp-content/uploads/2023/07/BEEF-TERIYAKI-DONBURI.jpg',
  },
  {
    id: 'salmon-teriyaki',
    name: 'Salmon Teriyaki',
    type: 'Non Prasmanan',
    category: 'Makanan Utama',
    subcategory: 'Makanan Jepang',
    price: 42000,
    badge: null,
    description:
      'Fillet salmon panggang dengan glasir saus teriyaki autentik, disajikan dengan nasi putih dan edamame.',
    image:
      'https://assets.tmecosys.com/image/upload/t_web_rdp_recipe_584x480/img/recipe/ras/Assets/2b81838b5f304b36e86919907d4bb6b9/Derivates/720a05137cb22176f2fe02aa1a91054a1b87fd9a.jpg',
  },
  {
    id: 'ramen-ayam-pedas',
    name: 'Ramen Ayam Pedas',
    type: 'Non Prasmanan',
    category: 'Makanan Utama',
    subcategory: 'Makanan Jepang',
    price: 28000,
    badge: null,
    description:
      'Mi ramen kenyal dalam kuah kaldu pedas gurih dengan topping ayam chashu, telur ajitama, dan nori.',
    image:
      'https://www.marionskitchen.com/wp-content/uploads/2021/07/Spicy-Korean-Chicken-Ramen-1.jpg',
  },
  {
    id: 'sushi-roll',
    name: 'Sushi Roll (Tuna / Salmon / Veggie)',
    type: 'Non Prasmanan',
    category: 'Makanan Utama',
    subcategory: 'Makanan Jepang',
    price: 26000,
    badge: null,
    description:
      'Gulungan nasi sushi segar dengan pilihan isian tuna, salmon, atau sayuran, lengkap dengan shoyu dan wasabi.',
    image:
      'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80',
  },

  // C. NON PRASMANAN - MAKANAN RINGAN - CAMILAN (29-35)
  {
    id: 'cireng',
    name: 'Cireng',
    type: 'Non Prasmanan',
    category: 'Makanan Ringan',
    subcategory: 'Camilan',
    price: 12000,
    badge: null,
    description:
      'Aci digoreng renyah di luar dan kenyal di dalam, disajikan hangat dengan bumbu rujak pedas manis.',
    image:
      'https://www.dapurkobe.co.id/wp-content/uploads/cireng-mercon.jpg',
  },
  {
    id: 'risol-ayam',
    name: 'Risol Ayam',
    type: 'Non Prasmanan',
    category: 'Makanan Ringan',
    subcategory: 'Camilan',
    price: 14000,
    badge: null,
    description:
      'Risoles kulit tipis renyah berisi ragout ayam gurih dan wortel, cocok dinikmati dengan cabai rawit.',
    image:
      'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'kentang-goreng',
    name: 'Kentang Goreng',
    type: 'Non Prasmanan',
    category: 'Makanan Ringan',
    subcategory: 'Camilan',
    price: 15000,
    badge: null,
    description:
      'French fries renyah berbumbu garam laut, disajikan dengan saus sambal dan saus tomat.',
    image:
      'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'bola-ubi',
    name: 'Bola Ubi',
    type: 'Non Prasmanan',
    category: 'Makanan Ringan',
    subcategory: 'Camilan',
    price: 12000,
    badge: null,
    description:
      'Bola-bola ubi kopong manis renyah yang digoreng keemasan, favorit camilan santai sore hari.',
    image:
      'https://cdn0-production-images-kly.akamaized.net/jJPjWVPXXHzHQM4g2ujTzi-Zyag=/1280x720/smart/filters:quality(75):strip_icc():format(webp)/kly-media-production/medias/9330623/original/062012700_1787393974-ChatGPT_Image_Aug_22__2026__05_10_13_PM.jpg',
  },
  {
    id: 'mendoan',
    name: 'Mendoan',
    type: 'Non Prasmanan',
    category: 'Makanan Ringan',
    subcategory: 'Camilan',
    price: 12000,
    badge: null,
    description:
      'Tempe mendoan khas Banyumas berbalut adonan tepung daun bawang hangat, disajikan bersama sambal kecap.',
    image:
      'https://assets.unileversolutions.com/recipes-v2/257292.jpg',
  },
  {
    id: 'takoyaki',
    name: 'Takoyaki',
    type: 'Non Prasmanan',
    category: 'Makanan Ringan',
    subcategory: 'Camilan',
    price: 15000,
    badge: null,
    description:
      'Bola adonan panggang khas Jepang berisi potongan gurita, disiram saus takoyaki, mayones, dan katsuobushi.',
    image:
      'https://iamafoodblog.com/wp-content/uploads/2024/12/takoyaki-recipe-4790w.jpg',
  },
  {
    id: 'tempura-udang',
    name: 'Tempura Udang',
    type: 'Non Prasmanan',
    category: 'Makanan Ringan',
    subcategory: 'Camilan',
    price: 20000,
    badge: null,
    description:
      'Udang segar berlapis tepung tempura ringan dan renyah, disajikan bersama saus celup tentsuyu.',
    image:
      'https://www.unileverfoodsolutions.co.id/dam/global-ufs/mcos/SEA/calcmenu/recipes/ID-recipes/tempura-shrimp-crackers/tempura-peyek-udang45.jpg',
  },

  // C. NON PRASMANAN - MAKANAN RINGAN - MAKANAN PEMBUKA (36-37)
  {
    id: 'miso-soup',
    name: 'Miso Soup',
    type: 'Non Prasmanan',
    category: 'Makanan Ringan',
    subcategory: 'Makanan Pembuka',
    price: 12000,
    badge: null,
    description:
      'Sup kaldu dashi hangat dengan pasta miso fermentasi, potongan tahu sutra, rumput laut wakame, dan daun bawang.',
    image:
      'https://www.justonecookbook.com/wp-content/uploads/2022/06/Miso-Soup-8297-I.jpg',
  },
  {
    id: 'caesar-salad',
    name: 'Caesar Salad',
    type: 'Non Prasmanan',
    category: 'Makanan Ringan',
    subcategory: 'Makanan Pembuka',
    price: 22000,
    badge: null,
    description:
      'Selada romaine segar dengan crouton renyah, parutan keju parmesan, dan dressing caesar klasik.',
    image:
      'https://bakerbynature.com/wp-content/uploads/2025/01/Caesar-Salad-9.jpg',
  },

  // D. NON PRASMANAN - MINUMAN - ESPRESSO BASED (38-41)
  {
    id: 'espresso-single-double',
    name: 'Espresso Single/Double',
    type: 'Non Prasmanan',
    category: 'Minuman',
    subcategory: 'Espresso Based',
    price: 14000,
    badge: null,
    description:
      'Ekstraksi kopi arabika pilihan dengan crema tebal dan karakter rasa pekat yang aromatik.',
    image:
      'https://www.foodandwine.com/thmb/yw7ewnRzpLmCinll7pg61q9Ka9Y=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Ultrasonic-Espresso-Breakthrough-FT-DGTL0626-215f5030e70f41df9a56c3020fe7c71c.jpg',
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    type: 'Non Prasmanan',
    category: 'Minuman',
    subcategory: 'Espresso Based',
    price: 18000,
    badge: null,
    description:
      'Perpaduan seimbang antara espresso, susu steamed hangat, dan microfoam lembut di atasnya.',
    image:
      'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'caffe-latte',
    name: 'Caffe Latte',
    type: 'Non Prasmanan',
    category: 'Minuman',
    subcategory: 'Espresso Based',
    price: 18000,
    badge: null,
    description:
      'Espresso lembut berpadu susu segar yang creamy dan nyaman dinikmati panas maupun dingin.',
    image:
      'https://cdn.apartmenttherapy.info/image/upload/v1725912046/k/Photo/Recipes/2024-09-how-to-make-a-latte/how-to-make-a-latte-656.jpg',
  },
  {
    id: 'americano',
    name: 'Americano',
    type: 'Non Prasmanan',
    category: 'Minuman',
    subcategory: 'Espresso Based',
    price: 15000,
    badge: null,
    description:
      'Shot espresso yang dipadukan dengan air mineral untuk cita rasa kopi hitam yang ringan dan bersih.',
    image:
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
  },

  // D. NON PRASMANAN - MINUMAN - MILK BASED (42-43)
  {
    id: 'es-kopi-desa',
    name: 'Es Kopi Desa',
    type: 'Non Prasmanan',
    category: 'Minuman',
    subcategory: 'Milk Based',
    price: 15000,
    badge: 'Signature',
    description:
      'Perpaduan kopi, susu creamy, dan gula aren yang manis dan menyegarkan.',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'kopi-susu-gula-aren',
    name: 'Kopi Susu Gula Aren',
    type: 'Non Prasmanan',
    category: 'Minuman',
    subcategory: 'Milk Based',
    price: 17000,
    badge: 'Best Seller',
    description:
      'Kopi susu klasik dengan gula aren organik pilihan.',
    image:
      'https://cdn0-production-images-kly.akamaized.net/n_Az4LCMctZlXoDMQHvn8VsmOos=/1x95:1000x658/500x281/filters:quality(75):strip_icc():format(webp)/kly-media-production/medias/3967955/original/097896800_1647662282-shutterstock_1242853426.jpg',
  },

  // D. NON PRASMANAN - MINUMAN - MANUAL BREW (44-45)
  {
    id: 'kopi-tubruk-jawa',
    name: 'Kopi Tubruk Jawa',
    type: 'Non Prasmanan',
    category: 'Minuman',
    subcategory: 'Manual Brew',
    price: 10000,
    badge: null,
    description:
      'Seduhan kopi bubuk robusta-arabika tradisional khas pedesaan Jawa dengan aroma kuat dan autentik.',
    image:
      'https://cdn-jpr.jawapos.com/images/43/2025/10/16/Desain-tanpa-judhul_20251016_135004_0000-3017912952.png',
  },
  {
    id: 'kopi-vietnam-drip',
    name: 'Kopi Vietnam Drip',
    type: 'Non Prasmanan',
    category: 'Minuman',
    subcategory: 'Manual Brew',
    price: 14000,
    badge: null,
    description:
      'Kopi seduh perlahan dengan saringan phin di atas susu kental manis, menghasilkan rasa manis pekat yang khas.',
    image:
      'https://www.nescafe.com/id/sites/default/files/styles/image_webp_conversion/public/2025-07/Teknik_Kopi_Vietnam_Drip_yang_Kekinian_dan_Super_Nikmat_2880x1660.jpg.webp?itok=ltt01ZxQ',
  },
];

const DEFAULT_ORDER_HISTORY = [
  {
    code: 'KD-0120',
    customerName: 'Andi',
    orderType: 'Dine In',
    paymentMethod: 'QRIS',
    status: 'Closed Bill',
    items: [
      {
        id: 'es-kopi-desa',
        name: 'Es Kopi Desa',
        type: 'Non Prasmanan',
        price: 15000,
        qty: 2,
      },
      {
        id: 'tahu-walik',
        name: 'Tahu Walik',
        type: 'Non Prasmanan',
        price: 11000,
        qty: 1,
      },
    ],
    subtotal: 41000,
    tax: 4100,
    total: 45100,
    paidAt: '2026-12-25T09:30:00.000Z',
  },
  {
    code: 'KD-0119',
    customerName: 'Siti',
    orderType: 'Take Away',
    paymentMethod: 'Tunai',
    status: 'Closed Bill',
    items: [
      {
        id: 'nasi-goreng-jawa',
        name: 'Nasi Goreng Jawa',
        type: 'Non Prasmanan',
        price: 25000,
        qty: 1,
      },
    ],
    subtotal: 25000,
    tax: 2500,
    total: 27500,
    paidAt: '2026-12-25T09:10:00.000Z',
  },
  {
    code: 'KD-0118',
    customerName: 'Budi',
    orderType: 'Dine In',
    paymentMethod: 'Debit',
    status: 'Closed Bill',
    items: [
      {
        id: 'es-kopi-desa',
        name: 'Es Kopi Desa',
        type: 'Non Prasmanan',
        price: 15000,
        qty: 2,
      },
      {
        id: 'ayam-goreng-kalasan',
        name: 'Ayam Goreng Kalasan',
        type: 'Prasmanan',
        price: 18000,
        qty: 1,
      },
    ],
    subtotal: 48000,
    tax: 4800,
    total: 52800,
    paidAt: '2026-12-25T08:45:00.000Z',
  },
];

const DEFAULT_OPEN_BILLS = [
  {
    code: 'KD-0123',
    customerName: 'Budi',
    orderType: 'Dine In',
    status: 'Open Bill',
    items: [
      {
        id: 'es-kopi-desa',
        name: 'Es Kopi Desa',
        type: 'Non Prasmanan',
        price: 15000,
        qty: 2,
      },
      {
        id: 'ayam-goreng-kalasan',
        name: 'Ayam Goreng Kalasan',
        type: 'Prasmanan',
        price: 18000,
        qty: 1,
      },
    ],
    subtotal: 48000,
    tax: 4800,
    total: 52800,
    createdAt: '2026-12-25T10:15:00.000Z',
  },
  {
    code: 'KD-0131',
    customerName: 'Budi',
    orderType: 'Take Away',
    status: 'Open Bill',
    items: [
      {
        id: 'kopi-susu-gula-aren',
        name: 'Kopi Susu Gula Aren',
        type: 'Non Prasmanan',
        price: 17000,
        qty: 1,
      },
      {
        id: 'cokelat-klasik',
        name: 'Cokelat Klasik',
        type: 'Non Prasmanan',
        price: 13000,
        qty: 1,
      },
    ],
    subtotal: 30000,
    tax: 3000,
    total: 33000,
    createdAt: '2026-12-25T10:40:00.000Z',
  },
  {
    code: 'KD-0164',
    customerName: 'Budi Pratama',
    orderType: 'Dine In',
    status: 'Open Bill',
    items: [
      {
        id: 'nasi-goreng-desa',
        name: 'Nasi Goreng Desa',
        type: 'Non Prasmanan',
        price: 20000,
        qty: 1,
      },
    ],
    subtotal: 20000,
    tax: 2000,
    total: 22000,
    createdAt: '2026-12-25T11:05:00.000Z',
  },
];

const CATEGORIES = {
  Prasmanan: ['Semua', 'Lauk', 'Sayur dan Pelengkap'],
  'Non Prasmanan': ['Semua', 'Makanan Utama', 'Makanan Ringan', 'Minuman'],
};

const SUBCATEGORIES = {
  'Makanan Utama': [
    'Semua',
    'Makanan Khas Indonesia',
    'Makanan Barat',
    'Makanan Jepang',
  ],
  'Makanan Ringan': ['Semua', 'Camilan', 'Makanan Pembuka'],
  Minuman: ['Semua', 'Espresso Based', 'Milk Based', 'Manual Brew'],
};

// ============================================================================
// Application State
// ============================================================================

const state = {
  activeNav: 'Transaksi', // 'Transaksi' | 'Open Bill' | 'Daftar Menu' | 'Riwayat Pesanan'
  searchQuery: '',
  filterType: 'Prasmanan', // 'Prasmanan' | 'Non Prasmanan'
  filterCategory: 'Lauk',
  filterSubcategory: 'Semua',

  // KS01: New Transaction State
  orderType: 'Dine In',
  customerName: '',
  cart: [], // Array of { id, name, type, price, qty }

  // KS02: Open Bill State
  openBillSearch: '',
  detailOpenBillCode: null, // Modal Lihat Detail pada daftar Open Bill
  editingOpenBill: null, // Open Bill yang sedang dibuka di layar "Tambah Pesanan"
  openBillAddedItems: [], // Item tambahan baru pada mode Tambah Pesanan Open Bill
  isAdditionalOrderModal: false, // Membedakan modal konfirmasi KS01 vs KS02

  // Riwayat Pesanan State
  historySearch: '',
  detailHistoryCode: null,

  // Screen & Modal Flow
  screenStatus: null, // null | 'open_bill' | 'closed_bill'
  detailMenuId: null,
  showConfirmModal: false,
  showPaymentModal: false,
  currentOrder: null,

  // Payment Modal State
  paymentMethod: 'Tunai',
  cashInput: 0,
  paymentSource: 'confirm', // 'confirm' | 'detail'
  cardPaymentFailed: false,
};

// ============================================================================
// Storage & Seeding Helpers
// ============================================================================

function readStorageArray(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function writeStorageArray(key, arr) {
  localStorage.setItem(key, JSON.stringify(arr));
}

function ensureDefaultOpenBillsSeeded() {
  const alreadySeeded = localStorage.getItem(STORAGE_KEYS.KS02_SEEDED);
  const current = readStorageArray(STORAGE_KEYS.OPEN_BILLS);

  if (!alreadySeeded) {
    const existingCodes = new Set(current.map((b) => b.code));
    const merged = [...current];
    for (const def of DEFAULT_OPEN_BILLS) {
      if (!existingCodes.has(def.code)) {
        merged.push(def);
      }
    }
    writeStorageArray(STORAGE_KEYS.OPEN_BILLS, merged);
    localStorage.setItem(STORAGE_KEYS.KS02_SEEDED, 'true');
  }

  const historySeeded = localStorage.getItem(STORAGE_KEYS.HISTORY_SEEDED);
  const currentHistory = readStorageArray(STORAGE_KEYS.ORDER_HISTORY);
  if (!historySeeded) {
    const existingHistCodes = new Set(currentHistory.map((h) => h.code));
    const mergedHistory = [...currentHistory];
    for (const defH of DEFAULT_ORDER_HISTORY) {
      if (!existingHistCodes.has(defH.code)) {
        mergedHistory.push(defH);
      }
    }
    writeStorageArray(STORAGE_KEYS.ORDER_HISTORY, mergedHistory);
    localStorage.setItem(STORAGE_KEYS.HISTORY_SEEDED, 'true');
  }
}

// ============================================================================
// General Helpers
// ============================================================================

function formatRupiah(amount) {
  const num = Number(amount) || 0;
  return 'Rp' + num.toLocaleString('id-ID');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function calculateTotalsFromItems(items) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + tax;
  return { subtotal, tax, total };
}

function getActiveMenuCartQty(menuId) {
  if (state.editingOpenBill) {
    const found = state.openBillAddedItems.find((item) => item.id === menuId);
    return found ? found.qty : 0;
  }
  const found = state.cart.find((item) => item.id === menuId);
  return found ? found.qty : 0;
}

function generateOrderCode() {
  const existingCodes = new Set([
    ...readStorageArray(STORAGE_KEYS.OPEN_BILLS).map((b) => b.code),
    ...readStorageArray(STORAGE_KEYS.ORDER_HISTORY).map((h) => h.code),
  ]);

  const raw = localStorage.getItem(STORAGE_KEYS.ORDER_COUNTER);
  let nextNum = raw ? parseInt(raw, 10) + 1 : 165;
  if (Number.isNaN(nextNum)) nextNum = 165;

  let code = 'KD-' + String(nextNum).padStart(4, '0');
  while (existingCodes.has(code)) {
    nextNum += 1;
    code = 'KD-' + String(nextNum).padStart(4, '0');
  }

  localStorage.setItem(STORAGE_KEYS.ORDER_COUNTER, String(nextNum));
  return code;
}

function getQuickCashOptions(total) {
  const options = [{ label: 'Uang Pas', amount: total }];
  const round5k = Math.ceil(total / 5000) * 5000;
  const round10k = Math.ceil(total / 10000) * 10000;

  if (round5k > total) {
    options.push({ label: formatRupiah(round5k), amount: round5k });
  } else if (round10k > total) {
    options.push({ label: formatRupiah(round10k), amount: round10k });
  } else {
    options.push({ label: formatRupiah(total + 5000), amount: total + 5000 });
  }

  const bigNote = total <= 100000 ? 100000 : Math.ceil(total / 50000) * 50000;
  if (bigNote > options[options.length - 1].amount) {
    options.push({ label: formatRupiah(bigNote), amount: bigNote });
  } else {
    options.push({
      label: formatRupiah(bigNote + 50000),
      amount: bigNote + 50000,
    });
  }

  return options;
}

function getFilteredMenu() {
  const q = state.searchQuery.trim().toLowerCase();
  return MENU_ITEMS.filter((item) => {
    if (item.type !== state.filterType) return false;

    if (state.filterCategory !== 'Semua' && item.category !== state.filterCategory) {
      return false;
    }

    const activeSubs =
      state.filterType === 'Non Prasmanan'
        ? SUBCATEGORIES[state.filterCategory]
        : null;
    if (
      activeSubs &&
      state.filterSubcategory !== 'Semua' &&
      item.subcategory !== state.filterSubcategory
    ) {
      return false;
    }

    if (q) {
      const matchName = item.name.toLowerCase().includes(q);
      const matchDesc = item.description.toLowerCase().includes(q);
      const matchCat = item.category.toLowerCase().includes(q);
      if (!matchName && !matchDesc && !matchCat) return false;
    }

    return true;
  });
}

function mergeItemsForStorage(lockedItems, addedItems) {
  const merged = lockedItems.map((item) => ({ ...item }));
  for (const added of addedItems) {
    const existing = merged.find((m) => m.id === added.id);
    if (existing) {
      existing.qty += added.qty;
    } else {
      merged.push({ ...added });
    }
  }
  return merged;
}

// ============================================================================
// Cart & Order Actions (KS01 & KS02)
// ============================================================================

function addToCart(menuId) {
  const menu = MENU_ITEMS.find((m) => m.id === menuId);
  if (!menu) return;

  const targetList = state.editingOpenBill ? state.openBillAddedItems : state.cart;
  const existing = targetList.find((item) => item.id === menuId);
  if (existing) {
    existing.qty += 1;
  } else {
    targetList.push({
      id: menu.id,
      name: menu.name,
      type: menu.type,
      price: menu.price,
      qty: 1,
    });
  }
  render();
}

function updateCartQty(menuId, delta) {
  const targetList = state.editingOpenBill ? state.openBillAddedItems : state.cart;
  const idx = targetList.findIndex((item) => item.id === menuId);
  if (idx === -1) return;

  targetList[idx].qty += delta;
  if (targetList[idx].qty <= 0) {
    targetList.splice(idx, 1);
  }
  render();
}

function removeFromCart(menuId) {
  if (state.editingOpenBill) {
    state.openBillAddedItems = state.openBillAddedItems.filter(
      (item) => item.id !== menuId
    );
  } else {
    state.cart = state.cart.filter((item) => item.id !== menuId);
  }
  render();
}

function confirmOrder() {
  // KS02 Mode: Tambah Pesanan Open Bill
  if (state.editingOpenBill) {
    if (state.openBillAddedItems.length === 0) return;
    const lockedItems = state.editingOpenBill.items.map((i) => ({ ...i }));
    const addedItems = state.openBillAddedItems.map((i) => ({ ...i }));
    const combinedItems = mergeItemsForStorage(lockedItems, addedItems);
    const { subtotal, tax, total } = calculateTotalsFromItems(combinedItems);

    state.currentOrder = {
      code: state.editingOpenBill.code,
      customerName: state.editingOpenBill.customerName,
      orderType: state.editingOpenBill.orderType,
      lockedItems,
      addedItems,
      items: combinedItems,
      subtotal,
      tax,
      total,
      createdAt: state.editingOpenBill.createdAt,
    };
    state.isAdditionalOrderModal = true;
    state.showConfirmModal = true;
    render();
    return;
  }

  // KS01 Mode: Transaksi Baru
  if (state.cart.length === 0 || !state.customerName.trim()) return;

  const { subtotal, tax, total } = calculateTotalsFromItems(state.cart);
  state.currentOrder = {
    code: generateOrderCode(),
    customerName: state.customerName.trim(),
    orderType: state.orderType,
    items: state.cart.map((item) => ({ ...item })),
    subtotal,
    tax,
    total,
    createdAt: new Date().toISOString(),
  };
  state.isAdditionalOrderModal = false;
  state.showConfirmModal = true;
  render();
}

function saveAsOpenBill() {
  if (!state.currentOrder) return;

  const openBills = readStorageArray(STORAGE_KEYS.OPEN_BILLS);
  const existingIdx = openBills.findIndex(
    (b) => b.code === state.currentOrder.code
  );

  const billRecord = {
    code: state.currentOrder.code,
    customerName: state.currentOrder.customerName,
    orderType: state.currentOrder.orderType,
    status: 'Open Bill',
    items: state.currentOrder.items.map((i) => ({ ...i })),
    subtotal: state.currentOrder.subtotal,
    tax: state.currentOrder.tax,
    total: state.currentOrder.total,
    createdAt: state.currentOrder.createdAt,
    updatedAt: new Date().toISOString(),
  };

  if (existingIdx !== -1) {
    openBills[existingIdx] = billRecord;
  } else {
    openBills.unshift(billRecord);
  }
  writeStorageArray(STORAGE_KEYS.OPEN_BILLS, openBills);

  state.showConfirmModal = false;
  state.editingOpenBill = null;
  state.openBillAddedItems = [];
  state.cart = [];
  state.customerName = '';
  state.orderType = 'Dine In';
  state.currentOrder = null;
  state.isAdditionalOrderModal = false;
  state.screenStatus = 'open_bill';
  render();
}

function openPaymentModal() {
  if (!state.currentOrder) return;
  state.showConfirmModal = false;
  state.showPaymentModal = true;
  state.paymentSource = 'confirm';
  state.paymentMethod = 'Tunai';
  state.cardPaymentFailed = false;
  state.cashInput = state.currentOrder.total;
  render();
}

function selectPaymentMethod(method) {
  state.paymentMethod = method;
  state.cardPaymentFailed = false;

  if (method === 'QRIS' && state.currentOrder) {
    localStorage.setItem(
      STORAGE_KEYS.QRIS_DISPLAY,
      JSON.stringify({
        status: 'waiting',
        orderCode: state.currentOrder.code,
        customerName: state.currentOrder.customerName,
        total: state.currentOrder.total,
        updatedAt: Date.now(),
      })
    );
  } else {
    localStorage.removeItem(STORAGE_KEYS.QRIS_DISPLAY);
  }

  render();
}

function completePayment() {
  if (!state.currentOrder) return;

  if (state.paymentMethod === 'Tunai' && state.cashInput < state.currentOrder.total) {
    return;
  }

  const history = readStorageArray(STORAGE_KEYS.ORDER_HISTORY);
  history.unshift({
    code: state.currentOrder.code,
    customerName: state.currentOrder.customerName,
    orderType: state.currentOrder.orderType,
    items: state.currentOrder.items.map((i) => ({ ...i })),
    subtotal: state.currentOrder.subtotal,
    tax: state.currentOrder.tax,
    total: state.currentOrder.total,
    status: 'Closed Bill',
    paymentMethod: state.paymentMethod,
    paidAmount:
      state.paymentMethod === 'Tunai' ? state.cashInput : state.currentOrder.total,
    changeAmount:
      state.paymentMethod === 'Tunai'
        ? Math.max(0, state.cashInput - state.currentOrder.total)
        : 0,
    paidAt: new Date().toISOString(),
  });
  writeStorageArray(STORAGE_KEYS.ORDER_HISTORY, history);

  // Hapus dari daftar Open Bill jika berasal dari Open Bill
  const openBills = readStorageArray(STORAGE_KEYS.OPEN_BILLS).filter(
    (b) => b.code !== state.currentOrder.code
  );
  writeStorageArray(STORAGE_KEYS.OPEN_BILLS, openBills);

  localStorage.removeItem(STORAGE_KEYS.QRIS_DISPLAY);

  state.showPaymentModal = false;
  state.editingOpenBill = null;
  state.openBillAddedItems = [];
  state.cart = [];
  state.customerName = '';
  state.orderType = 'Dine In';
  state.currentOrder = null;
  state.isAdditionalOrderModal = false;
  state.screenStatus = 'closed_bill';
  render();
}

function resetTransaction() {
  state.cart = [];
  state.customerName = '';
  state.orderType = 'Dine In';
  state.currentOrder = null;
  state.editingOpenBill = null;
  state.openBillAddedItems = [];
  state.isAdditionalOrderModal = false;
  state.screenStatus = null;
  state.showConfirmModal = false;
  state.showPaymentModal = false;
  state.detailMenuId = null;
  state.detailOpenBillCode = null;
  state.activeNav = 'Transaksi';
  localStorage.removeItem(STORAGE_KEYS.QRIS_DISPLAY);
  render();
}

// ============================================================================
// Customer QRIS Screen (?view=pembeli)
// ============================================================================

function isCustomerView() {
  const params = new URLSearchParams(window.location.search);
  return params.get('view') === 'pembeli';
}

function renderCustomerView() {
  const app = document.getElementById('app');
  let qrisData = null;
  try {
    qrisData = JSON.parse(localStorage.getItem(STORAGE_KEYS.QRIS_DISPLAY) || 'null');
  } catch {
    qrisData = null;
  }

  const isWaiting = qrisData && qrisData.status === 'waiting';

  app.innerHTML = `
    <div class="min-h-screen bg-cream flex flex-col">
      <header class="px-8 py-5 flex items-center justify-between">
        <div class="flex items-center gap-2.5">
          <div class="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center font-bold text-base">KD</div>
          <span class="text-xl font-bold tracking-tight text-ink-primary">Kopi Desa</span>
        </div>
        <span class="text-xs font-medium text-ink-secondary px-3 py-1 rounded-full bg-surface border border-border">Layar Pembeli</span>
      </header>

      <main class="flex-1 flex items-center justify-center p-6">
        ${isWaiting
      ? `
            <div class="bg-surface border border-border rounded-xl p-8 w-full max-w-md text-center shadow-sm">
              <p class="text-sm font-medium text-ink-secondary mb-1">Pembayaran QRIS</p>
              <h1 class="text-2xl font-extrabold text-ink-primary mb-6">
                Total Bayar ${formatRupiah(qrisData.total)}
              </h1>

              <div class="bg-[#F3F1EC] border border-border rounded-xl p-6 mb-5 flex flex-col items-center justify-center">
                <svg class="w-48 h-48 text-ink-primary" viewBox="0 0 100 100" fill="currentColor" aria-label="Kode QRIS">
                  <rect x="8" y="8" width="26" height="26" rx="2" fill="none" stroke="currentColor" stroke-width="5"/>
                  <rect x="15" y="15" width="12" height="12" rx="1"/>
                  <rect x="66" y="8" width="26" height="26" rx="2" fill="none" stroke="currentColor" stroke-width="5"/>
                  <rect x="73" y="15" width="12" height="12" rx="1"/>
                  <rect x="8" y="66" width="26" height="26" rx="2" fill="none" stroke="currentColor" stroke-width="5"/>
                  <rect x="15" y="73" width="12" height="12" rx="1"/>
                  <rect x="42" y="10" width="8" height="8"/>
                  <rect x="52" y="18" width="8" height="8"/>
                  <rect x="42" y="26" width="14" height="8"/>
                  <rect x="10" y="42" width="10" height="8"/>
                  <rect x="24" y="42" width="16" height="8"/>
                  <rect x="44" y="42" width="12" height="12"/>
                  <rect x="62" y="42" width="10" height="8"/>
                  <rect x="78" y="42" width="14" height="12"/>
                  <rect x="16" y="52" width="12" height="8"/>
                  <rect x="34" y="52" width="8" height="10"/>
                  <rect x="58" y="52" width="16" height="8"/>
                  <rect x="42" y="66" width="8" height="16"/>
                  <rect x="54" y="70" width="12" height="8"/>
                  <rect x="70" y="66" width="8" height="12"/>
                  <rect x="82" y="68" width="10" height="10"/>
                  <rect x="54" y="84" width="14" height="8"/>
                  <rect x="74" y="82" width="18" height="10"/>
                </svg>
                <span class="text-xs font-semibold text-ink-secondary mt-3">Kode QRIS</span>
              </div>

              <p class="text-sm text-ink-secondary mb-5">Pindai kode QRIS untuk membayar.</p>

              <button
                onclick="simulateCustomerQrisPaid()"
                class="w-full py-3 px-4 rounded-xl bg-primary hover:bg-primary-hover text-white font-semibold text-sm transition cursor-pointer"
              >
                Simulasi Pembayaran Berhasil
              </button>
            </div>
          `
      : `
            <div class="bg-surface border border-border rounded-xl p-10 w-full max-w-md text-center shadow-sm">
              <div class="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
                <svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h1 class="text-xl font-bold text-ink-primary mb-2">Selamat Datang di Kopi Desa</h1>
              <p class="text-sm text-ink-secondary">Menunggu transaksi QRIS aktif dari kasir.</p>
            </div>
          `
    }
      </main>
    </div>
  `;
}

window.simulateCustomerQrisPaid = function () {
  try {
    const qrisData = JSON.parse(localStorage.getItem(STORAGE_KEYS.QRIS_DISPLAY) || 'null');
    if (!qrisData) return;
    localStorage.setItem(
      STORAGE_KEYS.QRIS_DISPLAY,
      JSON.stringify({
        ...qrisData,
        status: 'paid',
        paidAt: Date.now(),
      })
    );
    renderCustomerView();
  } catch {
    // ignore
  }
};

// ============================================================================
// Main Cashier UI Rendering
// ============================================================================

function renderTopBar() {
  const tabs = ['Transaksi', 'Open Bill', 'Daftar Menu', 'Riwayat Pesanan'];
  return `
    <header class="bg-surface border-b border-border px-5 py-3 flex items-center justify-between shrink-0">
      <nav class="flex items-center gap-2" aria-label="Navigasi Utama">
        ${tabs
      .map((tab) => {
        const isActive = state.activeNav === tab;
        return `
              <button
                onclick="setActiveNav('${tab}')"
                class="px-4 py-2 rounded-lg text-sm font-semibold transition cursor-pointer ${isActive
            ? 'bg-primary text-white shadow-sm'
            : 'bg-surface text-ink-primary border border-border hover:bg-cream'
          }"
              >
                ${tab}
              </button>
            `;
      })
      .join('')}
      </nav>
      <div class="flex items-center gap-3">
        <a
          href="./customer.html"
          target="_blank"
          rel="noopener"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-surface hover:bg-cream text-xs font-semibold text-ink-primary transition"
        >
          <svg class="w-3.5 h-3.5 text-primary" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
          Buka Layar Pembeli
        </a>
        <div class="hidden sm:flex items-center gap-2">
          <div class="w-7 h-7 rounded-lg bg-primary text-white flex items-center justify-center text-xs font-bold">KD</div>
          <span class="text-sm font-bold text-ink-primary">Kopi Desa POS</span>
        </div>
      </div>
    </header>
  `;
}

function renderStatusScreen(type) {
  const isOpenBill = type === 'open_bill';
  const badgeText = isOpenBill ? 'Open Bill' : 'Closed Bill';
  const badgeClasses = isOpenBill
    ? 'bg-accent/10 text-accent border border-accent/30'
    : 'bg-primary/10 text-primary border border-primary/30';

  return `
    <main class="flex-1 flex items-center justify-center p-6">
      <div class="bg-surface border border-border rounded-xl p-8 w-full max-w-sm text-center shadow-sm">
        <div class="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <p class="text-sm font-medium text-ink-secondary mb-3">Status Transaksi Pesanan</p>

        <div class="inline-flex items-center px-5 py-2 rounded-full text-lg font-bold mb-6 ${badgeClasses}">
          ${badgeText}
        </div>

        <button
          onclick="resetTransaction()"
          class="w-full py-3.5 px-5 rounded-xl bg-primary hover:bg-primary-hover text-white font-semibold text-sm transition cursor-pointer"
        >
          Transaksi Baru
        </button>
      </div>
    </main>
  `;
}

function getBadgeHtml(badge, size = 'sm') {
  if (!badge) return '';
  const sizeClass = size === 'md' ? 'px-3 py-1 text-xs' : 'px-2.5 py-0.5 text-[11px]';
  const colorClass =
    badge === 'Signature'
      ? 'bg-accent text-white'
      : 'bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B]/40';
  return `<span class="inline-block rounded-full font-semibold ${sizeClass} ${colorClass}">${escapeHtml(
    badge
  )}</span>`;
}

function renderMenuCard(item) {
  const qty = getActiveMenuCartQty(item.id);
  const badgeHtml = getBadgeHtml(item.badge, 'sm');

  return `
    <article class="bg-surface border border-border rounded-xl p-3 flex flex-col justify-between shadow-sm hover:border-primary/40 transition">
      <div>
        <div class="aspect-[16/10] w-full rounded-lg overflow-hidden bg-[#EAE8E1] mb-3">
          <img
            src="${item.image}"
            alt="${escapeHtml(item.name)}"
            onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
            class="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <h3 class="text-sm font-bold text-ink-primary leading-snug mb-1.5">${escapeHtml(
    item.name
  )}</h3>
        <div class="min-h-[22px] mb-1">
          ${badgeHtml}
        </div>
      </div>

      <div>
        <p class="text-right text-sm font-bold text-ink-primary mb-3">${formatRupiah(
    item.price
  )}</p>
        <div class="grid grid-cols-2 gap-2">
          <button
            onclick="openDetailModal('${item.id}')"
            class="py-2 px-2.5 rounded-lg border border-border bg-surface hover:bg-cream text-ink-primary text-xs font-semibold transition cursor-pointer"
          >
            Detail
          </button>
          <button
            onclick="addToCart('${item.id}')"
            class="py-2 px-2.5 rounded-lg bg-primary hover:bg-primary-hover text-white text-xs font-semibold transition cursor-pointer truncate"
          >
            ${qty > 0 ? `Tambah lagi (${qty})` : '+ Tambah'}
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderMenuGridHtml(filtered) {
  return filtered.length > 0
    ? `
      <div class="grid grid-cols-2 lg:grid-cols-3 gap-4 pb-4">
        ${filtered.map(renderMenuCard).join('')}
      </div>
    `
    : `
      <div class="h-48 flex flex-col items-center justify-center text-center bg-surface border border-border rounded-xl p-6">
        <p class="text-sm font-semibold text-ink-primary mb-1">Menu tidak ditemukan</p>
        <p class="text-xs text-ink-secondary">Coba ubah filter kategori atau kata kunci pencarian.</p>
      </div>
    `;
}

function renderLeftMenuPanel() {
  const filtered = getFilteredMenu();
  const categories = CATEGORIES[state.filterType] || [];
  const subList =
    state.filterType === 'Non Prasmanan'
      ? SUBCATEGORIES[state.filterCategory] || null
      : null;

  return `
    <section class="w-full md:w-[65%] flex flex-col h-full min-h-0 overflow-hidden p-5">
      <!-- Search Bar -->
      <div class="relative mb-4 shrink-0">
        <svg
          class="w-4 h-4 text-ink-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
        </svg>
        <input
          id="menu-search-input"
          type="text"
          value="${escapeHtml(state.searchQuery)}"
          oninput="setSearchQuery(this.value)"
          placeholder="Cari menu"
          class="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface border border-border text-sm text-ink-primary placeholder:text-ink-secondary focus:outline-none focus:border-primary transition"
        />
      </div>

      <!-- Baris 1 Filter (Tab): Prasmanan / Non Prasmanan -->
      <div class="flex items-center gap-6 border-b border-border mb-3.5 shrink-0">
        ${['Prasmanan', 'Non Prasmanan']
      .map((type) => {
        const active = state.filterType === type;
        return `
              <button
                onclick="setFilterType('${type}')"
                class="pb-2.5 text-sm font-semibold border-b-2 transition cursor-pointer ${active
            ? 'border-primary text-ink-primary'
            : 'border-transparent text-ink-secondary hover:text-ink-primary'
          }"
              >
                ${type}
              </button>
            `;
      })
      .join('')}
      </div>

      <!-- Baris 2 Filter (Chip Kategori) -->
      <div class="flex flex-wrap items-center gap-2 mb-3 shrink-0">
        ${categories
      .map((cat) => {
        const active = state.filterCategory === cat;
        return `
              <button
                onclick="setFilterCategory('${cat}')"
                class="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${active
            ? 'bg-primary text-white'
            : 'bg-surface text-ink-primary border border-border hover:bg-cream'
          }"
              >
                ${cat}
              </button>
            `;
      })
      .join('')}
      </div>

      <!-- Baris 3 Filter (Subkategori) -->
      ${subList
      ? `
        <div class="flex flex-wrap items-center gap-2 mb-4 shrink-0">
          ${subList.map((sub) => {
        const active = state.filterSubcategory === sub;
        return `
              <button
                onclick="setFilterSubcategory('${sub}')"
                class="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${active
            ? 'bg-primary text-white'
            : 'bg-surface text-ink-primary border border-border hover:bg-cream'
          }"
              >
                ${sub}
              </button>
            `;
      }).join('')}
        </div>
      `
      : ''
    }

      <!-- Grid Kartu Menu -->
      <div id="menu-grid-container" class="flex-1 overflow-y-auto custom-scroll pr-1 min-h-0">
        ${renderMenuGridHtml(filtered)}
      </div>
    </section>
  `;
}

// ============================================================================
// Right Panel: KS01 New Order vs KS02 Add to Open Bill
// ============================================================================

function renderRightOrderPanel() {
  // KS02 Mode: Tambah Pesanan Open Bill
  if (state.editingOpenBill) {
    const ob = state.editingOpenBill;
    const combinedItems = mergeItemsForStorage(ob.items, state.openBillAddedItems);
    const { subtotal, tax, total } = calculateTotalsFromItems(combinedItems);
    const hasChanges = state.openBillAddedItems.length > 0;

    return `
      <aside class="w-full md:w-[35%] bg-surface border-t md:border-t-0 md:border-l border-border flex flex-col h-full min-h-0">
        <!-- Header Open Bill -->
        <div class="p-5 border-b border-border shrink-0">
          <div class="flex items-center justify-between gap-2 mb-1">
            <div class="flex items-center gap-2 min-w-0">
              <h2 class="text-lg font-extrabold text-ink-primary leading-tight truncate">${escapeHtml(
      ob.customerName
    )}</h2>
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-accent/10 text-accent border border-accent/30 shrink-0">
                Open Bill
              </span>
            </div>
            <button
              onclick="cancelEditOpenBill()"
              class="px-2.5 py-1 rounded-lg border border-border bg-surface hover:bg-cream text-xs font-semibold text-ink-primary transition cursor-pointer shrink-0"
            >
              ← Kembali
            </button>
          </div>
          <p class="text-xs text-ink-secondary">${escapeHtml(ob.code)} · ${escapeHtml(
      ob.orderType
    )}</p>
        </div>

        <!-- Daftar Item: Item Lama Terkunci + Item Baru -->
        <div class="flex-1 overflow-y-auto custom-scroll p-5 space-y-2.5 min-h-0">
          <!-- Item Lama Terkunci (Asumsi 5) -->
          ${ob.items
        .map(
          (item) => `
            <div class="bg-[#F1F5F9] border border-border/80 rounded-xl px-3.5 py-3 flex items-center justify-between gap-3">
              <div class="min-w-0 flex-1">
                <p class="text-sm font-bold text-ink-primary truncate">${escapeHtml(
            item.name
          )}</p>
                <p class="text-[11px] text-ink-secondary">${escapeHtml(
            item.type
          )}</p>
              </div>
              <div class="flex items-center gap-3 shrink-0">
                <span class="text-xs font-bold text-ink-secondary">${item.qty}×</span>
                <span class="text-xs font-bold text-ink-primary w-20 text-right">${formatRupiah(
            item.price * item.qty
          )}</span>
              </div>
            </div>
          `
        )
        .join('')}

          <!-- Item Baru (Tambahan) -->
          ${state.openBillAddedItems.length > 0
        ? `
            <div class="pt-2 border-t border-dashed border-border space-y-2">
              ${state.openBillAddedItems
          .map(
            (item) => `
                <div class="py-2 flex items-center justify-between gap-2">
                  <div class="min-w-0 flex-1">
                    <p class="text-sm font-bold text-ink-primary truncate">${escapeHtml(
              item.name
            )}</p>
                    <p class="text-[11px] text-ink-secondary">${escapeHtml(
              item.type
            )}</p>
                  </div>

                  <div class="flex items-center gap-2 shrink-0">
                    <button
                      onclick="updateCartQty('${item.id}', -1)"
                      class="w-7 h-7 rounded-full border border-border flex items-center justify-center text-ink-primary hover:bg-cream transition cursor-pointer text-sm font-semibold"
                      aria-label="Kurangi jumlah"
                    >
                      −
                    </button>
                    <span class="w-5 text-center text-xs font-bold text-ink-primary">${item.qty
              }</span>
                    <button
                      onclick="updateCartQty('${item.id}', 1)"
                      class="w-7 h-7 rounded-full border border-border flex items-center justify-center text-ink-primary hover:bg-cream transition cursor-pointer text-sm font-semibold"
                      aria-label="Tambah jumlah"
                    >
                      +
                    </button>
                  </div>

                  <div class="text-right w-20 shrink-0">
                    <p class="text-xs font-bold text-ink-primary">${formatRupiah(
                item.price * item.qty
              )}</p>
                  </div>

                  <button
                    onclick="removeFromCart('${item.id}')"
                    class="p-1.5 rounded-lg border border-red-200 bg-red-50/60 text-red-600 hover:bg-red-100 transition cursor-pointer shrink-0"
                    aria-label="Hapus item"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7h6m-7 0V5a1 1 0 011-1h4a1 1 0 011 1v2" />
                    </svg>
                  </button>
                </div>
              `
          )
          .join('')}
            </div>
          `
        : ''
      }
        </div>

        <!-- Ringkasan Bawah & Tombol Konfirmasi -->
        <div class="p-5 border-t border-border bg-surface shrink-0">
          <div class="space-y-1.5 mb-3">
            <div class="flex items-center justify-between text-xs text-ink-secondary">
              <span>Total Harga Menu</span>
              <span class="font-semibold text-ink-primary">${formatRupiah(subtotal)}</span>
            </div>
            <div class="flex items-center justify-between text-xs text-ink-secondary">
              <span>Pajak (10%)</span>
              <span class="font-semibold text-ink-primary">${formatRupiah(tax)}</span>
            </div>
            <div class="flex items-center justify-between pt-2 border-t border-border">
              <span class="text-base font-bold text-ink-primary">Total Bayar</span>
              <span class="text-lg font-extrabold text-ink-primary">${formatRupiah(
        total
      )}</span>
            </div>
          </div>

          ${hasChanges
        ? `<p class="text-center text-xs font-medium text-accent mb-2.5">Ada perubahan yang belum dikonfirmasi.</p>`
        : `<p class="text-center text-xs text-ink-secondary mb-2.5">Pilih menu di kiri untuk menambah pesanan.</p>`
      }

          <button
            onclick="confirmOrder()"
            ${hasChanges ? '' : 'disabled'}
            class="w-full py-3.5 px-4 rounded-xl text-sm font-bold transition ${hasChanges
        ? 'bg-primary hover:bg-primary-hover text-white cursor-pointer'
        : 'bg-[#EAE8E1] text-ink-secondary cursor-not-allowed'
      }"
          >
            Konfirmasi Pesanan
          </button>
        </div>
      </aside>
    `;
  }

  // KS01 Mode: Transaksi Baru
  const { subtotal, tax, total } = calculateTotalsFromItems(state.cart);
  const canConfirm = state.cart.length > 0 && state.customerName.trim().length > 0;

  return `
    <aside class="w-full md:w-[35%] bg-surface border-t md:border-t-0 md:border-l border-border flex flex-col h-full min-h-0">
      <!-- Header Form (Jenis Transaksi & Nama Pelanggan) -->
      <div class="p-5 border-b border-border shrink-0">
        <p class="text-xs font-bold text-ink-primary mb-2">Jenis Transaksi Pesanan</p>
        <div class="grid grid-cols-2 gap-2.5 mb-4">
          ${['Dine In', 'Take Away']
      .map((type) => {
        const active = state.orderType === type;
        return `
                <button
                  onclick="setOrderType('${type}')"
                  class="py-2.5 px-3 rounded-xl text-xs font-semibold transition cursor-pointer ${active
            ? 'bg-primary text-white'
            : 'bg-surface text-ink-primary border border-border hover:bg-cream'
          }"
                >
                  ${type}
                </button>
              `;
      })
      .join('')}
        </div>

        <label for="customer-name-input" class="block text-xs font-bold text-ink-primary mb-1.5">
          Nama Pelanggan
        </label>
        <input
          id="customer-name-input"
          type="text"
          value="${escapeHtml(state.customerName)}"
          oninput="setCustomerName(this.value)"
          placeholder="Masukkan nama pelanggan"
          class="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-border text-sm text-ink-primary placeholder:text-ink-secondary focus:outline-none focus:border-primary transition"
        />
      </div>

      <!-- Daftar Item Pesanan -->
      <div class="flex-1 overflow-y-auto custom-scroll p-5 min-h-0">
        ${state.cart.length === 0
      ? `
          <div class="h-full min-h-[160px] flex items-center justify-center">
            <p class="text-sm text-ink-secondary">Belum ada pesanan</p>
          </div>
        `
      : `
          <div class="divide-y divide-border">
            ${state.cart
        .map(
          (item) => `
              <div class="py-3 first:pt-0 flex items-center justify-between gap-2">
                <div class="min-w-0 flex-1">
                  <p class="text-sm font-bold text-ink-primary truncate">${escapeHtml(
            item.name
          )}</p>
                  <p class="text-[11px] text-ink-secondary">${escapeHtml(item.type)}</p>
                </div>

                <div class="flex items-center gap-2 shrink-0">
                  <button
                    onclick="updateCartQty('${item.id}', -1)"
                    class="w-7 h-7 rounded-full border border-border flex items-center justify-center text-ink-primary hover:bg-cream transition cursor-pointer text-sm font-semibold"
                    aria-label="Kurangi jumlah"
                  >
                    −
                  </button>
                  <span class="w-5 text-center text-xs font-bold text-ink-primary">${item.qty
            }</span>
                  <button
                    onclick="updateCartQty('${item.id}', 1)"
                    class="w-7 h-7 rounded-full border border-border flex items-center justify-center text-ink-primary hover:bg-cream transition cursor-pointer text-sm font-semibold"
                    aria-label="Tambah jumlah"
                  >
                    +
                  </button>
                </div>

                <div class="text-right w-20 shrink-0">
                  <p class="text-xs font-bold text-ink-primary">${formatRupiah(
              item.price * item.qty
            )}</p>
                </div>

                <button
                  onclick="removeFromCart('${item.id}')"
                  class="p-1.5 rounded-lg border border-red-200 bg-red-50/60 text-red-600 hover:bg-red-100 transition cursor-pointer shrink-0"
                  aria-label="Hapus item"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7h6m-7 0V5a1 1 0 011-1h4a1 1 0 011 1v2" />
                  </svg>
                </button>
              </div>
            `
        )
        .join('')}
          </div>
        `
    }
      </div>

      <!-- Ringkasan Bawah & Tombol Konfirmasi -->
      <div class="p-5 border-t border-border bg-surface shrink-0">
        ${state.cart.length > 0
      ? `
          <div class="space-y-1.5 mb-4">
            <div class="flex items-center justify-between text-xs text-ink-secondary">
              <span>Total Harga Menu</span>
              <span class="font-semibold text-ink-primary">${formatRupiah(subtotal)}</span>
            </div>
            <div class="flex items-center justify-between text-xs text-ink-secondary">
              <span>Pajak (10%)</span>
              <span class="font-semibold text-ink-primary">${formatRupiah(tax)}</span>
            </div>
            <div class="flex items-center justify-between pt-2 border-t border-border">
              <span class="text-base font-bold text-ink-primary">Total Bayar</span>
              <span class="text-lg font-extrabold text-ink-primary">${formatRupiah(
        total
      )}</span>
            </div>
          </div>
        `
      : ''
    }

        <button
          id="confirm-order-btn"
          onclick="confirmOrder()"
          ${canConfirm ? '' : 'disabled'}
          class="w-full py-3.5 px-4 rounded-xl text-sm font-bold transition ${canConfirm
      ? 'bg-primary hover:bg-primary-hover text-white cursor-pointer'
      : 'bg-[#EAE8E1] text-ink-secondary cursor-not-allowed'
    }"
        >
          Konfirmasi Pesanan
        </button>
      </div>
    </aside>
  `;
}

// ============================================================================
// Secondary Nav Tabs (Open Bill KS02, Daftar Menu, Riwayat Pesanan)
// ============================================================================

function renderOpenBillListHtml(filteredBills) {
  if (filteredBills.length === 0) {
    const query = state.openBillSearch.trim();
    if (query) {
      return `
        <div class="bg-surface border border-border rounded-xl p-10 text-center">
          <p class="text-sm text-ink-secondary">
            Tidak ada Open Bill atas nama '${escapeHtml(
        query
      )}'. Periksa ejaan, atau mulai
            <button
              onclick="resetTransaction()"
              class="font-semibold text-ink-primary underline hover:text-primary cursor-pointer"
            >
              Transaksi Baru
            </button>.
          </p>
        </div>
      `;
    }
    return `
      <div class="bg-surface border border-border rounded-xl p-10 text-center">
        <p class="text-sm font-semibold text-ink-primary mb-1">Belum ada Open Bill berjalan</p>
        <p class="text-xs text-ink-secondary">Silakan mulai <button onclick="resetTransaction()" class="font-semibold text-primary underline cursor-pointer">Transaksi Baru</button>.</p>
      </div>
    `;
  }

  return `
    <div class="bg-surface border border-border rounded-xl divide-y divide-border overflow-hidden shadow-sm">
      ${filteredBills
      .map(
        (b) => `
          <div class="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-cream/50 transition">
            <div>
              <p class="text-sm font-semibold text-ink-primary">${escapeHtml(
          b.customerName
        )}</p>
              <p class="text-xs text-ink-secondary mt-0.5">${escapeHtml(
          b.code
        )} · ${escapeHtml(b.orderType)}</p>
            </div>

            <div class="flex items-center justify-between sm:justify-end gap-4">
              <span class="text-sm font-bold text-ink-primary">${formatRupiah(
          b.total
        )}</span>
              <div class="flex items-center gap-2">
                <button
                  onclick="openBillDetailModal('${escapeHtml(b.code)}')"
                  class="px-3.5 py-2 rounded-lg border border-border bg-surface hover:bg-cream text-ink-primary text-xs font-semibold transition cursor-pointer"
                >
                  Lihat Detail
                </button>
                <button
                  onclick="startAddOrderToOpenBill('${escapeHtml(b.code)}')"
                  class="px-3.5 py-2 rounded-lg bg-primary hover:bg-primary-hover text-white text-xs font-semibold transition cursor-pointer"
                >
                  Tambah Pesanan
                </button>
              </div>
            </div>
          </div>
        `
      )
      .join('')}
    </div>
  `;
}

function getFilteredOpenBills() {
  const allBills = readStorageArray(STORAGE_KEYS.OPEN_BILLS);
  const q = state.openBillSearch.trim().toLowerCase();
  return q
    ? allBills.filter(
      (b) =>
        b.customerName.toLowerCase().includes(q) ||
        b.code.toLowerCase().includes(q)
    )
    : allBills;
}

function renderOpenBillListPage() {
  const filteredBills = getFilteredOpenBills();

  return `
    <main class="flex-1 p-6 overflow-y-auto custom-scroll">
      <div class="w-full">
        <h1 class="text-xl font-extrabold text-ink-primary mb-4">Open Bill</h1>

        <!-- Search Bar: Cari berdasarkan Nama Pelanggan -->
        <div class="relative mb-5">
          <svg
            class="w-4 h-4 text-ink-secondary absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
          </svg>
          <input
            id="open-bill-search-input"
            type="text"
            value="${escapeHtml(state.openBillSearch)}"
            oninput="setOpenBillSearch(this.value)"
            placeholder="Cari berdasarkan Nama Pelanggan"
            class="w-full pl-11 pr-4 py-3 rounded-xl bg-surface border border-border text-sm text-ink-primary placeholder:text-ink-secondary focus:outline-none focus:border-primary transition"
          />
        </div>

        <!-- Daftar Baris Open Bill -->
        <div id="open-bill-list-container">
          ${renderOpenBillListHtml(filteredBills)}
        </div>
      </div>
    </main>
  `;
}

function renderReadOnlyMenuCard(item) {
  const badgeHtml = getBadgeHtml(item.badge, 'sm');

  return `
    <article class="bg-surface border border-border rounded-xl p-3.5 flex flex-col justify-between shadow-sm hover:border-primary/40 transition">
      <div>
        <div class="aspect-[16/10] w-full rounded-lg overflow-hidden bg-[#EAE8E1] mb-3">
          <img
            src="${item.image}"
            alt="${escapeHtml(item.name)}"
            onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
            class="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <h3 class="text-sm font-bold text-ink-primary leading-snug mb-1.5">${escapeHtml(
    item.name
  )}</h3>
        <div class="min-h-[22px] mb-1">
          ${badgeHtml}
        </div>
      </div>

      <div>
        <p class="text-right text-sm font-bold text-ink-primary mb-3">${formatRupiah(
    item.price
  )}</p>
        <button
          onclick="openDetailModal('${item.id}')"
          class="w-full py-2 px-3 rounded-lg border border-border bg-surface hover:bg-cream text-ink-primary text-xs font-semibold transition cursor-pointer"
        >
          Detail
        </button>
      </div>
    </article>
  `;
}

function renderDaftarMenuGridHtml(filtered) {
  return filtered.length > 0
    ? `
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 pb-6">
        ${filtered.map(renderReadOnlyMenuCard).join('')}
      </div>
    `
    : `
      <div class="h-48 flex flex-col items-center justify-center text-center bg-surface border border-border rounded-xl p-6">
        <p class="text-sm font-semibold text-ink-primary mb-1">Menu tidak ditemukan</p>
        <p class="text-xs text-ink-secondary">Coba ubah filter kategori atau kata kunci pencarian.</p>
      </div>
    `;
}

function renderDaftarMenuPage() {
  const filtered = getFilteredMenu();
  const categories = CATEGORIES[state.filterType] || [];
  const subList =
    state.filterType === 'Non Prasmanan'
      ? SUBCATEGORIES[state.filterCategory] || null
      : null;

  const breadcrumbParts = [state.filterType];
  if (state.filterCategory !== 'Semua') {
    breadcrumbParts.push(state.filterCategory);
  }
  if (subList && state.filterSubcategory !== 'Semua') {
    breadcrumbParts.push(state.filterSubcategory);
  }
  const breadcrumbText = breadcrumbParts.join('  ›  ');

  return `
    <main class="flex-1 p-5 md:p-6 overflow-y-auto custom-scroll">
      <div class="w-full">
        <!-- Header Halaman + Search Bar -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <div>
            <h1 class="text-xl font-extrabold text-ink-primary">Daftar Menu</h1>
            <p class="text-xs text-ink-secondary mt-0.5">Katalog menu Kopi Desa</p>
          </div>
          <div class="relative w-full sm:w-80">
            <svg
              class="w-4 h-4 text-ink-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
            </svg>
            <input
              id="menu-search-input"
              type="text"
              value="${escapeHtml(state.searchQuery)}"
              oninput="setSearchQuery(this.value)"
              placeholder="Cari nama menu..."
              class="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface border border-border text-sm text-ink-primary placeholder:text-ink-secondary focus:outline-none focus:border-primary transition"
            />
          </div>
        </div>

        <!-- Baris 1 Filter (Tab): Prasmanan / Non Prasmanan -->
        <div class="flex items-center gap-6 border-b border-border mb-3.5">
          ${['Prasmanan', 'Non Prasmanan']
      .map((type) => {
        const active = state.filterType === type;
        return `
                <button
                  onclick="setFilterType('${type}')"
                  class="pb-2.5 text-sm font-semibold border-b-2 transition cursor-pointer ${active
            ? 'border-primary text-ink-primary'
            : 'border-transparent text-ink-secondary hover:text-ink-primary'
          }"
                >
                  ${type}
                </button>
              `;
      })
      .join('')}
        </div>

        <!-- Baris 2 Filter (Chip Kategori) -->
        <div class="flex flex-wrap items-center gap-2 mb-3">
          ${categories
      .map((cat) => {
        const active = state.filterCategory === cat;
        return `
                <button
                  onclick="setFilterCategory('${cat}')"
                  class="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${active
            ? 'bg-primary text-white'
            : 'bg-surface text-ink-primary border border-border hover:bg-cream'
          }"
                >
                  ${cat}
                </button>
              `;
      })
      .join('')}
        </div>

        <!-- Baris 3 Filter (Subkategori) -->
        ${subList
      ? `
          <div class="flex flex-wrap items-center gap-2 mb-3">
            ${subList.map((sub) => {
        const active = state.filterSubcategory === sub;
        return `
                <button
                  onclick="setFilterSubcategory('${sub}')"
                  class="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${active
            ? 'bg-primary text-white'
            : 'bg-surface text-ink-primary border border-border hover:bg-cream'
          }"
                >
                  ${sub}
                </button>
              `;
      }).join('')}
          </div>
        `
      : ''
    }

        <!-- Breadcrumb Kategori -->
        <p class="text-xs font-medium text-ink-secondary mb-4">${escapeHtml(
      breadcrumbText
    )}</p>

        <!-- Grid Kartu Menu Baca-Saja -->
        <div id="daftar-menu-grid-container">
          ${renderDaftarMenuGridHtml(filtered)}
        </div>
      </div>
    </main>
  `;
}

function getFilteredHistory() {
  const allHistory = readStorageArray(STORAGE_KEYS.ORDER_HISTORY);
  const q = state.historySearch.trim().toLowerCase();
  return q
    ? allHistory.filter(
      (h) =>
        h.customerName.toLowerCase().includes(q) ||
        h.code.toLowerCase().includes(q)
    )
    : allHistory;
}

function renderRiwayatListHtml(history) {
  if (history.length === 0) {
    const q = state.historySearch.trim();
    return `
      <div class="bg-surface border border-border rounded-xl p-10 text-center">
        <p class="text-sm font-semibold text-ink-primary mb-1">
          ${q ? `Tidak ada riwayat pesanan atas nama '${escapeHtml(q)}'` : 'Belum ada riwayat transaksi selesai'}
        </p>
        <p class="text-xs text-ink-secondary">Transaksi yang telah dilunasi (Closed Bill) akan muncul di sini.</p>
      </div>
    `;
  }

  return `
    <div class="bg-surface border border-border rounded-xl divide-y divide-border overflow-hidden shadow-sm">
      ${history
      .map(
        (h) => `
        <button
          onclick="openHistoryDetailModal('${escapeHtml(h.code)}')"
          class="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-cream/60 transition cursor-pointer"
        >
          <div>
            <p class="text-sm font-semibold text-ink-primary">${escapeHtml(
          h.customerName
        )}</p>
            <p class="text-xs text-ink-secondary mt-0.5">${escapeHtml(
          h.code
        )} · ${escapeHtml(h.orderType)} · ${escapeHtml(
          h.paymentMethod || 'Tunai'
        )}</p>
          </div>
          <span class="text-sm font-bold text-ink-primary shrink-0">${formatRupiah(
          h.total
        )}</span>
        </button>
      `
      )
      .join('')}
    </div>
  `;
}

function renderRiwayatPesananPage() {
  const filteredHistory = getFilteredHistory();

  return `
    <main class="flex-1 p-6 overflow-y-auto custom-scroll">
      <div class="w-full">
        <h1 class="text-xl font-extrabold text-ink-primary mb-4">Riwayat Pesanan</h1>

        <!-- Search Bar: Cari berdasarkan Nama Pelanggan -->
        <div class="relative mb-5">
          <svg
            class="w-4 h-4 text-ink-secondary absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
          </svg>
          <input
            id="history-search-input"
            type="text"
            value="${escapeHtml(state.historySearch)}"
            oninput="setHistorySearch(this.value)"
            placeholder="Cari berdasarkan Nama Pelanggan"
            class="w-full pl-11 pr-4 py-3 rounded-xl bg-surface border border-border text-sm text-ink-primary placeholder:text-ink-secondary focus:outline-none focus:border-primary transition"
          />
        </div>

        <div id="riwayat-list-container">
          ${renderRiwayatListHtml(filteredHistory)}
        </div>
      </div>
    </main>
  `;
}

function renderSecondaryTab() {
  if (state.activeNav === 'Open Bill') {
    if (state.editingOpenBill) {
      return `
        <main class="flex-1 flex flex-col md:flex-row md:h-[calc(100vh-57px)] overflow-hidden min-h-0">
          ${renderLeftMenuPanel()}
          ${renderRightOrderPanel()}
        </main>
      `;
    }
    return renderOpenBillListPage();
  }

  if (state.activeNav === 'Daftar Menu') {
    return renderDaftarMenuPage();
  }

  return renderRiwayatPesananPage();
}

// ============================================================================
// Modals (Layar 3, Layar 4, Layar 6, Detail Open Bill, Tambahan Pesanan KS02)
// ============================================================================

function renderModals() {
  const modalRoot = document.getElementById('modal-root');

  // Layar 3: Pop-up Detail Menu
  if (state.detailMenuId) {
    const menu = MENU_ITEMS.find((m) => m.id === state.detailMenuId);
    if (!menu) {
      modalRoot.innerHTML = '';
      return;
    }

    const badgeHtml = getBadgeHtml(menu.badge, 'md');

    modalRoot.innerHTML = `
      <div class="fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px] flex items-center justify-center p-4" onclick="closeDetailModal()">
        <div class="bg-surface border border-border rounded-xl max-w-xl w-full p-5 shadow-xl flex flex-col sm:flex-row gap-5" onclick="event.stopPropagation()">
          <div class="w-full sm:w-56 aspect-[4/3] sm:aspect-square rounded-xl overflow-hidden bg-[#EAE8E1] shrink-0">
            <img
              src="${menu.image}"
              alt="${escapeHtml(menu.name)}"
              onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
              class="w-full h-full object-cover"
            />
          </div>
          <div class="flex-1 flex flex-col justify-between">
            <div>
              <h2 class="text-xl font-bold text-ink-primary mb-2">${escapeHtml(
      menu.name
    )}</h2>
              ${badgeHtml ? `<div class="mb-3">${badgeHtml}</div>` : ''}
              <p class="text-sm text-ink-secondary leading-relaxed mb-4">${escapeHtml(
      menu.description
    )}</p>
              <p class="text-lg font-extrabold text-ink-primary">${formatRupiah(
      menu.price
    )}</p>
            </div>
            <div class="flex justify-end mt-5">
              <button
                onclick="closeDetailModal()"
                class="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
    return;
  }

  // Modal Lihat Detail Riwayat Pesanan (Closed Bill - Hal. 30)
  if (state.detailHistoryCode) {
    const history = readStorageArray(STORAGE_KEYS.ORDER_HISTORY);
    const h = history.find((item) => item.code === state.detailHistoryCode);
    if (!h) {
      modalRoot.innerHTML = '';
      return;
    }

    modalRoot.innerHTML = `
      <div class="fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px] flex items-center justify-center p-4" onclick="closeHistoryDetailModal()">
        <div class="bg-surface border border-border rounded-xl max-w-lg w-full p-6 shadow-xl" onclick="event.stopPropagation()">
          <div class="flex items-start justify-between gap-3 mb-4">
            <div>
              <h2 class="text-lg font-bold text-ink-primary">${escapeHtml(
      h.customerName
    )}</h2>
              <p class="text-xs text-ink-secondary">${escapeHtml(
      h.code
    )} · ${escapeHtml(h.orderType)} · ${escapeHtml(
      h.paymentMethod || 'Tunai'
    )}</p>
            </div>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-primary/10 text-primary border border-primary/30">
              Closed Bill
            </span>
          </div>

          <div class="divide-y divide-border mb-4 max-h-56 overflow-y-auto custom-scroll">
            ${(h.items || [])
        .map(
          (item) => `
              <div class="py-2.5 flex items-center justify-between text-sm">
                <div>
                  <p class="font-semibold text-ink-primary">${escapeHtml(
            item.name
          )}</p>
                  <p class="text-[11px] text-ink-secondary">${escapeHtml(
            item.type
          )}</p>
                </div>
                <div class="flex items-center gap-4">
                  <span class="text-xs text-ink-secondary font-semibold">${item.qty}×</span>
                  <span class="font-bold text-ink-primary w-20 text-right">${formatRupiah(
            item.price * item.qty
          )}</span>
                </div>
              </div>
            `
        )
        .join('')}
          </div>

          <div class="space-y-1.5 pt-3 border-t border-border mb-5">
            <div class="flex items-center justify-between text-xs text-ink-secondary">
              <span>Total Harga Menu</span>
              <span class="font-semibold text-ink-primary">${formatRupiah(
          h.subtotal
        )}</span>
            </div>
            <div class="flex items-center justify-between text-xs text-ink-secondary">
              <span>Pajak (10%)</span>
              <span class="font-semibold text-ink-primary">${formatRupiah(
          h.tax
        )}</span>
            </div>
            <div class="flex items-center justify-between pt-2 border-t border-border">
              <span class="text-sm font-bold text-ink-primary">Total Bayar</span>
              <span class="text-lg font-extrabold text-ink-primary">${formatRupiah(
          h.total
        )}</span>
            </div>
          </div>

          <button
            onclick="closeHistoryDetailModal()"
            class="w-full py-3 px-4 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    `;
    return;
  }

  // Modal Lihat Detail Open Bill (KS02)
  if (state.detailOpenBillCode) {
    const bills = readStorageArray(STORAGE_KEYS.OPEN_BILLS);
    const ob = bills.find((b) => b.code === state.detailOpenBillCode);
    if (!ob) {
      modalRoot.innerHTML = '';
      return;
    }

    modalRoot.innerHTML = `
      <div class="fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px] flex items-center justify-center p-4" onclick="closeOpenBillDetailModal()">
        <div class="bg-surface border border-border rounded-xl max-w-lg w-full p-6 shadow-xl" onclick="event.stopPropagation()">
          <div class="flex items-start justify-between gap-3 mb-4">
            <div>
              <h2 class="text-lg font-bold text-ink-primary">${escapeHtml(
      ob.customerName
    )}</h2>
              <p class="text-xs text-ink-secondary">${escapeHtml(
      ob.code
    )} · ${escapeHtml(ob.orderType)}</p>
            </div>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-accent/10 text-accent border border-accent/30">
              Open Bill
            </span>
          </div>

          <div class="divide-y divide-border mb-4 max-h-56 overflow-y-auto custom-scroll">
            ${ob.items
        .map(
          (item) => `
              <div class="py-2.5 flex items-center justify-between text-sm">
                <div>
                  <p class="font-semibold text-ink-primary">${escapeHtml(
            item.name
          )} ×${item.qty}</p>
                  <p class="text-[11px] text-ink-secondary">${escapeHtml(
            item.type
          )}</p>
                </div>
                <span class="font-bold text-ink-primary">${formatRupiah(
            item.price * item.qty
          )}</span>
              </div>
            `
        )
        .join('')}
          </div>

          <div class="space-y-1.5 pt-3 border-t border-border mb-5">
            <div class="flex items-center justify-between text-xs text-ink-secondary">
              <span>Total Harga Menu</span>
              <span class="font-semibold text-ink-primary">${formatRupiah(
          ob.subtotal
        )}</span>
            </div>
            <div class="flex items-center justify-between text-xs text-ink-secondary">
              <span>Pajak (10%)</span>
              <span class="font-semibold text-ink-primary">${formatRupiah(
          ob.tax
        )}</span>
            </div>
            <div class="flex items-center justify-between pt-2 border-t border-border">
              <span class="text-sm font-bold text-ink-primary">Total Bayar</span>
              <span class="text-lg font-extrabold text-ink-primary">${formatRupiah(
          ob.total
        )}</span>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <button
              onclick="closeOpenBillDetailModal()"
              class="py-2.5 px-3 rounded-xl border border-border bg-surface hover:bg-cream text-ink-primary text-xs font-semibold transition cursor-pointer"
            >
              Tutup
            </button>
            <button
              onclick="payOpenBill('${escapeHtml(ob.code)}')"
              class="py-2.5 px-3 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-semibold transition cursor-pointer"
            >
              Bayar Sekarang
            </button>
          </div>
        </div>
      </div>
    `;
    return;
  }

  // Layar 4 (KS01) & Layar Konfirmasi Tambahan (KS02)
  if (state.showConfirmModal && state.currentOrder) {
    const o = state.currentOrder;
    const isAdditional = state.isAdditionalOrderModal;

    const itemRowsHtml = isAdditional
      ? `
        ${o.lockedItems
        .map(
          (item) => `
          <div class="py-2.5 flex items-center justify-between text-sm">
            <span class="font-semibold text-ink-primary">${escapeHtml(
            item.name
          )} ×${item.qty}</span>
            <span class="text-xs text-ink-secondary"></span>
          </div>
        `
        )
        .join('')}
        ${o.addedItems
        .map((item) => {
          const queueText =
            item.type === 'Non Prasmanan'
              ? 'Masuk antrean'
              : 'Tidak masuk antrean';
          const queueColor =
            item.type === 'Non Prasmanan'
              ? 'text-primary font-semibold'
              : 'text-ink-secondary';
          return `
            <div class="py-2.5 flex items-center justify-between text-sm">
              <span class="font-semibold text-ink-primary">${escapeHtml(
            item.name
          )} ×${item.qty}</span>
              <span class="text-xs ${queueColor}">${queueText}</span>
            </div>
          `;
        })
        .join('')}
      `
      : o.items
        .map((item) => {
          const queueText =
            item.type === 'Non Prasmanan'
              ? 'Masuk antrean'
              : 'Tidak masuk antrean';
          const queueColor =
            item.type === 'Non Prasmanan'
              ? 'text-primary font-semibold'
              : 'text-ink-secondary';
          return `
            <div class="py-2.5 flex items-center justify-between text-sm">
              <span class="font-semibold text-ink-primary">${escapeHtml(
            item.name
          )} ×${item.qty}</span>
              <span class="text-xs ${queueColor}">${queueText}</span>
            </div>
          `;
        })
        .join('');

    modalRoot.innerHTML = `
      <div class="fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px] flex items-center justify-center p-4">
        <div class="bg-surface border border-border rounded-xl max-w-lg w-full p-6 shadow-xl">
          <div class="flex flex-col items-center text-center mb-5">
            <div class="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center mb-3">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 class="text-lg font-bold text-ink-primary">
              ${isAdditional
        ? 'Tambahan pesanan dikonfirmasi'
        : 'Pesanan dikonfirmasi'
      }
            </h2>
          </div>

          <div class="bg-cream border border-border rounded-xl p-4 text-center mb-5">
            <p class="text-[11px] font-semibold uppercase tracking-wider text-ink-secondary mb-1">Kode Pesanan</p>
            <p class="text-2xl font-extrabold text-ink-primary tracking-tight mb-1">${escapeHtml(
        o.code
      )}</p>
            <p class="text-xs text-ink-secondary">${escapeHtml(
        o.customerName
      )} · ${escapeHtml(o.orderType)}</p>
            ${isAdditional
        ? `<p class="text-[11px] text-ink-secondary mt-1">Kode sama dengan pesanan sebelumnya.</p>`
        : ''
      }
          </div>

          <div class="divide-y divide-border mb-5 max-h-48 overflow-y-auto custom-scroll">
            ${itemRowsHtml}
          </div>

          <div class="flex items-center justify-between pt-3 border-t border-border mb-6">
            <span class="text-sm font-semibold text-ink-primary">Total Bayar</span>
            <span class="text-xl font-extrabold text-ink-primary">${formatRupiah(
        o.total
      )}</span>
          </div>

          ${
            o.orderType === 'Take Away'
              ? `
                <button
                  onclick="openPaymentModal()"
                  class="w-full py-3.5 px-4 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition cursor-pointer"
                >
                  Bayar Sekarang
                </button>
              `
              : `
                <div class="grid grid-cols-2 gap-3">
                  <button
                    onclick="saveAsOpenBill()"
                    class="py-3 px-4 rounded-xl border border-border bg-surface hover:bg-cream text-ink-primary text-xs sm:text-sm font-semibold transition cursor-pointer"
                  >
                    Simpan sebagai Open Bill
                  </button>
                  <button
                    onclick="openPaymentModal()"
                    class="py-3 px-4 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs sm:text-sm font-semibold transition cursor-pointer"
                  >
                    Bayar Sekarang
                  </button>
                </div>
              `
          }
        </div>
      </div>
    `;
    return;
  }

  // Layar 6: Modal Pembayaran (Tunai, Debit, Kredit, QRIS)
  if (state.showPaymentModal && state.currentOrder) {
    const o = state.currentOrder;
    const quickCash = getQuickCashOptions(o.total);
    const change = state.cashInput - o.total;
    const isTunaiValid = state.paymentMethod !== 'Tunai' || state.cashInput >= o.total;
    const canPay = state.paymentMethod === 'QRIS' ? false : isTunaiValid;

    modalRoot.innerHTML = `
      <div class="fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px] flex items-center justify-center p-4">
        <div class="bg-surface border border-border rounded-xl max-w-lg w-full p-6 shadow-xl">
          <!-- Header: Batal | Total Bayar | Bayar -->
          <div class="flex items-center justify-between pb-4 border-b border-border mb-4">
            <button
              onclick="closePaymentModal()"
              class="px-4 py-1.5 rounded-lg border border-border bg-surface hover:bg-cream text-xs font-semibold text-ink-primary transition cursor-pointer"
            >
              Batal
            </button>
            <span class="text-base font-extrabold text-ink-primary">
              Total Bayar ${formatRupiah(o.total)}
            </span>
            <button
              id="pay-submit-btn"
              onclick="completePayment()"
              ${canPay ? '' : 'disabled'}
              class="px-4 py-1.5 rounded-lg text-xs font-semibold transition ${canPay
        ? 'bg-primary hover:bg-primary-hover text-white cursor-pointer'
        : 'bg-[#EAE8E1] text-ink-secondary cursor-not-allowed'
      }"
            >
              Bayar
            </button>
          </div>

          <p class="text-left text-xs text-ink-secondary mb-5">
            ${escapeHtml(o.customerName)} · ${escapeHtml(o.code)} · ${escapeHtml(
        o.orderType
      )}
          </p>

          <!-- Metode Pembayaran -->
          <div class="mb-5">
            <p class="text-xs font-bold text-ink-primary mb-2">Metode Pembayaran</p>
            <div class="grid grid-cols-4 gap-2">
              ${['Tunai', 'Debit', 'Kredit', 'QRIS']
        .map((m) => {
          const active = state.paymentMethod === m;
          return `
                    <button
                      onclick="selectPaymentMethod('${m}')"
                      class="py-2.5 px-2 rounded-xl text-xs font-semibold transition cursor-pointer ${active
              ? 'bg-primary text-white'
              : 'bg-surface text-ink-primary border border-border hover:bg-cream'
            }"
                    >
                      ${m}
                    </button>
                  `;
        })
        .join('')}
            </div>
          </div>

          <!-- Konten Dinamis Metode Pembayaran -->
          ${state.paymentMethod === 'Tunai'
        ? `
            <div>
              <p class="text-xs font-bold text-ink-primary mb-2">Uang yang Dibayarkan</p>
              <div id="quick-cash-buttons" class="flex flex-wrap gap-2 mb-3">
                ${quickCash
          .map((opt) => {
            const active = state.cashInput === opt.amount;
            return `
                      <button
                        onclick="setCashInput(${opt.amount})"
                        class="px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${active
                ? 'bg-primary text-white'
                : 'bg-surface text-ink-primary border border-border hover:bg-cream'
              }"
                      >
                        ${opt.label}
                      </button>
                    `;
          })
          .join('')}
              </div>

              <div class="mb-4">
                <input
                  id="cash-amount-input"
                  type="text"
                  inputmode="numeric"
                  value="Rp ${state.cashInput.toLocaleString('id-ID')}"
                  oninput="setCashInputFromText(this.value)"
                  class="w-full px-4 py-2.5 rounded-xl bg-surface border border-border text-right text-sm font-bold text-ink-primary focus:outline-none focus:border-primary"
                />
              </div>

              <div id="cash-change-section" class="pt-3 border-t border-border">
                ${change >= 0
          ? `
                  <div class="flex items-center justify-between">
                    <span class="text-sm font-medium text-ink-secondary">Kembalian</span>
                    <span class="text-lg font-extrabold text-ink-primary">${formatRupiah(
            change
          )}</span>
                  </div>
                `
          : `
                  <p class="text-sm font-semibold text-red-600">
                    Uang yang Dibayarkan kurang ${formatRupiah(o.total - state.cashInput)}
                  </p>
                `
        }
              </div>
            </div>
          `
        : state.paymentMethod === 'QRIS'
          ? `
            <div class="py-5 px-4 rounded-xl bg-cream border border-border text-center space-y-3">
              <p class="text-sm font-semibold text-ink-primary">
                Kode QRIS tampil di layar pembeli.
              </p>
              <p class="text-xs text-ink-secondary">
                Menunggu pembayaran QRIS...
              </p>
              <div class="flex flex-wrap items-center justify-center gap-2 pt-2">
                <a
                  href="./customer.html"
                  target="_blank"
                  rel="noopener"
                  class="px-3.5 py-2 rounded-lg border border-border bg-surface hover:bg-cream text-xs font-semibold text-ink-primary transition"
                >
                  Buka Layar Pembeli
                </a>
                <button
                  onclick="completePayment()"
                  class="px-3.5 py-2 rounded-lg bg-primary hover:bg-primary-hover text-white text-xs font-semibold transition cursor-pointer"
                >
                  Simulasi QRIS Diterima
                </button>
              </div>
            </div>
          `
          : `
            <div class="py-5 px-4 rounded-xl ${state.cardPaymentFailed
            ? 'bg-red-50/70 border border-red-200'
            : 'bg-cream border border-border'
          } text-center space-y-3">
              ${state.cardPaymentFailed
            ? `
                <p class="text-sm font-semibold text-red-600">
                  Pembayaran ${state.paymentMethod} gagal. Coba lagi atau pilih metode lain.
                </p>
                <button
                  onclick="retryCardPayment()"
                  class="px-3.5 py-1.5 rounded-lg border border-red-200 bg-surface hover:bg-red-50 text-xs font-semibold text-red-600 transition cursor-pointer"
                >
                  Coba Lagi
                </button>
              `
            : `
                <div>
                  <p class="text-sm font-semibold text-ink-primary mb-1">
                    Tempelkan atau masukkan kartu pada mesin EDC.
                  </p>
                  <p class="text-xs text-ink-secondary">
                    Pembayaran akan diproses lewat ${state.paymentMethod}.
                  </p>
                </div>
                <button
                  onclick="simulateCardFail()"
                  class="px-3 py-1.5 rounded-lg border border-border bg-surface hover:bg-cream text-[11px] font-semibold text-ink-secondary transition cursor-pointer"
                >
                  Simulasikan Gagal
                </button>
              `
          }
            </div>
          `
      }
        </div>
      </div>
    `;
    return;
  }

  modalRoot.innerHTML = '';
}

// ============================================================================
// Main Render Orchestrator
// ============================================================================

function render() {
  if (isCustomerView()) {
    renderCustomerView();
    return;
  }

  ensureDefaultOpenBillsSeeded();

  const app = document.getElementById('app');

  let bodyHtml = '';
  if (state.screenStatus) {
    bodyHtml = renderStatusScreen(state.screenStatus);
  } else if (state.activeNav !== 'Transaksi') {
    bodyHtml = renderSecondaryTab();
  } else {
    bodyHtml = `
      <main class="flex-1 flex flex-col md:flex-row md:h-[calc(100vh-57px)] overflow-hidden min-h-0">
        ${renderLeftMenuPanel()}
        ${renderRightOrderPanel()}
      </main>
    `;
  }

  app.innerHTML = `
    ${renderTopBar()}
    ${bodyHtml}
  `;

  renderModals();
}

// ============================================================================
// Global Event Handlers
// ============================================================================

window.setActiveNav = function (tab) {
  state.activeNav = tab;
  state.screenStatus = null;
  state.editingOpenBill = null;
  state.openBillAddedItems = [];
  state.detailOpenBillCode = null;
  render();
};

window.setSearchQuery = function (val) {
  state.searchQuery = val;
  const filtered = getFilteredMenu();
  const menuGrid = document.getElementById('menu-grid-container');
  if (menuGrid) {
    menuGrid.innerHTML = renderMenuGridHtml(filtered);
  }
  const daftarMenuGrid = document.getElementById('daftar-menu-grid-container');
  if (daftarMenuGrid) {
    daftarMenuGrid.innerHTML = renderDaftarMenuGridHtml(filtered);
  }
};

window.setOpenBillSearch = function (val) {
  state.openBillSearch = val;
  const listContainer = document.getElementById('open-bill-list-container');
  if (listContainer) {
    listContainer.innerHTML = renderOpenBillListHtml(getFilteredOpenBills());
  }
};

window.setHistorySearch = function (val) {
  state.historySearch = val;
  const listContainer = document.getElementById('riwayat-list-container');
  if (listContainer) {
    listContainer.innerHTML = renderRiwayatListHtml(getFilteredHistory());
  }
};

window.openHistoryDetailModal = function (code) {
  state.detailHistoryCode = code;
  renderModals();
};

window.closeHistoryDetailModal = function () {
  state.detailHistoryCode = null;
  renderModals();
};

window.simulateCardFail = function () {
  state.cardPaymentFailed = true;
  renderModals();
};

window.retryCardPayment = function () {
  state.cardPaymentFailed = false;
  renderModals();
};

window.setFilterType = function (type) {
  state.filterType = type;
  state.filterCategory = type === 'Prasmanan' ? 'Lauk' : 'Semua';
  state.filterSubcategory = 'Semua';
  render();
};

window.setFilterCategory = function (cat) {
  state.filterCategory = cat;
  state.filterSubcategory = 'Semua';
  render();
};

window.setFilterSubcategory = function (sub) {
  state.filterSubcategory = sub;
  render();
};

window.setOrderType = function (type) {
  state.orderType = type;
  render();
};

window.setCustomerName = function (val) {
  state.customerName = val;
  const btn = document.getElementById('confirm-order-btn');
  if (btn) {
    const canConfirm = state.cart.length > 0 && state.customerName.trim().length > 0;
    btn.disabled = !canConfirm;
    btn.className = `w-full py-3.5 px-4 rounded-xl text-sm font-bold transition ${canConfirm
        ? 'bg-primary hover:bg-primary-hover text-white cursor-pointer'
        : 'bg-[#EAE8E1] text-ink-secondary cursor-not-allowed'
      }`;
  }
};

window.addToCart = addToCart;
window.updateCartQty = updateCartQty;
window.removeFromCart = removeFromCart;
window.confirmOrder = confirmOrder;
window.saveAsOpenBill = saveAsOpenBill;
window.openPaymentModal = openPaymentModal;
window.selectPaymentMethod = selectPaymentMethod;
window.completePayment = completePayment;
window.resetTransaction = resetTransaction;

window.openDetailModal = function (menuId) {
  state.detailMenuId = menuId;
  renderModals();
};

window.closeDetailModal = function () {
  state.detailMenuId = null;
  renderModals();
};

window.openBillDetailModal = function (code) {
  state.detailOpenBillCode = code;
  renderModals();
};

window.closeOpenBillDetailModal = function () {
  state.detailOpenBillCode = null;
  renderModals();
};

window.startAddOrderToOpenBill = function (code) {
  const bills = readStorageArray(STORAGE_KEYS.OPEN_BILLS);
  const found = bills.find((b) => b.code === code);
  if (!found) return;

  state.detailOpenBillCode = null;
  state.activeNav = 'Open Bill';
  state.editingOpenBill = JSON.parse(JSON.stringify(found));
  state.openBillAddedItems = [];
  state.screenStatus = null;
  render();
};

window.cancelEditOpenBill = function () {
  state.editingOpenBill = null;
  state.openBillAddedItems = [];
  render();
};

window.closePaymentModal = function () {
  state.showPaymentModal = false;
  if (state.paymentSource === 'confirm') {
    state.showConfirmModal = true;
  }
  localStorage.removeItem(STORAGE_KEYS.QRIS_DISPLAY);
  renderModals();
};

function updatePaymentCashUI() {
  if (!state.currentOrder) return;
  const o = state.currentOrder;
  const change = state.cashInput - o.total;
  const isTunaiValid = state.cashInput >= o.total;

  const input = document.getElementById('cash-amount-input');
  if (input) {
    input.value = 'Rp ' + state.cashInput.toLocaleString('id-ID');
  }

  const changeSection = document.getElementById('cash-change-section');
  if (changeSection) {
    changeSection.innerHTML =
      change >= 0
        ? `
        <div class="flex items-center justify-between">
          <span class="text-sm font-medium text-ink-secondary">Kembalian</span>
          <span class="text-lg font-extrabold text-ink-primary">${formatRupiah(
          change
        )}</span>
        </div>
      `
        : `
        <p class="text-sm font-semibold text-red-600">
          Uang yang Dibayarkan kurang ${formatRupiah(o.total - state.cashInput)}
        </p>
      `;
  }

  const payBtn = document.getElementById('pay-submit-btn');
  if (payBtn) {
    payBtn.disabled = !isTunaiValid;
    payBtn.className = `px-4 py-1.5 rounded-lg text-xs font-semibold transition ${isTunaiValid
        ? 'bg-primary hover:bg-primary-hover text-white cursor-pointer'
        : 'bg-[#EAE8E1] text-ink-secondary cursor-not-allowed'
      }`;
  }

  const quickCashWrap = document.getElementById('quick-cash-buttons');
  if (quickCashWrap) {
    const quickCash = getQuickCashOptions(o.total);
    quickCashWrap.innerHTML = quickCash
      .map((opt) => {
        const active = state.cashInput === opt.amount;
        return `
          <button
            onclick="setCashInput(${opt.amount})"
            class="px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${active
            ? 'bg-primary text-white'
            : 'bg-surface text-ink-primary border border-border hover:bg-cream'
          }"
          >
            ${opt.label}
          </button>
        `;
      })
      .join('');
  }
}

window.setCashInputFromText = function (rawValue) {
  const digits = String(rawValue).replace(/\D/g, '');
  state.cashInput = digits ? parseInt(digits, 10) : 0;
  updatePaymentCashUI();
};

window.setCashInput = function (val) {
  state.cashInput = Number.isNaN(val) ? 0 : Math.max(0, val);
  updatePaymentCashUI();
};

window.payOpenBill = function (code) {
  const bills = readStorageArray(STORAGE_KEYS.OPEN_BILLS);
  const found = bills.find((b) => b.code === code);
  if (!found) return;
  state.detailOpenBillCode = null;
  state.currentOrder = JSON.parse(JSON.stringify(found));
  state.showPaymentModal = true;
  state.paymentSource = 'detail';
  state.paymentMethod = 'Tunai';
  state.cashInput = found.total;
  render();
};

// Cross-tab sync for QRIS customer screen
window.addEventListener('storage', (e) => {
  if (e.key !== STORAGE_KEYS.QRIS_DISPLAY) return;

  if (isCustomerView()) {
    renderCustomerView();
    return;
  }

  try {
    const data = JSON.parse(e.newValue || 'null');
    if (
      data &&
      data.status === 'paid' &&
      state.showPaymentModal &&
      state.paymentMethod === 'QRIS'
    ) {
      completePayment();
    }
  } catch {
    // ignore
  }
});

// Initial Render
render();
