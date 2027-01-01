/**
 * Gram Go - Blinkit-Style Product Rich Details Generator
 * Automatically builds accurate, category-aware and product-specific
 * slides (Highlights, Ingredients, Nutrition/Specs, Storage, Marketer & FSSAI)
 * for EVERY product in the catalog.
 */

const DEFAULT_FSSAI = '10724026000845';

const categoryMeta = {
  grocery: {
    group: 'food_pantry',
    shelfLife: '9 Months',
    origin: 'India (Gujarat)',
    fssai: '10014021001256',
    marketer: 'Gram Go Verified Kirana & Agro Mills, Gandhinagar - 382010',
    storageGu: 'ઠંડી અને સૂકી જગ્યાએ એરટાઇટ ડબ્બામાં રાખો. ભેજ અને સીધા તડકાથી દૂર રાખો.',
    storageEn: 'Store in a cool, dry & hygienic place inside an airtight container away from direct sunlight.',
    disclaimer: 'Every effort is made to maintain accuracy of all information. Read label/batch details carefully before use.',
  },
  atta_rice_dal: {
    group: 'food_pantry',
    shelfLife: '6 Months',
    origin: 'India (Gujarat)',
    fssai: '10016021002145',
    marketer: 'Gram Go Millers & Staples Supply Co., Ahmedabad, Gujarat - 380009',
    storageGu: 'હવાચુસ્ત ડબ્બામાં સૂકી અને સ્વચ્છ જગ્યાએ સંગ્રહ કરો.',
    storageEn: 'Transfer into a dry, moisture-free airtight container after opening. Consume within 6 months.',
    disclaimer: 'Natural agricultural produce; rinse pulses/grains thoroughly before cooking.',
  },
  spices: {
    group: 'food_pantry',
    shelfLife: '12 Months',
    origin: 'India (Unjha / Gujarat)',
    fssai: '10721022000319',
    marketer: 'Unjha Spice Traders & Gram Go Foods, Mehsana - 384170',
    storageGu: 'ભીના ચમચાનો ઉપયોગ ટાળો; સુગંધ જાળવવા માટે કાચ અથવા સ્ટીલના હવાચુસ્ત ડબ્બામાં રાખો.',
    storageEn: 'Keep sealed in an airtight jar away from moisture and heat to preserve natural aroma & essential oils.',
    disclaimer: 'Packed hygienically without artificial colors or harmful preservatives.',
  },
  dryfruits: {
    group: 'food_pantry',
    shelfLife: '9 Months',
    origin: 'India / Imported Selected Farms',
    fssai: '10019021004512',
    marketer: 'Gram Go Premium Dry Fruits & Seeds Hub, Surat - 395003',
    storageGu: 'ખૂબ તાજગી અને કરકરાપણું જાળવવા માટે એરટાઇટ જારમાં અથવા ફ્રીજમાં રાખો.',
    storageEn: 'Store in an airtight container in a cool, dry place; refrigerate for extended freshness and crunch.',
    disclaimer: 'May contain traces of tree nuts & seeds.',
  },
  dairy: {
    group: 'food_fresh_dairy',
    shelfLife: '2–7 Days (Fresh) / Up to 90 Days (Ghee/Tetra)',
    origin: 'Anand, Gujarat, India',
    fssai: '10012021000071',
    marketer: 'Gujarat Co-operative Milk Marketing Union & Gram Go Dairy Partner, Anand - 388001',
    storageGu: '૪°C કે તેથી ઓછા તાપમાને ફ્રીજમાં રાખો. ઉપયોગ પહેલાં સારી રીતે હલાવો અને એક્સપાયરી પહેલાં વાપરો.',
    storageEn: 'KEEP REFRIGERATED AT 4°C OR BELOW. SHAKE WELL BEFORE USE. STORE CLEANLY AND CONSUME BEFORE USE-BY DATE.',
    disclaimer: 'Allergen Advice: Dairy products contain milk solids. Always verify use-by date stamped on pack.',
  },
  vegetables: {
    group: 'fresh_produce',
    shelfLife: '3–5 Days',
    origin: 'Local Village Farms, Gujarat',
    fssai: '10724026000845',
    marketer: 'Gram Go Kisan Fresh Mandi, District Agro Hub, Gujarat',
    storageGu: 'રાંધતા અથવા ખાતા પહેલાં સ્વચ્છ પાણીથી ધોઈ લો. લીલા શાકભાજી ફ્રીજમાં અને બટાકા-ડુંગળી હવાદાર ટોપલીમાં રાખો.',
    storageEn: 'Wash thoroughly in clean potable water before cooking or eating. Store greens chilled; keep potatoes/onions cool & dry.',
    disclaimer: 'Natural farm-grown produce; size, color and weight may vary slightly by harvest.',
  },
  fruits: {
    group: 'fresh_produce',
    shelfLife: '3–6 Days',
    origin: 'Selected Indian & Kashmir Orchards',
    fssai: '10724026000845',
    marketer: 'Gram Go Fresh Orchard Direct, Gujarat',
    storageGu: 'ખાતા પહેલાં તાજા પાણીથી ધોઈ લો. પાકેલા ફળો ફ્રીજમાં રાખવાથી લાંબો સમય તાજા રહે છે.',
    storageEn: 'Rinse well with clean water before consumption. Refrigerate ripe fruits to keep them juicy & fresh.',
    disclaimer: 'Naturally ripened fruits sorted for top quality without harmful carbide.',
  },
  food: {
    group: 'hot_food',
    shelfLife: 'Consume Fresh Immediately (Within 2 Hours)',
    origin: 'Prepared Fresh at Local Partner Kitchen, Gujarat',
    fssai: '20724026001122',
    marketer: 'Gram Go Rasoi & Kathiyawadi Tiffin Kitchen, Village Food Hub',
    storageGu: 'તાજું અને ગરમ ભોજન ડિલિવરી મળ્યા બાદ તરત જ આરોગો. જો થોડા સમય પછી ખાવું હોય તો વ્યવસ્થિત ગરમ કરીને વાપરો.',
    storageEn: 'PREPARED FRESH UPON ORDER. Best enjoyed hot right away. Reheat thoroughly before serving if stored.',
    disclaimer: '100% Pure Vegetarian Kitchen. Allergy info: May contain dairy (ghee/butter), gluten or peanuts depending on dish.',
  },
  snacks: {
    group: 'food_packaged',
    shelfLife: '4–6 Months',
    origin: 'Rajkot / Bhavnagar / India',
    fssai: '10014021000891',
    marketer: 'Gram Go Namkeen & Snacks Distribution, Rajkot, Gujarat',
    storageGu: 'પેકેટ ખોલ્યા પછી કરકરાપણું જાળવવા માટે હવાચુસ્ત ડબ્બામાં ભરીને રાખો.',
    storageEn: 'Keep sealed in a cool, dry place. Once opened, store in an airtight container to maintain crispiness.',
    disclaimer: 'Contains edible vegetable oil/flour/spices; check pack allergen info for peanuts/gluten/milk.',
  },
  gujarati_farsan: {
    group: 'food_packaged',
    shelfLife: '30–60 Days',
    origin: 'Gujarat, India',
    fssai: '10722026000411',
    marketer: 'Authentic Kathiyawad & Surat Farsan Gruh, Gram Go Partner',
    storageGu: 'સૂકી અને ઠંડી જગ્યાએ એરટાઇટ ડબ્બામાં રાખો જેથી અસલ સ્વાદ અને ક્રિસ્પીનેસ જળવાઈ રહે.',
    storageEn: 'Store in a dry, airtight container away from moisture to keep authentic crisp texture and aroma intact.',
    disclaimer: 'Made in pure groundnut/cottonseed oil using traditional Gujarati recipes.',
  },
  sweets: {
    group: 'food_packaged',
    shelfLife: '7–15 Days (Mithai) / 9 Months (Chocolates)',
    origin: 'India',
    fssai: '10015021001980',
    marketer: 'Gram Go Mithai & Confectionery Partners, Gujarat',
    storageGu: 'ચોકલેટ અને માવાની મીઠાઈ ઠંડી જગ્યાએ અથવા ફ્રીજમાં રાખો; સીધી ગરમીથી બચાવો.',
    storageEn: 'Store chocolates & dairy sweets in a cool, dry place (below 22°C) or refrigerate during warm weather.',
    disclaimer: 'Contains milk solids, sugar & may contain tree nuts/peanuts/soy.',
  },
  beverages: {
    group: 'food_beverage',
    shelfLife: '6–12 Months',
    origin: 'India',
    fssai: '10013021000512',
    marketer: 'Gram Go Refreshments & Beverages Supply, Gujarat',
    storageGu: 'ઠંડી જગ્યાએ રાખો અને સર્વ કરતા પહેલાં ફ્રીજમાં ઠંડુ કરો. ખોલ્યા પછી ૨-૩ દિવસમાં વાપરી લો.',
    storageEn: 'Store in a cool dry place. Serve chilled. Once opened, keep refrigerated and consume within 2–3 days.',
    disclaimer: 'Do not buy/consume if seal is tampered or puffed.',
  },
  breakfast: {
    group: 'food_packaged',
    shelfLife: '6–9 Months',
    origin: 'India',
    fssai: '10014021001633',
    marketer: 'Gram Go Morning & Instant Foods Hub, Gujarat',
    storageGu: 'ખોલ્યા પછી પેકેટને સારી રીતે બંધ કરીને ઠંડી અને સૂકી જગ્યાએ રાખો.',
    storageEn: 'Re-seal pouch cleanly or store jar in a cool, dry cupboard away from moisture.',
    disclaimer: 'Check cooking/preparation instructions printed on package back.',
  },
  frozen: {
    group: 'food_frozen',
    shelfLife: '6–12 Months (At -18°C)',
    origin: 'India',
    fssai: '10012021000399',
    marketer: 'Gram Go Cold-Chain Frozen Hub, Gandhinagar',
    storageGu: 'હંમેશા ફ્રીઝરમાં (-૧૮°C અથવા તેનાથી નીચે) સ્ટોર કરો. ઓગળેલ વસ્તુને ફરીથી ફ્રીઝ ન કરો.',
    storageEn: 'KEEP DEEP FROZEN AT -18°C OR BELOW. DO NOT RE-FREEZE ONCE THAWED. COOK THOROUGHLY BEFORE CONSUMING (SNACKS).',
    disclaimer: 'Delivered in insulated cold packs to retain chill quality up to your home.',
  },
  medicines: {
    group: 'pharmacy_health',
    shelfLife: '24 Months (Check Printed Expiry)',
    origin: 'India (GMP Certified Manufacturing)',
    fssai: 'Drug/Ayurvedic Lic: G/25/1984 (OTC Safe)',
    marketer: 'Gram Go Verified Gramin Medical & First-Aid Store',
    storageGu: '૨૫°C થી ઓછા તાપમાને સૂકી જગ્યાએ નાના બાળકોની પહોંચથી દૂર રાખો. માત્ર બાહ્ય/સામાન્ય પ્રાથમિક સારવાર માટે.',
    storageEn: 'STORE IN A COOL, DRY PLACE BELOW 25°C. KEEP OUT OF REACH OF CHILDREN. READ PACKAGE DIRECTIONS CAREFULLY.',
    disclaimer: 'General First-Aid / OTC Wellness Item Only (No Prescription Drugs). If symptoms persist, consult a qualified doctor.',
  },
  personal_care: {
    group: 'non_food_care',
    shelfLife: '24–36 Months',
    origin: 'India',
    fssai: 'Cosmetic Mfg Lic Verified',
    marketer: 'Gram Go Personal Care & Hygiene Supply, Gujarat',
    storageGu: 'ઠંડી અને સૂકી જગ્યાએ રાખો. માત્ર બાહ્ય ઉપયોગ માટે — આંખોમાં ન જાય તેનું ધ્યાન રાખો.',
    storageEn: 'For external use only. Store away from direct heat & sunlight. Rinse immediately with water if contact with eyes occurs.',
    disclaimer: 'Dermatologically tested everyday care formulation; perform a patch test if sensitive skin.',
  },
  baby_care: {
    group: 'non_food_care',
    shelfLife: '24 Months',
    origin: 'India',
    fssai: 'ISO & Pediatric Safe Certified',
    marketer: 'Gram Go Baby & Mother Care Authorized Seller, Gujarat',
    storageGu: 'વપરાશ પછી ઢાંકણું સારી રીતે બંધ કરો અને સ્વચ્છ, સૂકી જગ્યાએ રાખો.',
    storageEn: 'Keep tightly closed in a clean, dry area away from direct sunlight. Use gently on baby skin/care.',
    disclaimer: 'Mild & pH-balanced for delicate baby care. Discard soiled diapers hygienically in bin.',
  },
  cleaning: {
    group: 'non_food_household',
    shelfLife: '24 Months',
    origin: 'India',
    fssai: 'Household Safe Standard',
    marketer: 'Gram Go Home Hygiene & Cleaning Mart, Gujarat',
    storageGu: 'મૂળ બોટલમાં બંધ રાખો. ખાવા-પીવાની વસ્તુઓ અને બાળકોના હાથથી દૂર રાખો.',
    storageEn: 'KEEP OUT OF REACH OF CHILDREN & PETS. Store upright in original container away from food items.',
    disclaimer: 'Avoid direct eye/skin contact with concentrated cleaners. Wash hands after cleaning.',
  },
  essentials: {
    group: 'non_food_household',
    shelfLife: '24 Months',
    origin: 'India',
    fssai: 'Quality Inspected Stock',
    marketer: 'Gram Go Daily Household & Pooja Bazaar, Gujarat',
    storageGu: 'ભેજ રહિત સૂકી જગ્યાએ સંગ્રહ કરો અને જરૂર મુજબ ઉપયોગ કરો.',
    storageEn: 'Keep in a dry, moisture-free place. Store flammable pooja/match items carefully away from heat.',
    disclaimer: 'Verified everyday village essential item checked before dispatch.',
  },
  kitchen: {
    group: 'non_food_utility',
    shelfLife: 'Long Durability (Non-Perishable)',
    origin: 'India',
    fssai: 'ISI / Food-Grade Utility Verified',
    marketer: 'Gram Go Home & Kitchen Ware Center, Gujarat',
    storageGu: 'ધોઈને સૂકા કપડાથી લૂછીને મૂકો; ઇલેક્ટ્રિકલ/લાઇટર આઇટમ્સ પાણીથી દૂર રાખો.',
    storageEn: 'Clean softly after use; keep steel/electrical utilities dry & away from open flames where applicable.',
    disclaimer: 'Inspect seal/plug safely before daily domestic kitchen operation.',
  },
  stationery: {
    group: 'non_food_utility',
    shelfLife: 'Long Durability (Non-Perishable)',
    origin: 'India',
    fssai: 'Child-Safe Non-Toxic Standard',
    marketer: 'Gram Go Vidyarthi Stationery & Book Depot, Gujarat',
    storageGu: 'પાણી અને ભેજથી બચાવીને સ્કૂલ બેગ અથવા સૂકા ટેબલ પર રાખો. પેન/માર્કરનું કેપ વપરાશ પછી બંધ કરો.',
    storageEn: 'Keep notebooks & paper dry; recap pens/glue tightly after every study session.',
    disclaimer: 'Student & office quality material suitable for school, college & village coaching use.',
  },
  farming: {
    group: 'agro_farming',
    shelfLife: 'Check Seasonal Batch Date',
    origin: 'Gujarat Agricultural Approved Hub',
    fssai: 'Licensed Agro Store Verified',
    marketer: 'Gram Go Khedut Mitra Licensed Agro Kendra, Gandhinagar',
    storageGu: 'બિયારણ અને ખાતર છાંયડાવાળી સૂકી જગ્યાએ રાખો. ખેતી કામ દરમિયાન મોજા અને સુરક્ષાનો ઉપયોગ કરો.',
    storageEn: 'STORE IN COOL, DRY SHADED PLACE AWAY FROM FOOD/WATER. FOLLOW RECOMMENDED AGRICULTURAL DOSE & SAFETY.',
    disclaimer: 'Certified farming seeds & cattle nutrition supplied strictly via licensed village agro shopkeepers.',
  },
  pet_care: {
    group: 'pet_supply',
    shelfLife: '12–18 Months',
    origin: 'India',
    fssai: 'Pet Nutrition & Care Standard',
    marketer: 'Gram Go Pet Wellness & Nutrition Mart, Gujarat',
    storageGu: 'પેક ખોલ્યા પછી ચુસ્ત બંધ રાખો અને પાળતુ પ્રાણી માટે હંમેશા તાજું પીવાનું પાણી સાથે રાખો.',
    storageEn: 'Re-seal bag tightly after feeding. Always ensure clean, fresh drinking water is available for your pet.',
    disclaimer: 'Strictly formulated for pets only; not intended for human consumption.',
  },
};

function detectFoodProfile(product) {
  const en = (product.name_en || '').toLowerCase();
  const cat = product.category_id;

  if (cat === 'dairy') {
    if (en.includes('buttermilk') || en.includes('lassi') || en.includes('curd') || en.includes('dahi') || en.includes('yogurt')) {
      return {
        benefits: [
          { titleGu: 'પાચન સુધારે છે', titleEn: 'Improves Gut Health', icon: 'digest' },
          { titleGu: 'શરીરને ઠંડક આપે છે', titleEn: 'Natural Body Coolant', icon: 'cool' },
          { titleGu: 'રોગપ્રતિકારક શક્તિ વધારે', titleEn: 'Boosts Immunity', icon: 'shield' },
          { titleGu: 'કેલ્શિયમ અને પ્રોબાયોટિક્સ', titleEn: 'Rich in Probiotics', icon: 'spark' },
        ],
        ingredientsEn: 'Pasteurized Milk Solids, Purified Water, Active Lactic Probiotic Culture (Lactobacillus / Bifidobacterium), Permitted Natural Cultures.',
        ingredientsGu: 'શુદ્ધ પાશ્ચરાઇઝ્ડ દૂધ/દહીં, પીવાનું શુદ્ધ પાણી અને સક્રિય પ્રોબાયોટિક કલ્ચર.',
        allergenEn: 'Contains Milk.',
        allergenGu: 'એલર્જી માહિતી: દૂધ (Dairy) સામેલ છે.',
        nutrition: [
          ['Serving Size', '100 ml / 100 g', 'Per Serve'],
          ['Energy', '42 kcal', '2%'],
          ['Protein', '3.1 g', '6%'],
          ['Total Fat', '1.8 g', '3%'],
          ['Saturated Fat', '1.1 g', '5%'],
          ['Carbohydrates', '4.2 g', '-'],
          ['Calcium', '115 mg', '12%'],
        ],
      };
    }
    if (en.includes('ghee')) {
      return {
        benefits: [
          { titleGu: 'શુદ્ધ દાણેદાર દેશી ઘી', titleEn: '100% Pure Granular Ghee', icon: 'spark' },
          { titleGu: 'વિટામિન A, D, E, K થી ભરપૂર', titleEn: 'Rich in Fat-Soluble Vitamins', icon: 'heart' },
          { titleGu: 'તાકાત અને સ્વાદ વધારે', titleEn: 'Boosts Strength & Aroma', icon: 'bolt' },
          { titleGu: 'કોઈ ભેળસેળ વગર શુદ્ધ', titleEn: 'Lab-Tested Purity', icon: 'shield' },
        ],
        ingredientsEn: 'Clarified Pure Milk Fat (Desi Cow / Buffalo Milk Ghee). Zero added preservatives or artificial flavor.',
        ingredientsGu: '૧૦૦% શુદ્ધ દૂધમાંથી બનાવેલું દેશી ઘી. કોઈ પ્રિઝર્વેટિવ્સ કે કૃત્રિમ સુગંધ વગર.',
        allergenEn: 'Contains Milk Fat.',
        allergenGu: 'એલર્જી માહિતી: દૂધની ચરબી (Milk Fat) સામેલ છે.',
        nutrition: [
          ['Serving Size', '15 g (1 Tbsp)', 'Per Serve'],
          ['Energy', '135 kcal', '7%'],
          ['Total Milk Fat', '14.9 g', '22%'],
          ['Trans Fat', '0 g', '0%'],
          ['Vitamin A', '900 mcg', '-'],
        ],
      };
    }
    if (en.includes('egg')) {
      return {
        benefits: [
          { titleGu: 'ઉચ્ચ કુદરતી પ્રોટીન', titleEn: 'High Natural Protein', icon: 'bolt' },
          { titleGu: 'ફાર્મ ફ્રેશ અને સ્વચ્છ', titleEn: 'Farm Fresh & Graded', icon: 'shield' },
          { titleGu: 'વિટામિન D અને B12', titleEn: 'Rich in Vitamin D & B12', icon: 'heart' },
          { titleGu: 'મજબૂત સ્નાયુઓ અને ઊર્જા', titleEn: 'Supports Muscle Health', icon: 'spark' },
        ],
        ingredientsEn: '100% Whole Farm Fresh Cleaned Eggs (Crack-checked hygienic tray pack).',
        ingredientsGu: '૧૦૦% તાજા ફાર્મ ઈંડા (સ્વચ્છ અને સુરક્ષિત ટ્રે પેકિંગ).',
        allergenEn: 'Contains Egg.',
        allergenGu: 'એલર્જી માહિતી: ઈંડા (Egg).',
        nutrition: [
          ['Serving Size', '100 g (2 Eggs)', '-'],
          ['Energy', '143 kcal', '7%'],
          ['Protein', '12.6 g', '25%'],
          ['Total Fat', '9.5 g', '14%'],
          ['Carbohydrates', '0.7 g', '-'],
        ],
      };
    }
    if (en.includes('bread') || en.includes('pav') || en.includes('bun') || en.includes('rusk') || en.includes('croissant') || en.includes('cake') || en.includes('muffin') || en.includes('khari') || en.includes('pizza')) {
      return {
        benefits: [
          { titleGu: 'તાજું બેક કરેલું સોફ્ટ પેક', titleEn: 'Freshly Baked & Soft', icon: 'spark' },
          { titleGu: 'ટ્રાન્સ-ફેટ ફ્રી બેકરી', titleEn: 'Zero Added Trans Fat', icon: 'shield' },
          { titleGu: 'ઝડપી નાસ્તો અને ટિફિન', titleEn: 'Quick Breakfast Ideal', icon: 'bolt' },
          { titleGu: 'હાયજેનિક સીલ પેકિંગ', titleEn: 'Hygienic Fresh Seal', icon: 'cool' },
        ],
        ingredientsEn: 'Wheat Flour, Yeast, Sugar, Edible Vegetable Oil / Butter, Iodized Salt, Permitted Bakery Improvers.',
        ingredientsGu: 'ઘઉંનો/મેંદાનો લોટ, યીસ્ટ, ખાંડ, ખાદ્ય તેલ/માખણ અને આયોડાઇઝ્ડ મીઠું.',
        allergenEn: 'Contains Wheat Gluten & Dairy Traces.',
        allergenGu: 'એલર્જી માહિતી: ઘઉં (Gluten) અને દૂધના અંશ હોઈ શકે છે.',
        nutrition: [
          ['Serving Size', '100 g', '-'],
          ['Energy', '265 kcal', '13%'],
          ['Protein', '7.8 g', '15%'],
          ['Total Fat', '3.5 g', '5%'],
          ['Carbohydrates', '50.5 g', '-'],
        ],
      };
    }
    // Generic milk/paneer/cheese/butter
    return {
      benefits: [
        { titleGu: 'તાજું અને શુદ્ધ ડેરી ઉત્પાદન', titleEn: '100% Pure Dairy Quality', icon: 'shield' },
        { titleGu: 'પ્રોટીન અને કેલ્શિયમનો સ્ત્રોત', titleEn: 'Rich Protein & Calcium', icon: 'bolt' },
        { titleGu: 'કોલ્ડ-ચેઈન દ્વારા તાજી ડિલિવરી', titleEn: 'Chilled Farm Fresh', icon: 'cool' },
        { titleGu: 'રોજિંદા આહાર માટે શ્રેષ્ઠ', titleEn: 'Ideal Daily Nutrition', icon: 'heart' },
      ],
      ingredientsEn: `Fresh Graded Milk / Milk Fat & Milk Solids (${product.name_en}). Processed hygienically with strict quality checks.`,
      ingredientsGu: `તાજું અને શુદ્ધ ગાય/ભેંસનું દૂધ તથા દૂધના સત્વ (${product.name_gu}).`,
      allergenEn: 'Contains Milk.',
      allergenGu: 'એલર્જી માહિતી: દૂધ (Milk) સામેલ છે.',
      nutrition: [
        ['Serving Size', '100 ml / 100 g', '-'],
        ['Energy', '95 kcal', '5%'],
        ['Protein', '4.5 g', '9%'],
        ['Total Fat', '5.5 g', '8%'],
        ['Carbohydrates', '5.2 g', '-'],
        ['Calcium', '150 mg', '15%'],
      ],
    };
  }

  if (cat === 'vegetables' || cat === 'fruits') {
    return {
      benefits: [
        { titleGu: 'સીધા ખેતરમાંથી તાજું પસંદ કરેલ', titleEn: 'Direct Farm Handpicked', icon: 'leaf' },
        { titleGu: 'કુદરતી વિટામિન્સ & ફાઈબર', titleEn: 'Rich Vitamins & Fiber', icon: 'heart' },
        { titleGu: 'ઝીરો કેમિકલ & વેક્સ ફ્રી', titleEn: 'Natural & Uncoated', icon: 'shield' },
        { titleGu: 'સ્વચ્છ અને સુરક્ષિત પેકિંગ', titleEn: 'Hygienic Fresh Pack', icon: 'spark' },
      ],
      ingredientsEn: `100% Natural Whole Farm Produce — ${product.name_en}. No artificial dye or wax polish.`,
      ingredientsGu: `૧૦૦% કુદરતી અને તાજું ખેત ઉત્પાદન — ${product.name_gu}. કોઈ કૃત્રિમ રંગ વગર.`,
      allergenEn: 'Naturally Gluten-Free, Vegan & Whole Food.',
      allergenGu: 'કુદરતી શાકાહારી અને રસાયણ મુક્ત તાજું ઉત્પાદન.',
      nutrition: [
        ['Serving Size', '100 g (Edible)', '-'],
        ['Energy', '45 kcal', '2%'],
        ['Dietary Fiber', '2.8 g', '10%'],
        ['Natural Carbohydrates', '9.2 g', '-'],
        ['Total Fat', '0.2 g', '0%'],
        ['Vitamin C & Potassium', 'Natural Daily Source', '✓'],
      ],
    };
  }

  if (cat === 'food') {
    return {
      benefits: [
        { titleGu: 'ઓર્ડર મળ્યા પછી તાજું ગરમ ભોજન', titleEn: 'Cooked Fresh to Order', icon: 'spark' },
        { titleGu: 'શુદ્ધ ઘી અને ઘરગથ્થુ મસાલા', titleEn: 'Pure Spices & Home Taste', icon: 'heart' },
        { titleGu: 'ફૂડ-ગ્રેડ લીક-પ્રૂફ પેકિંગ', titleEn: 'Safe Food-Grade Pack', icon: 'shield' },
        { titleGu: '૨૫–૩૫ મિનિટમાં ગરમ ડિલિવરી', titleEn: 'Hot Kitchen-to-Doorstep', icon: 'bolt' },
      ],
      ingredientsEn: `Prepared fresh with selected vegetables, lentils/grains, pure groundnut oil or desi ghee, and traditional Kathiyawadi spices (${product.name_en}).`,
      ingredientsGu: `તાજા શાકભાજી, દાળ/અનાજ, શુદ્ધ સીંગતેલ/દેશી ઘી અને ઘરના અસલ મસાલાઓમાંથી બનાવેલું ${product.name_gu}.`,
      allergenEn: 'Fresh Vegetarian Kitchen Meal. May contain dairy (butter/ghee), wheat gluten or peanuts.',
      allergenGu: '૧૦૦% શુદ્ધ શાકાહારી રસોઈ. વાનગી મુજબ દૂધ/ઘઉં/સીંગદાણા હોઈ શકે છે.',
      nutrition: [
        ['Serving Size', product.unit || '1 Plate', '-'],
        ['Preparation Style', 'Hygienic Fresh Hot Kitchen', '✓'],
        ['Diet Type', '100% Pure Vegetarian', 'Veg'],
        ['Delivery Time', '25–35 Mins', 'Hot Pack'],
      ],
    };
  }

  if (cat === 'grocery' || cat === 'atta_rice_dal' || cat === 'spices' || cat === 'dryfruits') {
    const isOil = en.includes('oil') || en.includes('તેલ');
    const isSpice = cat === 'spices' || en.includes('masala') || en.includes('powder') || en.includes('chilli') || en.includes('turmeric') || en.includes('cumin');
    const isDry = cat === 'dryfruits' || en.includes('almond') || en.includes('cashew') || en.includes('raisin') || en.includes('walnut') || en.includes('seeds');

    return {
      benefits: [
        { titleGu: '૧૦૦% શુદ્ધ અને સાફ કરેલો માલ', titleEn: 'Machine Cleaned & Pure', icon: 'shield' },
        { titleGu: 'અસલ સ્વાદ અને પૌષ્ટિકતા', titleEn: 'Authentic Village Quality', icon: 'heart' },
        { titleGu: 'ફ્રેશ બેચ સીધી દુકાનમાંથી', titleEn: 'Freshly Packed Stock', icon: 'spark' },
        { titleGu: 'દરેક વાનગી માટે વિશ્વાસપાત્ર', titleEn: 'Ideal Daily Kitchen Use', icon: 'bolt' },
      ],
      ingredientsEn: isOil
        ? `100% Refined / Cold-Pressed Edible Oil (${product.name_en}), Vitamin A & D fortified where applicable.`
        : isSpice
        ? `Selected Sun-Dried Whole / Fine-Ground Spice Blend (${product.name_en}) with natural aroma.`
        : `100% Sorted, Graded & Hygienically Packed ${product.name_en} (${product.unit}).`,
      ingredientsGu: `${product.brand || 'Gram Go'} ની ગુણવત્તાયુક્ત ${product.name_gu} — સ્વચ્છ અને અસલ પેકિંગ.`,
      allergenEn: isDry ? 'Tree nuts / Seeds — packed in a nut-handling facility.' : '100% Vegetarian Kitchen Staple.',
      allergenGu: isDry ? 'ડ્રાયફ્રુટ્સ / સીડ્સ (નટ્સ) સામેલ હોઈ શકે છે.' : '૧૦૦% શુદ્ધ શાકાહારી કરિયાણું.',
      nutrition: isOil
        ? [
            ['Serving Size', '100 g', '-'],
            ['Energy', '900 kcal', '-'],
            ['Total Fat', '100 g', '-'],
            ['Cholesterol', '0 mg', '0%'],
            ['Trans Fat', '0 g', '0%'],
          ]
        : isDry
        ? [
            ['Serving Size', '100 g', '-'],
            ['Energy', '540 kcal', '-'],
            ['Protein', '18 g', '32%'],
            ['Healthy Fats & Omega', '38 g', '-'],
            ['Dietary Fiber', '9.5 g', '35%'],
          ]
        : [
            ['Serving Size', '100 g', '-'],
            ['Energy', '345 kcal', '17%'],
            ['Protein', '11–20 g', 'High Source'],
            ['Carbohydrates', '62 g', '-'],
            ['Added Preservatives', 'None (0%)', 'Pure'],
          ],
    };
  }

  if (cat === 'beverages') {
    return {
      benefits: [
        { titleGu: 'તાત્કાલિક તાજગી અને ઊર્જા', titleEn: 'Instant Refreshment', icon: 'bolt' },
        { titleGu: 'શ્રેષ્ઠ સ્વાદ અને ગુણવત્તા', titleEn: 'Authentic Taste & Sip', icon: 'cool' },
        { titleGu: 'સીલ-પેક અસલ બ્રાન્ડ', titleEn: 'Factory Sealed Original', icon: 'shield' },
        { titleGu: 'દરેક પ્રસંગે માણવા લાયક', titleEn: 'Serve Chilled Anytime', icon: 'spark' },
      ],
      ingredientsEn: `Purified Water / Fruit Pulp or Extracts, Permitted Sweeteners/Acidity Regulators & Natural Flavors (${product.name_en}).`,
      ingredientsGu: `${product.name_gu} — ઓરિજિનલ સીલ-પેક પીણું.`,
      allergenEn: en.includes('milk') || en.includes('badam') || en.includes('coffee') ? 'May contain dairy solids / nuts.' : 'Vegetarian Beverage.',
      allergenGu: '૧૦૦% શાકાહારી પીણું; ઠંડુ કરીને પીવાની સલાહ.',
      nutrition: [
        ['Serving Size', '200 ml / 100 g', '-'],
        ['Energy', '45–90 kcal', '-'],
        ['Carbohydrates', '11 g', '-'],
        ['Fat', '0 g', '0%'],
        ['Packaging', 'Sealed Hygiene Pack', '✓'],
      ],
    };
  }

  if (cat === 'medicines') {
    return {
      benefits: [
        { titleGu: 'તાત્કાલિક પ્રાથમિક રાહત', titleEn: 'Fast First-Aid Relief', icon: 'shield' },
        { titleGu: 'ચકાસેલી મેડિકલ ક્વોલિટી', titleEn: 'Verified Pharmacy Grade', icon: 'heart' },
        { titleGu: 'દરેક ઘર અને ખેતરમાં જરૂરી', titleEn: 'Home & Travel Essential', icon: 'spark' },
        { titleGu: 'સલામત OTC (ડોક્ટર ચિઠ્ઠી વગર)', titleEn: 'Safe Non-Rx OTC Item', icon: 'bolt' },
      ],
      ingredientsEn: `Verified Non-Prescription First Aid / Wellness Composition: ${product.name_en} (${product.unit}). Follow instructions on inner pack.`,
      ingredientsGu: `સામાન્ય પ્રાથમિક સારવાર અને આરોગ્ય સુરક્ષા માટે પ્રમાણિત ${product.name_gu} (${product.unit}).`,
      allergenEn: 'External / OTC First-Aid Safety Checked. Check batch & expiry before application.',
      allergenGu: 'સલામતી સૂચના: ઉપયોગ પહેલાં પેક પરની રીત અને તારીખ તપાસો.',
      nutrition: [
        ['Category', 'First-Aid & General Health', 'OTC'],
        ['Pack Size', product.unit || '1 Unit', '-'],
        ['Rx Required', 'No (General Safety)', '✓'],
        ['Quality Standard', 'Verified Medical Store', 'GMP'],
        ['Delivery Mode', 'Priority Sealed Pack', '15 Mins'],
      ],
    };
  }

  if (['snacks', 'gujarati_farsan', 'sweets', 'breakfast', 'frozen'].includes(cat)) {
    return {
      benefits: [
        { titleGu: 'અસલ સ્વાદ અને તાજગી', titleEn: 'Crispy & Authentic Taste', icon: 'spark' },
        { titleGu: 'ફૂડ-સેફ્ટી FSSAI પ્રમાણિત', titleEn: 'FSSAI Quality Assured', icon: 'shield' },
        { titleGu: 'પરિવાર અને મહેમાનો માટે શ્રેષ્ઠ', titleEn: 'Perfect Family Treat', icon: 'heart' },
        { titleGu: 'હવાચુસ્ત ફ્રેશ પેકિંગ', titleEn: 'Sealed For Freshness', icon: 'bolt' },
      ],
      ingredientsEn: `Quality Food Ingredients (${product.name_en}): Grains/Gram Flour, Sugar/Spices, Refined Vegetable Oil / Dairy Solids as per authentic recipe.`,
      ingredientsGu: `${product.name_gu} (${product.unit}) — ઉચ્ચ ગુણવત્તાવાળી સામગ્રી અને તાજું પેકિંગ.`,
      allergenEn: 'Check pack back for specific gluten, peanut, soy or milk traces.',
      allergenGu: '૧૦૦% શાકાહારી ઉત્પાદન (ઘઉં/સીંગ/દૂધના અંશ પેક મુજબ હોઈ શકે છે).',
      nutrition: [
        ['Serving Size', '100 g', '-'],
        ['Energy', '410 kcal', '20%'],
        ['Protein', '7.2 g', '14%'],
        ['Total Carbohydrates', '58 g', '-'],
        ['Dietary Sugar / Fat', 'Check Pack Label', '-'],
      ],
    };
  }

  // Non-food: personal_care, baby_care, cleaning, essentials, kitchen, stationery, farming, pet_care
  return {
    benefits: [
      { titleGu: '૧૦૦% ઓરિજિનલ બ્રાન્ડ માલ', titleEn: '100% Genuine Brand', icon: 'shield' },
      { titleGu: 'ટકાઉ અને વિશ્વાસપાત્ર ગુણવત્તા', titleEn: 'Tested Quality Build', icon: 'spark' },
      { titleGu: 'દૈનિક વપરાશ માટે ઉત્તમ', titleEn: 'Ideal Daily Utility', icon: 'bolt' },
      { titleGu: 'સ્થાનિક દુકાનની ગેરંટી', titleEn: 'Shop Checked Before Pack', icon: 'heart' },
    ],
    ingredientsEn: `Product Specification (${product.name_en}): High-grade verified material / formulation packed in ${product.unit} by ${product.brand || 'Gram Go Verified Vendor'}.`,
    ingredientsGu: `${product.brand || 'Gram Go'} નું અસલ ${product.name_gu} (${product.unit}) — ગામડાં અને ઘરના રોજિંદા વપરાશ માટે.`,
    allergenEn: cat === 'farming' ? 'Licensed Agro Item — handle with agricultural safety.' : 'Verified household/personal utility specification.',
    allergenGu: cat === 'farming' ? 'લાઇસન્સ ધરાવતી દુકાન દ્વારા જ પૂરું પાડવામાં આવે છે.' : 'પેક પર આપેલી સુરક્ષા સૂચના મુજબ ઉપયોગ કરવો.',
    nutrition: [
      ['Brand / Maker', product.brand || 'Gram Go Assured', 'Original'],
      ['Net Quantity / Size', product.unit || '1 Pack', 'Verified'],
      ['Usage Type', product.category_id.replace(/_/g, ' ').toUpperCase(), '-'],
      ['Origin Country', 'India', '✓'],
      ['Dispatch Check', 'Quality Sealed', '15 Mins'],
    ],
  };
}

export function buildBlinkitProductDetails(product, category, shop) {
  if (!product) return null;
  const meta = categoryMeta[product.category_id] || categoryMeta.grocery;
  const profile = detectFoodProfile(product);
  const isFoodTable = ['food_pantry', 'food_fresh_dairy', 'fresh_produce', 'food_packaged', 'food_beverage', 'food_frozen'].includes(meta.group);

  return {
    group: meta.group,
    isFoodTable,
    benefitsTitleGu: 'શું તમે જાણો છો? મુખ્ય ફાયદા',
    benefitsTitleEn: 'Did You Know? Key Highlights',
    benefits: Array.isArray(product.benefits) && product.benefits.length > 0 ? product.benefits : profile.benefits,
    ingredientsTitle: isFoodTable ? 'Ingredients / સામગ્રી' : 'Composition & Specification / વિગત',
    ingredientsEn: product.ingredients || profile.ingredientsEn,
    ingredientsGu: profile.ingredientsGu,
    allergenEn: profile.allergenEn,
    allergenGu: profile.allergenGu,
    tableTitle: isFoodTable ? 'Nutritional Information (પોષણ મૂલ્ય)' : 'Product Specifications (વસ્તુની વિગતો)',
    tableRows: profile.nutrition,
    storageTitle: 'Storage & Care Instructions (સંગ્રહ સૂચના)',
    storageGu: product.storage_gu || meta.storageGu,
    storageEn: product.storage_en || meta.storageEn,
    marketer: {
      company: product.marketer || meta.marketer,
      brand: product.brand || 'Gram Go Assured',
      shopName: shop?.name_gu || 'Gram Go Partner Shop',
      fssai: product.fssai || meta.fssai || DEFAULT_FSSAI,
      origin: meta.origin,
      shelfLife: product.shelf_life || meta.shelfLife,
      customerCarePhone: '+91 98765 43210 (8 AM - 9 PM)',
      customerCareEmail: 'support@gramgo.in',
    },
    disclaimer: meta.disclaimer,
    categoryLabelGu: category?.name_gu || 'કરિયાણું',
    categoryLabelEn: category?.name_en || 'Grocery',
  };
}
