/**
 * Gujarat All 34 Districts, Talukas & Authentic Rural Villages Database
 * ગુજરાતના તમામ ૩૪ જિલ્લાઓ, તાલુકાઓ અને ગામડાઓની વ્યાપક વિગતો (સ્થાનિક ફળિયાઓ અને લેન્ડમાર્ક સહિત)
 */

export const gujaratDistricts = [
  // =================== ઉત્તર ગુજરાત (North Gujarat) ===================
  {
    id: 'gandhinagar',
    name_gu: 'ગાંધીનગર',
    name_en: 'Gandhinagar',
    region: 'ઉત્તર ગુજરાત',
    centerLat: 23.2156,
    centerLng: 72.6369,
    talukas: [
      {
        name_gu: 'માણસા',
        name_en: 'Mansa',
        villages: [
          { id: 'gn-mn-1', name_gu: 'વિહાર (Vihar)', name_en: 'Vihar', lat: 23.4258, lng: 72.6612, slot: '૧૫-૨૦ મિનિટ', minOrder: 100, popular: true, landmarks: ['પટેલ વાસ', 'રામજી મંદિર ચોક', 'દૂધ મંડળી સામે', 'પ્રાથમિક શાળા પાસે', 'ગામનો દરવાજો', 'વાડી વિસ્તાર'] },
          { id: 'gn-mn-2', name_gu: 'અંબોડ (Ambod)', name_en: 'Ambod', lat: 23.4412, lng: 72.6954, slot: '૧૫-૨૫ મિનિટ', minOrder: 100, popular: true, landmarks: ['ઠાકોર વાસ', 'મહાદેવ મંદિર પાસે', 'દૂધ ડેરી', 'પંચાયત ચોક'] },
          { id: 'gn-mn-3', name_gu: 'લોદરા (Lodra)', name_en: 'Lodra', lat: 23.4111, lng: 72.6102, slot: '૧૫-૨૦ મિનિટ', minOrder: 100, popular: true, landmarks: ['મુખ્ય બજાર', 'સ્વામિનારાયણ મંદિર', 'સરકારી દવાખાનું', 'પ્રજાપતિ વાસ'] },
          { id: 'gn-mn-4', name_gu: 'ચરાડા (Charada)', name_en: 'Charada', lat: 23.4561, lng: 72.6344, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['બસ સ્ટેન્ડ સામે', 'સરદાર ચોક', 'દૂધ સહકારી મંડળી'] },
          { id: 'gn-mn-5', name_gu: 'બિલોદરા (Bilodra)', name_en: 'Bilodra', lat: 23.4215, lng: 72.6841, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['ગામનું તળાવ', 'પ્રાથમિક શાળા', 'હનુમાનજી મંદિર'] },
          { id: 'gn-mn-6', name_gu: 'ઇટાદરા (Itadra)', name_en: 'Itadra', lat: 23.4891, lng: 72.6712, slot: '૨૦-૩૦ મિનિટ', minOrder: 150, popular: false, landmarks: ['પાટીદાર સોસાયટી', 'દૂધ ડેરી રોડ', 'રામજી મંદિર'] },
          { id: 'gn-mn-7', name_gu: 'રીદ્રોલ (Ridrol)', name_en: 'Ridrol', lat: 23.4318, lng: 72.6425, slot: '૧૫-૨૫ મિનિટ', minOrder: 110, popular: true, landmarks: ['પટેલ વાસ', 'રામજી મંદિર ચોક', 'દૂધ મંડળી'] },
          { id: 'gn-mn-8', name_gu: 'દેલવાડા (Delwada)', name_en: 'Delwada', lat: 23.4621, lng: 72.7124, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['ઠાકોર વાસ', 'ગામ તળાવ', 'પ્રાથમિક શાળા'] },
          { id: 'gn-mn-9', name_gu: 'મહુડી (Mahudi)', name_en: 'Mahudi', lat: 23.4955, lng: 72.7532, slot: '૨૦-૩૦ મિનિટ', minOrder: 140, popular: true, landmarks: ['ઘંટાકર્ણ મહાવીર મંદિર ચોક', 'ધર્મશાળા રોડ', 'સાબરમતી કાંઠો'] },
          { id: 'gn-mn-10', name_gu: 'સોલૈયા (Solaiya)', name_en: 'Solaiya', lat: 23.3982, lng: 72.6512, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['મુખ્ય ભાગોળ', 'દૂધ ડેરી', 'પટેલ વાસ'] }
        ]
      },
      {
        name_gu: 'કલોલ',
        name_en: 'Kalol',
        villages: [
          { id: 'gn-kl-1', name_gu: 'છત્રાલ (Chhatral)', name_en: 'Chhatral', lat: 23.3275, lng: 72.4589, slot: '૧૫-૨૦ મિનિટ', minOrder: 150, popular: true, landmarks: ['જીઆઇડીસી ગેટ', 'પટેલ વાસ', 'હાઇવે ક્રોસિંગ', 'ગામ તળાવ'] },
          { id: 'gn-kl-2', name_gu: 'સેરથા (Sertha)', name_en: 'Sertha', lat: 23.2711, lng: 72.5312, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['મરચાં માર્કેટ', 'હનુમાન ટેકરી', 'મુખ્ય ફળિયું', 'પ્રાથમિક શાળા'] },
          { id: 'gn-kl-3', name_gu: 'પાનસર (Pansar)', name_en: 'Pansar', lat: 23.3512, lng: 72.4821, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['રેલ્વે ફાટક પાસે', 'દૂધ મંડળી', 'જૈન દેરાસર ચોક'] },
          { id: 'gn-kl-4', name_gu: 'વસઈ (Vasai)', name_en: 'Vasai', lat: 23.3741, lng: 72.4312, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['ગામનો ચોરો', 'ઠાકોર વાસ', 'મોટા રામજી મંદિર'] },
          { id: 'gn-kl-5', name_gu: 'સઈજ (Saij)', name_en: 'Saij', lat: 23.2654, lng: 72.4951, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['જીઆઇડીસી રોડ', 'પટેલ વાસ', 'દૂધ ડેરી'] },
          { id: 'gn-kl-6', name_gu: 'મોટી ભોયણ (Moti Bhoyan)', name_en: 'Moti Bhoyan', lat: 23.2214, lng: 72.4512, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['નર્મદા કેનાલ રોડ', 'ગ્રામ પંચાયત', 'રામજી મંદિર'] },
          { id: 'gn-kl-7', name_gu: 'નારદીપુર (Nardipur)', name_en: 'Nardipur', lat: 23.3412, lng: 72.5514, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['મુખ્ય બજાર', 'સ્વામિનારાયણ મંદિર', 'દૂધ મંડળી'] },
          { id: 'gn-kl-8', name_gu: 'ડિંગુચા (Dingucha)', name_en: 'Dingucha', lat: 23.3685, lng: 72.5412, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['પટેલ વાસ', 'ગામ તળાવ', 'પ્રાથમિક શાળા'] }
        ]
      },
      {
        name_gu: 'ગાંધીનગર ગ્રામીણ',
        name_en: 'Gandhinagar Rural',
        villages: [
          { id: 'gn-gr-1', name_gu: 'પેથાપુર (Pethapur)', name_en: 'Pethapur', lat: 23.2641, lng: 72.6841, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['બ્લોક પ્રિન્ટિંગ બજાર', 'નદી કાંઠો', 'ગામનો દરવાજો'] },
          { id: 'gn-gr-2', name_gu: 'રાયપુર (Raipur)', name_en: 'Raipur', lat: 23.2412, lng: 72.7112, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['નર્મદા કેનાલ રોડ', 'દૂધ કેન્દ્ર', 'પટેલ વાસ'] },
          { id: 'gn-gr-3', name_gu: 'ચિલોડા (Chiloda)', name_en: 'Chiloda', lat: 23.2981, lng: 72.7481, slot: '૧૫-૨૦ મિનિટ', minOrder: 140, popular: true, landmarks: ['ચિલોડા સર્કલ', 'હિંમતનગર હાઇવે', 'ગ્રામ પંચાયત'] },
          { id: 'gn-gr-4', name_gu: 'કુડાસણ ગ્રામ્ય (Kudasan Rural)', name_en: 'Kudasan Rural', lat: 23.1841, lng: 72.6312, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['ગામ તળાવ', 'રામદેવપીર મંદિર', 'નવો વાસ'] },
          { id: 'gn-gr-5', name_gu: 'અડાલજ (Adalaj)', name_en: 'Adalaj', lat: 23.1667, lng: 72.5812, slot: '૧૫-૨૦ મિનિટ', minOrder: 110, popular: true, landmarks: ['અડાલજની વાવ રોડ', 'ત્રિમંદિર ચોકડી', 'પટેલ વાસ'] },
          { id: 'gn-gr-6', name_gu: 'રાંધેજા (Randheja)', name_en: 'Randheja', lat: 23.2852, lng: 72.6315, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['ખેતીવાડી બજાર', 'દૂધ મંડળી', 'પંચાયત ચોક'] },
          { id: 'gn-gr-7', name_gu: 'રૂપાલ (Rupal)', name_en: 'Rupal', lat: 23.3095, lng: 72.6085, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['વરદાયિની માતાજી મંદિર', 'ગામનો ચોરો', 'દૂધ ડેરી'] },
          { id: 'gn-gr-8', name_gu: 'કોલાવડા (Kolavada)', name_en: 'Kolavada', lat: 23.2512, lng: 72.6152, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: false, landmarks: ['કલેક્ટર રોડ પાસે', 'આંબલી ફળિયું', 'પટેલ વાસ'] }
        ]
      },
      {
        name_gu: 'દહેગામ',
        name_en: 'Dahegam',
        villages: [
          { id: 'gn-dh-1', name_gu: 'બહિયલ (Bahiyal)', name_en: 'Bahiyal', lat: 23.2012, lng: 72.8812, slot: '૨૦-૩૦ મિનિટ', minOrder: 150, popular: false, landmarks: ['દરગાહ રોડ', 'મુખ્ય બજાર', 'દૂધ ડેરી', 'સરકારી હાઈસ્કૂલ'] },
          { id: 'gn-dh-2', name_gu: 'સાંપા (Sampa)', name_en: 'Sampa', lat: 23.1412, lng: 72.8412, slot: '૨૫-૩૦ મિનિટ', minOrder: 150, popular: false, landmarks: ['મોટા ચોક', 'પટેલ વાસ', 'પ્રાથમિક શાળા'] },
          { id: 'gn-dh-3', name_gu: 'રખિયાલ (Rakhiyal)', name_en: 'Rakhiyal', lat: 23.1682, lng: 72.8912, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['રેલ્વે સ્ટેશન રોડ', 'બજાર ચોક', 'દૂધ મંડળી'] },
          { id: 'gn-dh-4', name_gu: 'નાંદોલ (Nandol)', name_en: 'Nandol', lat: 23.1845, lng: 72.7812, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['ગામ તળાવ', 'ઠાકોર વાસ', 'મહાદેવ મંદિર'] },
          { id: 'gn-dh-5', name_gu: 'વાસણા રાઠોડ (Vasna Rathod)', name_en: 'Vasna Rathod', lat: 23.1912, lng: 72.7312, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['ખારી નદી કાંઠો', 'દરબાર વાસ', 'પ્રાથમિક શાળા'] }
        ]
      }
    ]
  },
  {
    id: 'mehsana',
    name_gu: 'મહેસાણા',
    name_en: 'Mehsana',
    region: 'ઉત્તર ગુજરાત',
    centerLat: 23.588,
    centerLng: 72.3693,
    talukas: [
      {
        name_gu: 'મહેસાણા ગ્રામીણ',
        name_en: 'Mehsana Rural',
        villages: [
          { id: 'mh-gr-1', name_gu: 'ગોઝારિયા (Gojariya)', name_en: 'Gojariya', lat: 23.5112, lng: 72.5412, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['રેલ્વે સ્ટેશન રોડ', 'પાટીદાર વાસ', 'દૂધ શીત કેન્દ્ર', 'રામજી મંદિર'] },
          { id: 'mh-gr-2', name_gu: 'લાંઘણજ (Langhnaj)', name_en: 'Langhnaj', lat: 23.4712, lng: 72.5012, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['મેઇન બજાર', 'શાળા નંબર ૧', 'ચોક'] },
          { id: 'mh-gr-3', name_gu: 'લીંચ (Linch)', name_en: 'Linch', lat: 23.4712, lng: 72.3212, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['પટેલ વાસ', 'દૂધ સાગર ડેરી કેન્દ્ર', 'રામજી મંદિર'] },
          { id: 'mh-gr-4', name_gu: 'જોટાણા (Jotana)', name_en: 'Jotana', lat: 23.4512, lng: 72.2712, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['રેલ્વે ફાટક રોડ', 'મુખ્ય ચોક', 'પંચાયત ભવન'] },
          { id: 'mh-gr-5', name_gu: 'દેદિયાસણ (Dediyasan)', name_en: 'Dediyasan', lat: 23.5512, lng: 72.3612, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['જીઆઇડીસી ફેઝ ૨', 'પાટીદાર વાસ', 'દૂધ મંડળી'] }
        ]
      },
      {
        name_gu: 'વિસનગર',
        name_en: 'Visnagar',
        villages: [
          { id: 'mh-vs-1', name_gu: 'કુકરવાડા (Kukarwada)', name_en: 'Kukarwada', lat: 23.6312, lng: 72.5812, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['તાંબા-પિત્તળ બજાર', 'પંચાયત ભવન', 'દૂધ મંડળી'] },
          { id: 'mh-vs-2', name_gu: 'ઉંઢાઈ (Undhai)', name_en: 'Undhai', lat: 23.6712, lng: 72.5112, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['મોટી ભાગોળ', 'શિવ મંદિર', 'વાડી વિસ્તાર'] },
          { id: 'mh-vs-3', name_gu: 'વાલમ (Valam)', name_en: 'Valam', lat: 23.6812, lng: 72.4612, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['વણકર વાસ', 'પટેલ વાસ', 'દૂધ ડેરી'] },
          { id: 'mh-vs-4', name_gu: 'કડા (Kada)', name_en: 'Kada', lat: 23.6912, lng: 72.5612, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['ગામ તળાવ', 'હનુમાનજી મંદિર', 'પંચાયત'] }
        ]
      },
      {
        name_gu: 'વિજાપુર',
        name_en: 'Vijapur',
        villages: [
          { id: 'mh-vj-1', name_gu: 'લાડોલ (Ladol)', name_en: 'Ladol', lat: 23.5912, lng: 72.7112, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['હરસિદ્ધિ માતાજી મંદિર', 'દૂધ ડેરી ચોક', 'પટેલ વાસ'] },
          { id: 'mh-vj-2', name_gu: 'પિલવાઈ (Pilvai)', name_en: 'Pilvai', lat: 23.5412, lng: 72.7412, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['કોલેજ કેમ્પસ', 'બસ સ્ટેશન', 'ગામનો ચોરો'] },
          { id: 'mh-vj-3', name_gu: 'ગેરીતા (Gerita)', name_en: 'Gerita', lat: 23.6312, lng: 72.7512, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['સાબરમતી રોડ', 'દૂધ મંડળી', 'પટેલ વાસ'] },
          { id: 'mh-vj-4', name_gu: 'વસાઈ ડાભલા (Vasai Dabhla)', name_en: 'Vasai Dabhla', lat: 23.5212, lng: 72.6912, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['મુખ્ય ફળિયું', 'રામજી મંદિર', 'પ્રાથમિક શાળા'] }
        ]
      },
      {
        name_gu: 'કડી',
        name_en: 'Kadi',
        villages: [
          { id: 'mh-kd-1', name_gu: 'થોળ ગ્રામ્ય (Thol Rural)', name_en: 'Thol Rural', lat: 23.1412, lng: 72.4112, slot: '૨૦-૨૫ મિનિટ', minOrder: 140, popular: true, landmarks: ['પક્ષી અભયારણ્ય ગેટ', 'ગામ તળાવ', 'પટેલ વાસ'] },
          { id: 'mh-kd-2', name_gu: 'કટોસણ (Katosan)', name_en: 'Katosan', lat: 23.3612, lng: 72.3112, slot: '૨૫-૩૦ મિનિટ', minOrder: 150, popular: false, landmarks: ['રેલ્વે જંકશન', 'દરબાર ગઢ', 'દૂધ કેન્દ્ર'] },
          { id: 'mh-kd-3', name_gu: 'નંદાસણ (Nandasan)', name_en: 'Nandasan', lat: 23.3812, lng: 72.4112, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['હાઇવે ચોકડી', 'ઓએનજીસી ગેટ', 'દૂધ મંડળી'] },
          { id: 'mh-kd-4', name_gu: 'કરણનગર (Karannagar)', name_en: 'Karannagar', lat: 23.2512, lng: 72.3712, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['જીઆઇડીસી રોડ', 'પટેલ વાસ', 'ગામ ચોક'] }
        ]
      },
      {
        name_gu: 'વડનગર',
        name_en: 'Vadnagar',
        villages: [
          { id: 'mh-vd-1', name_gu: 'મોલેથા (Moletha)', name_en: 'Moletha', lat: 23.7712, lng: 72.6112, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['શર્મિષ્ઠા તળાવ કાંઠો', 'પ્રાથમિક શાળા', 'મહાદેવ મંદિર'] },
          { id: 'mh-vd-2', name_gu: 'સિપોર (Sipor)', name_en: 'Sipor', lat: 23.7412, lng: 72.5612, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['રેલ્વે ક્રોસિંગ', 'દૂધ ડેરી', 'પટેલ વાસ'] },
          { id: 'mh-vd-3', name_gu: 'સુંઢિયા (Sundhiya)', name_en: 'Sundhiya', lat: 23.7912, lng: 72.6612, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['માતાજી મંદિર ચોક', 'ગામનો દરવાજો', 'પંચાયત'] }
        ]
      },
      {
        name_gu: 'ઊંઝા',
        name_en: 'Unjha',
        villages: [
          { id: 'mh-uj-1', name_gu: 'ઐઠોર (Aithor)', name_en: 'Aithor', lat: 23.7412, lng: 72.4212, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['ગણપતિ મંદિર ચોક', 'જીરું માર્કેટ યાર્ડ રોડ', 'દૂધ મંડળી'] },
          { id: 'mh-uj-2', name_gu: 'ઉનાવા (Unava)', name_en: 'Unava', lat: 23.7612, lng: 72.3712, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['મીરા દાતાર દરગાહ રોડ', 'હાઇવે ચોકડી', 'મુખ્ય બજાર'] },
          { id: 'mh-uj-3', name_gu: 'કામલી (Kamli)', name_en: 'Kamli', lat: 23.8212, lng: 72.4312, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['રેલ્વે સ્ટેશન પાસે', 'પટેલ વાસ', 'દૂધ ડેરી'] },
          { id: 'mh-uj-4', name_gu: 'મકતુપુર (Maktupur)', name_en: 'Maktupur', lat: 23.7812, lng: 72.4112, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: false, landmarks: ['જીરું ગોડાઉન રોડ', 'પંચાયત ચોક', 'શાળા'] }
        ]
      },
      {
        name_gu: 'બેચરાજી',
        name_en: 'Becharaji',
        villages: [
          { id: 'mh-bc-1', name_gu: 'મોઢેરા (Modhera)', name_en: 'Modhera', lat: 23.5831, lng: 72.1331, slot: '૨૦-૨૫ મિનિટ', minOrder: 150, popular: true, landmarks: ['સૂર્ય મંદિર રોડ', 'ગામ ચોક', 'પુષ્પાવતી નદી તટ'] },
          { id: 'mh-bc-2', name_gu: 'શંખલપુર (Shankhalpur)', name_en: 'Shankhalpur', lat: 23.4912, lng: 72.0712, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['બહુચરાજી મંદિર રોડ', 'તોડિયા માતાજી ચોક', 'દૂધ મંડળી'] },
          { id: 'mh-bc-3', name_gu: 'હાંસલપુર (Hansalpur)', name_en: 'Hansalpur', lat: 23.4312, lng: 72.0412, slot: '૨૦-૨૫ મિનિટ', minOrder: 140, popular: true, landmarks: ['ઓટો હબ ગેટ', 'પંચાયત ભવન', 'પટેલ વાસ'] }
        ]
      },
      {
        name_gu: 'ખેરાલુ',
        name_en: 'Kheralu',
        villages: [
          { id: 'mh-kh-1', name_gu: 'માંડલી (Mandali)', name_en: 'Mandali', lat: 23.8912, lng: 72.6212, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['મુખ્ય ચોક', 'દૂધ ડેરી', 'રામજી મંદિર'] },
          { id: 'mh-kh-2', name_gu: 'ડાભોડા (Dabhoda Kheralu)', name_en: 'Dabhoda', lat: 23.9112, lng: 72.6612, slot: '૨૦-૩૦ મિનિટ', minOrder: 140, popular: false, landmarks: ['રૂપેણ નદી કાંઠો', 'પ્રાથમિક શાળા', 'પટેલ વાસ'] }
        ]
      }
    ]
  },
  {
    id: 'patan',
    name_gu: 'પાટણ',
    name_en: 'Patan',
    region: 'ઉત્તર ગુજરાત',
    centerLat: 23.8493,
    centerLng: 72.1266,
    talukas: [
      {
        name_gu: 'પાટણ ગ્રામીણ',
        name_en: 'Patan Rural',
        villages: [
          { id: 'pt-gr-1', name_gu: 'વાગડોદ (Vagdod)', name_en: 'Vagdod', lat: 23.9112, lng: 72.0812, slot: '૨૦-૨૫ મિનિટ', minOrder: 140, popular: false, landmarks: ['ચોકડી', 'દૂધ ડેરી', 'પંચાયત'] },
          { id: 'pt-gr-2', name_gu: 'ધારપુર (Dharpur)', name_en: 'Dharpur', lat: 23.8712, lng: 72.1812, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['મેડિકલ કોલેજ રોડ', 'પટેલ વાસ', 'હાઇવે ક્રોસિંગ'] },
          { id: 'pt-gr-3', name_gu: 'બાલીસણા (Balisana)', name_en: 'Balisana', lat: 23.8112, lng: 72.2412, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['પટેલ વાસ', 'સહકારી દૂધ મંડળી', 'જૈન દેરાસર'] },
          { id: 'pt-gr-4', name_gu: 'રણુજ (Ranuj)', name_en: 'Ranuj', lat: 23.7612, lng: 72.1912, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['રેલ્વે સ્ટેશન રોડ', 'રામજી મંદિર', 'પંચાયત ચોક'] }
        ]
      },
      {
        name_gu: 'સિદ્ધપુર',
        name_en: 'Sidhpur',
        villages: [
          { id: 'pt-sd-1', name_gu: 'બિંદુ સરોવર ગ્રામ્ય (Bindu Sarovar)', name_en: 'Bindu Sarovar', lat: 23.9212, lng: 72.3812, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['માતૃગયા તીર્થ', 'સરસ્વતી નદી ઘાટ', 'બ્રહ્મપુરી વાસ'] },
          { id: 'pt-sd-2', name_gu: 'કાકોશી (Kakoshi)', name_en: 'Kakoshi', lat: 23.9512, lng: 72.3112, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['મુખ્ય ચોરો', 'દૂધ મંડળી', 'જૈન દેરાસર'] },
          { id: 'pt-sd-3', name_gu: 'મેત્રાણા (Metrana)', name_en: 'Metrana', lat: 23.9312, lng: 72.2712, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['પટેલ વાસ', 'દૂધ ડેરી', 'પ્રાથમિક શાળા'] },
          { id: 'pt-sd-4', name_gu: 'કુંઘેર (Kungher)', name_en: 'Kungher', lat: 23.8712, lng: 72.3412, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['ગામ તળાવ', 'હનુમાનજી મંદિર', 'બસ સ્ટેશન'] }
        ]
      },
      {
        name_gu: 'રાધનપુર',
        name_en: 'Radhanpur',
        villages: [
          { id: 'pt-rd-1', name_gu: 'સંતાલપુર રોડ ગ્રામ્ય', name_en: 'Santalpur Road Village', lat: 23.8312, lng: 71.6112, slot: '૨૫-૩૦ મિનિટ', minOrder: 150, popular: false, landmarks: ['હાઇવે હોટલ પાસે', 'ગામનો કુવો', 'રામદેવપીર મંદિર'] },
          { id: 'pt-rd-2', name_gu: 'વારાહી (Varahi)', name_en: 'Varahi', lat: 23.7912, lng: 71.4312, slot: '૨૫-૩૦ મિનિટ', minOrder: 150, popular: true, landmarks: ['હાઇવે ચોકડી', 'મુખ્ય બજાર', 'દૂધ કેન્દ્ર'] },
          { id: 'pt-rd-3', name_gu: 'સમી (Sami)', name_en: 'Sami', lat: 23.6912, lng: 71.7812, slot: '૨૦-૩૦ મિનિટ', minOrder: 140, popular: false, landmarks: ['પંચાયત ભવન', 'ગામનો દરવાજો', 'દૂધ મંડળી'] }
        ]
      },
      {
        name_gu: 'શંખેશ્વર',
        name_en: 'Shankheshwar',
        villages: [
          { id: 'pt-sh-1', name_gu: 'શંખેશ્વર તીર્થ ગ્રામ્ય', name_en: 'Shankheshwar Tirth', lat: 23.5012, lng: 71.7712, slot: '૨૦-૨૫ મિનિટ', minOrder: 150, popular: true, landmarks: ['તીર્થ ધામ ચોક', 'ધર્મશાળા રોડ', 'દૂધ કેન્દ્ર'] },
          { id: 'pt-sh-2', name_gu: 'પંચાસર (Panchasar)', name_en: 'Panchasar', lat: 23.4312, lng: 71.8112, slot: '૨૫-૩૦ મિનિટ', minOrder: 150, popular: false, landmarks: ['ઐતિહાસિક તળાવ', 'ગામ ચોરો', 'દૂધ ડેરી'] }
        ]
      },
      {
        name_gu: 'ચાણસ્મા',
        name_en: 'Chanasma',
        villages: [
          { id: 'pt-ch-1', name_gu: 'ધીણોજ (Dhinoj)', name_en: 'Dhinoj', lat: 23.6512, lng: 72.2412, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['મુખ્ય બજાર', 'પટેલ વાસ', 'દૂધ મંડળી'] },
          { id: 'pt-ch-2', name_gu: 'રૂપપુર (Ruppur)', name_en: 'Ruppur', lat: 23.7212, lng: 72.1412, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['પ્રાથમિક શાળા', 'રામજી મંદિર', 'પંચાયત'] }
        ]
      }
    ]
  },
  {
    id: 'banaskantha',
    name_gu: 'બનાસકાંઠા',
    name_en: 'Banaskantha',
    region: 'ઉત્તર ગુજરાત',
    centerLat: 24.1724,
    centerLng: 72.4346,
    talukas: [
      {
        name_gu: 'પાલનપુર',
        name_en: 'Palanpur',
        villages: [
          { id: 'bk-pl-1', name_gu: 'કનોદર (Kanodar)', name_en: 'Kanodar', lat: 24.1112, lng: 72.3912, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['હાઇવે ગેટ', 'મુખ્ય બજાર', 'પંચાયત ચોક', 'પટેલ વાસ'] },
          { id: 'bk-pl-2', name_gu: 'ગઠામણ (Gathaman)', name_en: 'Gathaman', lat: 24.1812, lng: 72.4012, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['બનાસ ડેરી રોડ', 'દૂધ કેન્દ્ર', 'શાળા ફળિયું'] },
          { id: 'bk-pl-3', name_gu: 'ચિત્રાસણી (Chitrasani)', name_en: 'Chitrasani', lat: 24.2512, lng: 72.4812, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['હાઇવે ચોકડી', 'દૂધ મંડળી', 'પ્રાથમિક શાળા'] },
          { id: 'bk-pl-4', name_gu: 'માલણ (Malan)', name_en: 'Malan', lat: 24.2012, lng: 72.4812, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['પટેલ વાસ', 'ગામ તળાવ', 'હનુમાનજી મંદિર'] }
        ]
      },
      {
        name_gu: 'ડીસા',
        name_en: 'Deesa',
        villages: [
          { id: 'bk-ds-1', name_gu: 'રામપુરા બટાકા હબ (Rampura)', name_en: 'Rampura', lat: 24.2612, lng: 72.1812, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['કોલ્ડ સ્ટોરેજ રોડ', 'ખેડૂત સોસાયટી', 'દૂધ મંડળી'] },
          { id: 'bk-ds-2', name_gu: 'ઝાપી (Zapi)', name_en: 'Zapi', lat: 24.3012, lng: 72.2312, slot: '૨૦-૨૫ મિનિટ', minOrder: 140, popular: false, landmarks: ['ગામનો ચોરો', 'હનુમાનજી મંદિર', 'પ્રાથમિક શાળા'] },
          { id: 'bk-ds-3', name_gu: 'ભીલડી (Bhildi)', name_en: 'Bhildi', lat: 24.2112, lng: 71.9812, slot: '૧૫-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['રેલ્વે જંકશન રોડ', 'મુખ્ય બજાર', 'દૂધ ડેરી'] },
          { id: 'bk-ds-4', name_gu: 'માલગઢ (Malgadh)', name_en: 'Malgadh', lat: 24.2412, lng: 72.1412, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['બટાકા માર્કેટ રોડ', 'પટેલ વાસ', 'શાળા ચોક'] }
        ]
      },
      {
        name_gu: 'વડગામ',
        name_en: 'Vadgam',
        villages: [
          { id: 'bk-vd-1', name_gu: 'છાપી (Chhapi)', name_en: 'Chhapi', lat: 24.0112, lng: 72.3812, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['હાઇવે ચોકડી', 'રેલ્વે સ્ટેશન ફળિયું', 'દૂધ ડેરી'] },
          { id: 'bk-vd-2', name_gu: 'મજાદર (Majadar)', name_en: 'Majadar', lat: 24.0812, lng: 72.4912, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['ગામનું તળાવ', 'શિવ મંદિર ચોક', 'પટેલ વાસ'] },
          { id: 'bk-vd-3', name_gu: 'મેમદપુર (Memadpur)', name_en: 'Memadpur', lat: 24.0412, lng: 72.4412, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['દૂધ મંડળી', 'પંચાયત ઘર', 'મુખ્ય ફળિયું'] }
        ]
      },
      {
        name_gu: 'દાંતા (અંબાજી)',
        name_en: 'Danta (Ambaji)',
        villages: [
          { id: 'bk-dt-1', name_gu: 'અંબાજી ગ્રામ્ય (Ambaji Rural)', name_en: 'Ambaji Rural', lat: 24.3312, lng: 72.8512, slot: '૧૫-૨૦ મિનિટ', minOrder: 150, popular: true, landmarks: ['ગબ્બર તળેટી રોડ', 'ધર્મશાળા વિસ્તાર', 'દૂધ મંડળી', 'શક્તિ દ્વાર'] },
          { id: 'bk-dt-2', name_gu: 'કુંભારિયા (Kumbharia)', name_en: 'Kumbharia', lat: 24.3212, lng: 72.8612, slot: '૨૦-૨૫ મિનિટ', minOrder: 140, popular: true, landmarks: ['જૈન દેરાસર ચોક', 'કુંભારેશ્વર મંદિર', 'પંચાયત'] },
          { id: 'bk-dt-3', name_gu: 'હડાદ (Hadad)', name_en: 'Hadad', lat: 24.2812, lng: 72.9212, slot: '૨૫-૩૦ મિનિટ', minOrder: 150, popular: false, landmarks: ['મુખ્ય બજાર', 'વન વિસ્તાર ચોક', 'દૂધ કેન્દ્ર'] }
        ]
      },
      {
        name_gu: 'થરાદ',
        name_en: 'Tharad',
        villages: [
          { id: 'bk-th-1', name_gu: 'દૂધવા (Dudhwa)', name_en: 'Dudhwa', lat: 24.3912, lng: 71.6212, slot: '૨૫-૩૦ મિનિટ', minOrder: 150, popular: false, landmarks: ['કેનાલ રોડ', 'ગામનો કૂવો', 'રામદેવપીર ચોક'] },
          { id: 'bk-th-2', name_gu: 'પિલુડા (Piluda)', name_en: 'Piluda', lat: 24.4212, lng: 71.6712, slot: '૨૫-૩૦ મિનિટ', minOrder: 150, popular: false, landmarks: ['દૂધ મંડળી', 'પ્રાથમિક શાળા', 'પટેલ વાસ'] },
          { id: 'bk-th-3', name_gu: 'રાહ (Rah)', name_en: 'Rah', lat: 24.3512, lng: 71.7112, slot: '૨૫-૩૦ મિનિટ', minOrder: 150, popular: false, landmarks: ['નર્મદા કેનાલ પાસે', 'ગામ ચોરો', 'રામજી મંદિર'] }
        ]
      },
      {
        name_gu: 'ધાનેરા',
        name_en: 'Dhanera',
        villages: [
          { id: 'bk-dn-1', name_gu: 'નેનાવા (Nenava)', name_en: 'Nenava', lat: 24.5512, lng: 72.0112, slot: '૨૦-૩૦ મિનિટ', minOrder: 140, popular: true, landmarks: ['બોર્ડર હાઇવે ચોકડી', 'દૂધ ડેરી', 'પંચાયત'] },
          { id: 'bk-dn-2', name_gu: 'ખીમત (Khimat)', name_en: 'Khimat', lat: 24.4612, lng: 72.1812, slot: '૨૦-૨૫ મિનિટ', minOrder: 140, popular: false, landmarks: ['મુખ્ય બજાર', 'પટેલ વાસ', 'પ્રાથમિક શાળા'] }
        ]
      }
    ]
  },
  {
    id: 'vav_tharad',
    name_gu: 'વાવ-થરાદ (નવો જિલ્લો)',
    name_en: 'Vav-Tharad',
    region: 'ઉત્તર ગુજરાત',
    centerLat: 24.3712,
    centerLng: 71.5112,
    talukas: [
      {
        name_gu: 'વાવ',
        name_en: 'Vav',
        villages: [
          { id: 'vt-vv-1', name_gu: 'વાવ ગ્રામીણ (Vav Rural)', name_en: 'Vav Rural', lat: 24.3612, lng: 71.5012, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['મુખ્ય બજાર ચોક', 'નર્મદા કેનાલ રોડ', 'દૂધ મંડળી', 'પ્રાથમિક શાળા'] },
          { id: 'vt-vv-2', name_gu: 'ઢીમા (Dhima)', name_en: 'Dhima', lat: 24.3412, lng: 71.4612, slot: '૨૦-૩૦ મિનિટ', minOrder: 140, popular: true, landmarks: ['ધરણીધર ભગવાન મંદિર ચોક', 'ધર્મશાળા રોડ', 'પટેલ વાસ'] },
          { id: 'vt-vv-3', name_gu: 'માવસરી (Mavsari)', name_en: 'Mavsari', lat: 24.4512, lng: 71.3812, slot: '૨૫-૩૫ મિનિટ', minOrder: 150, popular: false, landmarks: ['બોર્ડર રોડ', 'પંચાયત ભવન', 'દૂધ કેન્દ્ર'] }
        ]
      },
      {
        name_gu: 'સુઈગામ',
        name_en: 'Suigam',
        villages: [
          { id: 'vt-sg-1', name_gu: 'નડાબેટ સીમાદર્શન (Nadabet)', name_en: 'Nadabet Suigam', lat: 24.2112, lng: 71.2212, slot: '૨૫-૩૫ મિનિટ', minOrder: 150, popular: true, landmarks: ['નડેશ્વરી માતાજી મંદિર', 'સીમાદર્શન ગેટ', 'પંચાયત ચોક'] },
          { id: 'vt-sg-2', name_gu: 'સુઈગામ ગ્રામીણ (Suigam Rural)', name_en: 'Suigam Rural', lat: 24.1612, lng: 71.3512, slot: '૨૦-૩૦ મિનિટ', minOrder: 140, popular: false, landmarks: ['બસ સ્ટેશન ચોક', 'દૂધ મંડળી', 'પ્રાથમિક શાળા'] }
        ]
      },
      {
        name_gu: 'ભાભર',
        name_en: 'Bhabhar',
        villages: [
          { id: 'vt-bh-1', name_gu: 'ભાભર ગ્રામીણ (Bhabhar Rural)', name_en: 'Bhabhar Rural', lat: 24.0812, lng: 71.5812, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['માર્કેટ યાર્ડ રોડ', 'હાઇવે ચોકડી', 'દૂધ ડેરી'] },
          { id: 'vt-bh-2', name_gu: 'મીઠા (Mitha Bhabhar)', name_en: 'Mitha Bhabhar', lat: 24.0912, lng: 71.6312, slot: '૨૦-૩૦ મિનિટ', minOrder: 130, popular: false, landmarks: ['પટેલ વાસ', 'ગામ તળાવ', 'હનુમાનજી મંદિર'] }
        ]
      },
      {
        name_gu: 'દિયોદર',
        name_en: 'Diodar',
        villages: [
          { id: 'vt-dd-1', name_gu: 'દિયોદર ગ્રામીણ (Diodar Rural)', name_en: 'Diodar Rural', lat: 24.1012, lng: 71.7712, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['ઓગડનાથ મહાદેવ રોડ', 'દૂધ મંડળી', 'પટેલ વાસ'] },
          { id: 'vt-dd-2', name_gu: 'ઓઢા (Odha)', name_en: 'Odha', lat: 24.1412, lng: 71.8112, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['બસ સ્ટેન્ડ', 'પંચાયત ભવન', 'શાળા ચોક'] }
        ]
      },
      {
        name_gu: 'લાખણી',
        name_en: 'Lakhani',
        villages: [
          { id: 'vt-lk-1', name_gu: 'લાખણી ગ્રામીણ (Lakhani Rural)', name_en: 'Lakhani Rural', lat: 24.3012, lng: 71.9312, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['ગેળા હનુમાનજી રોડ', 'મુખ્ય બજાર', 'દૂધ ડેરી'] },
          { id: 'vt-lk-2', name_gu: 'આગથળા (Agathala)', name_en: 'Agathala', lat: 24.2712, lng: 71.8912, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['પટેલ વાસ', 'રામજી મંદિર', 'પ્રાથમિક શાળા'] }
        ]
      }
    ]
  },
  {
    id: 'sabarkantha',
    name_gu: 'સાબરકાંઠા',
    name_en: 'Sabarkantha',
    region: 'ઉત્તર ગુજરાત',
    centerLat: 23.6037,
    centerLng: 72.9624,
    talukas: [
      {
        name_gu: 'હિંમતનગર',
        name_en: 'Himatnagar',
        villages: [
          { id: 'sk-hm-1', name_gu: 'ગાંભોઈ (Gambhoi)', name_en: 'Gambhoi', lat: 23.5112, lng: 73.0412, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['સાબર ડેરી રૂટ', 'ચાર રસ્તા ચોક', 'પટેલ વાસ', 'પ્રાથમિક શાળા'] },
          { id: 'sk-hm-2', name_gu: 'હડમતિયા (Hadmatiya)', name_en: 'Hadmatiya', lat: 23.6412, lng: 72.9112, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['શિવ મંદિર', 'દૂધ મંડળી', 'ગામનું તળાવ'] },
          { id: 'sk-hm-3', name_gu: 'ઇલોલ (Ilol)', name_en: 'Ilol', lat: 23.6612, lng: 72.8812, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['દરબાર ચોક', 'મુખ્ય બજાર', 'દૂધ ડેરી'] },
          { id: 'sk-hm-4', name_gu: 'બેરણા (Berna)', name_en: 'Berna', lat: 23.6212, lng: 73.0112, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['પટેલ વાસ', 'ગામ તળાવ', 'પ્રાથમિક શાળા'] }
        ]
      },
      {
        name_gu: 'ઇડર',
        name_en: 'Idar',
        villages: [
          { id: 'sk-id-1', name_gu: 'ઇડર ગ્રામીણ (Idar Rural)', name_en: 'Idar Rural', lat: 23.8342, lng: 73.0035, slot: '૨૦-૨૫ મિનિટ', minOrder: 140, popular: true, landmarks: ['ઇડરિયો ગઢ તળેટી', 'રાણી તળાવ રોડ', 'દૂધ કેન્દ્ર', 'પટેલ વાસ'] },
          { id: 'sk-id-2', name_gu: 'લાલોડા (Laloda)', name_en: 'Laloda', lat: 23.8012, lng: 73.0512, slot: '૨૫-૩૦ મિનિટ', minOrder: 140, popular: false, landmarks: ['મુખ્ય ચોરો', 'હનુમાનજી મંદિર', 'વાડી વિસ્તાર'] },
          { id: 'sk-id-3', name_gu: 'જાદર (Jadar)', name_en: 'Jadar', lat: 23.7512, lng: 72.9412, slot: '૧૫-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['રેલ્વે સ્ટેશન રોડ', 'બજાર ચોક', 'દૂધ મંડળી'] },
          { id: 'sk-id-4', name_gu: 'વડાલી (Vadali)', name_en: 'Vadali', lat: 23.9412, lng: 73.0312, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['ટાવર ચોક', 'શાકભાજી માર્કેટ', 'દૂધ ડેરી'] }
        ]
      },
      {
        name_gu: 'પ્રાંતિજ',
        name_en: 'Prantij',
        villages: [
          { id: 'sk-pr-1', name_gu: 'પ્રાંતિજ ગ્રામ્ય (Prantij Rural)', name_en: 'Prantij Rural', lat: 23.4431, lng: 72.8596, slot: '૧૫-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['બોખા તળાવ રોડ', 'સ્વામિનારાયણ મંદિર', 'દૂધ મંડળી'] },
          { id: 'sk-pr-2', name_gu: 'સલાલ (Salal)', name_en: 'Salal', lat: 23.4912, lng: 72.8912, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['રેલ્વે સ્ટેશન ફળિયું', 'પટેલ વાસ', 'શાળા ચોક'] },
          { id: 'sk-pr-3', name_gu: 'સોનાસણ (Sonasan)', name_en: 'Sonasan', lat: 23.4112, lng: 72.8312, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['સાબરમતી કાંઠો', 'દૂધ કેન્દ્ર', 'હનુમાન મંદિર'] },
          { id: 'sk-pr-4', name_gu: 'મજરા (Majra)', name_en: 'Majra', lat: 23.3912, lng: 72.8612, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['હાઇવે ચોકડી', 'પટેલ વાસ', 'પંચાયત'] }
        ]
      },
      {
        name_gu: 'તલોદ',
        name_en: 'Talod',
        villages: [
          { id: 'sk-tl-1', name_gu: 'રણાસણ (Ranasan)', name_en: 'Ranasan', lat: 23.3614, lng: 72.9612, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['દરબાર ગઢ ચોક', 'દૂધ મંડળી', 'ગામનો કૂવો'] },
          { id: 'sk-tl-2', name_gu: 'હરસોલ (Harsol)', name_en: 'Harsol', lat: 23.3712, lng: 73.0312, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['મેશ્વો નદી પુલ', 'બજાર ચોક', 'પટેલ વાસ'] },
          { id: 'sk-tl-3', name_gu: 'રોઝડ (Rojhad)', name_en: 'Rojhad', lat: 23.3412, lng: 72.9212, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['પ્રાથમિક શાળા', 'દૂધ ડેરી', 'મહાદેવ મંદિર'] }
        ]
      },
      {
        name_gu: 'વિજયનગર',
        name_en: 'Vijaynagar',
        villages: [
          { id: 'sk-vj-1', name_gu: 'પોળો ફોરેસ્ટ ગ્રામ્ય (Polo Forest)', name_en: 'Polo Forest Village', lat: 23.9812, lng: 73.2512, slot: '૨૫-૩૫ મિનિટ', minOrder: 200, popular: true, landmarks: ['હરણાવ નદી કાંઠો', 'શરણેશ્વર મંદિર ચોક', 'ઇકો કેમ્પ સાઇટ'] },
          { id: 'sk-vj-2', name_gu: 'ચિઠોડા (Chithoda)', name_en: 'Chithoda', lat: 23.9912, lng: 73.3112, slot: '૨૫-૩૫ મિનિટ', minOrder: 160, popular: false, landmarks: ['મુખ્ય બજાર', 'વન કચેરી રોડ', 'દૂધ કેન્દ્ર'] }
        ]
      }
    ]
  },
  {
    id: 'aravalli',
    name_gu: 'અરવલ્લી',
    name_en: 'Aravalli',
    region: 'ઉત્તર ગુજરાત',
    centerLat: 23.5428,
    centerLng: 73.2981,
    talukas: [
      {
        name_gu: 'મોડાસા',
        name_en: 'Modasa',
        villages: [
          { id: 'ar-md-1', name_gu: 'ટીંટોઈ (Tintoi)', name_en: 'Tintoi', lat: 23.4812, lng: 73.2812, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['માઝુમ ડેમ રોડ', 'મુખ્ય ચોરો', 'દૂધ ડેરી', 'પટેલ વાસ'] },
          { id: 'ar-md-2', name_gu: 'મેઘરજ રોડ ગ્રામ્ય', name_en: 'Meghraj Road Village', lat: 23.5112, lng: 73.3412, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['હાઇવે હોટલ પાસે', 'પ્રાથમિક શાળા', 'હનુમાનજી મંદિર'] },
          { id: 'ar-md-3', name_gu: 'સકરીયા (Sakariya)', name_en: 'Sakariya', lat: 23.4512, lng: 73.2912, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['પટેલ વાસ', 'દૂધ મંડળી', 'ગામ તળાવ'] },
          { id: 'ar-md-4', name_gu: 'ધનસુરા (Dhansura)', name_en: 'Dhansura', lat: 23.3512, lng: 73.2112, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['મોડાસા-કપડવંજ હાઇવે', 'માર્કેટ યાર્ડ', 'બજાર ચોક'] }
        ]
      },
      {
        name_gu: 'ભિલોડા',
        name_en: 'Bhiloda',
        villages: [
          { id: 'ar-bh-1', name_gu: 'શામળાજી ગ્રામ્ય (Shamlaji)', name_en: 'Shamlaji Rural', lat: 23.6812, lng: 73.3812, slot: '૧૫-૨૫ મિનિટ', minOrder: 140, popular: true, landmarks: ['મંદિર પરિસર ચોક', 'મેશવો નદી ઘાટ', 'ધર્મશાળા રોડ'] },
          { id: 'ar-bh-2', name_gu: 'લુસાડિયા (Lusadiya)', name_en: 'Lusadiya', lat: 23.7112, lng: 73.2912, slot: '૨૫-૩૦ મિનિટ', minOrder: 140, popular: false, landmarks: ['મિશન ચોક', 'પ્રાથમિક શાળા', 'દૂધ મંડળી'] },
          { id: 'ar-bh-3', name_gu: 'મઉ (Mau)', name_en: 'Mau', lat: 23.6412, lng: 73.2412, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['ગામ ચોરો', 'રામજી મંદિર', 'દૂધ ડેરી'] }
        ]
      },
      {
        name_gu: 'બાયડ',
        name_en: 'Bayad',
        villages: [
          { id: 'ar-by-1', name_gu: 'ડેમાઈ (Demai)', name_en: 'Demai', lat: 23.2112, lng: 73.1812, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['મુખ્ય ફળિયું', 'દૂધ મંડળી', 'ગામનું તળાવ'] },
          { id: 'ar-by-2', name_gu: 'સાઠંબા (Sathamba)', name_en: 'Sathamba', lat: 23.1912, lng: 73.2712, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['દરબાર ચોક', 'સરકારી હાઈસ્કૂલ', 'પટેલ વાસ'] },
          { id: 'ar-by-3', name_gu: 'આંબલીયારા (Ambaliyara)', name_en: 'Ambaliyara', lat: 23.2212, lng: 73.1112, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['વાત્રક નદી કાંઠો', 'દૂધ ડેરી', 'પટેલ વાસ'] },
          { id: 'ar-by-4', name_gu: 'ચોઈલા (Choila)', name_en: 'Choila', lat: 23.2612, lng: 73.1612, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['ગામ તળાવ', 'પંચાયત ભવન', 'હનુમાન મંદિર'] }
        ]
      }
    ]
  },

  // =================== મધ્ય ગુજરાત (Central Gujarat) ===================
  {
    id: 'ahmedabad',
    name_gu: 'અમદાવાદ ગ્રામીણ',
    name_en: 'Ahmedabad Rural',
    region: 'મધ્ય ગુજરાત',
    centerLat: 23.0225,
    centerLng: 72.5714,
    talukas: [
      {
        name_gu: 'સાણંદ',
        name_en: 'Sanand',
        villages: [
          { id: 'ah-sn-1', name_gu: 'શેલા ગ્રામ્ય (Shela Rural)', name_en: 'Shela Rural', lat: 23.0112, lng: 72.4612, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['ક્લબ રોડ', 'ગામ તળાવ', 'પટેલ વાસ', 'શાળા ચોક'] },
          { id: 'ah-sn-2', name_gu: 'મણિપુર (Manipur)', name_en: 'Manipur', lat: 23.0012, lng: 72.4312, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['ગોધાવી રોડ', 'દૂધ ડેરી', 'મહાદેવ મંદિર'] },
          { id: 'ah-sn-3', name_gu: 'ગોધાવી (Godhavi)', name_en: 'Godhavi', lat: 22.9912, lng: 72.4012, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['મુખ્ય ભાગોળ', 'પંચાયત ઘર', 'શ્રીજી સોસાયટી'] },
          { id: 'ah-sn-4', name_gu: 'ચાંગોદર (Changodar)', name_en: 'Changodar', lat: 22.9112, lng: 72.4312, slot: '૧૫-૨૦ મિનિટ', minOrder: 140, popular: true, landmarks: ['ઇન્ડસ્ટ્રીયલ ગેટ', 'ગામનો દરવાજો', 'રામદેવપીર મંદિર'] }
        ]
      },
      {
        name_gu: 'દસ્ક્રોઈ',
        name_en: 'Daskroi',
        villages: [
          { id: 'ah-ds-1', name_gu: 'કુહા (Kuha)', name_en: 'Kuha', lat: 22.9812, lng: 72.7812, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['ઇન્દોર હાઇવે ચોકડી', 'દૂધ મંડળી', 'પાટીદાર વાસ'] },
          { id: 'ah-ds-2', name_gu: 'બારેજા (Bareja)', name_en: 'Bareja', lat: 22.8712, lng: 72.5812, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['નેશનલ હાઇવે ૮', 'ગામ બજાર', 'સ્વામિનારાયણ મંદિર'] },
          { id: 'ah-ds-3', name_gu: 'અસલાલી (Aslali)', name_en: 'Aslali', lat: 22.9112, lng: 72.5912, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['રિંગ રોડ સર્કલ', 'પટેલ વાસ', 'દૂધ ડેરી'] },
          { id: 'ah-ds-4', name_gu: 'કણભા (Kanbha)', name_en: 'Kanbha', lat: 23.0012, lng: 72.7512, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['ગામ તળાવ', 'પંચાયત ભવન', 'હનુમાન મંદિર'] }
        ]
      },
      {
        name_gu: 'ધોળકા',
        name_en: 'Dholka',
        villages: [
          { id: 'ah-dh-1', name_gu: 'કોઠ (Koth)', name_en: 'Koth', lat: 22.7512, lng: 72.3112, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['ગણેશ મંદિર રોડ', 'દૂધ ડેરી', 'ગામ ચોક'] },
          { id: 'ah-dh-2', name_gu: 'બગોદરા (Bagodara)', name_en: 'Bagodara', lat: 22.6112, lng: 72.1612, slot: '૧૫-૨૫ મિનિટ', minOrder: 140, popular: true, landmarks: ['હાઇવે જંકશન', 'સરકારી દવાખાનું', 'બસ ડેપો સામે'] },
          { id: 'ah-dh-3', name_gu: 'વૌઠા (Vautha)', name_en: 'Vautha', lat: 22.6712, lng: 72.5312, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['સપ્તસંગમ નદી તટ', 'મેળા ગ્રાઉન્ડ', 'દૂધ કેન્દ્ર'] },
          { id: 'ah-dh-4', name_gu: 'ભુવાલડી (Bhuvaldi)', name_en: 'Bhuvaldi', lat: 22.7312, lng: 72.4412, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['પ્રાથમિક શાળા', 'પટેલ વાસ', 'ગામ ચોરો'] }
        ]
      },
      {
        name_gu: 'વિરમગામ',
        name_en: 'Viramgam',
        villages: [
          { id: 'ah-vg-1', name_gu: 'નળ સરોવર ગ્રામ્ય (Nalsarovar)', name_en: 'Nalsarovar Village', lat: 22.8112, lng: 72.0312, slot: '૨૫-૩૦ મિનિટ', minOrder: 160, popular: true, landmarks: ['બોટિંગ પોઇન્ટ', 'પક્ષી દર્શન ગેટ', 'પંચાયત ચોક'] },
          { id: 'ah-vg-2', name_gu: 'માંડલ (Mandal)', name_en: 'Mandal', lat: 23.2812, lng: 71.9112, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['મુખ્ય બજાર', 'દૂધ મંડળી', 'પટેલ વાસ'] },
          { id: 'ah-vg-3', name_gu: 'હાંસલપુર વિરમગામ (Hansalpur)', name_en: 'Hansalpur', lat: 23.2112, lng: 72.0212, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['હાઇવે ચોકડી', 'રામજી મંદિર', 'શાળા'] }
        ]
      },
      {
        name_gu: 'બાવળા',
        name_en: 'Bavla',
        villages: [
          { id: 'ah-bv-1', name_gu: 'કેરાળા (Kerala)', name_en: 'Kerala Bavla', lat: 22.8112, lng: 72.3412, slot: '૧૫-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['જીઆઇડીસી ગેટ', 'દૂધ ડેરી', 'પટેલ વાસ'] },
          { id: 'ah-bv-2', name_gu: 'રાજપુરા (Rajpura Bavla)', name_en: 'Rajpura', lat: 22.8612, lng: 72.3812, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['ગામ તળાવ', 'પંચાયત ભવન', 'હનુમાન મંદિર'] }
        ]
      }
    ]
  },
  {
    id: 'anand',
    name_gu: 'આણંદ',
    name_en: 'Anand',
    region: 'મધ્ય ગુજરાત',
    centerLat: 22.5645,
    centerLng: 72.9289,
    talukas: [
      {
        name_gu: 'આણંદ ગ્રામીણ',
        name_en: 'Anand Rural',
        villages: [
          { id: 'an-gr-1', name_gu: 'કરમસદ (Karamsad)', name_en: 'Karamsad', lat: 22.5412, lng: 72.8912, slot: '૧૫-૨૦ મિનિટ', minOrder: 100, popular: true, landmarks: ['સરદાર પટેલ સ્મારક', 'પાટીદાર વાસ', 'દૂધ મંડળી', 'હાઈસ્કૂલ રોડ'] },
          { id: 'an-gr-2', name_gu: 'મોગરી (Mogri)', name_en: 'Mogri', lat: 22.5312, lng: 72.9312, slot: '૧૫-૨૦ મિનિટ', minOrder: 100, popular: true, landmarks: ['ગામ તળાવ', 'વિદ્યાનગર રોડ', 'મહાદેવ મંદિર'] },
          { id: 'an-gr-3', name_gu: 'બોરીયાવી (Boriavi)', name_en: 'Boriavi', lat: 22.6012, lng: 72.9512, slot: '૧૫-૨૫ મિનિટ', minOrder: 110, popular: false, landmarks: ['રેલ્વે ફાટક', 'કોળી વાસ', 'દૂધ કેન્દ્ર'] },
          { id: 'an-gr-4', name_gu: 'સામરખા (Samarkha)', name_en: 'Samarkha', lat: 22.6212, lng: 72.9812, slot: '૧૫-૨૦ મિનિટ', minOrder: 110, popular: true, landmarks: ['હાઇવે ક્રોસિંગ', 'અમૂલ ડેરી કેન્દ્ર', 'પટેલ વાસ'] },
          { id: 'an-gr-5', name_gu: 'ઓડ (Ode)', name_en: 'Ode', lat: 22.6112, lng: 73.1112, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['મુખ્ય બજાર', 'નવા વાસ', 'પંચાયત ચોક'] }
        ]
      },
      {
        name_gu: 'પેટલાદ',
        name_en: 'Petlad',
        villages: [
          { id: 'an-pt-1', name_gu: 'ધર્મજ (Dharmaj)', name_en: 'Dharmaj', lat: 22.4612, lng: 72.7912, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['એનઆરઆઈ સોસાયટી', 'જલારામ મંદિર', 'ગ્રીન ગાર્ડન ચોક', 'પટેલ વાસ'] },
          { id: 'an-pt-2', name_gu: 'ભાદરણ (Bhadran)', name_en: 'Bhadran', lat: 22.3612, lng: 72.8912, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['દરબાર ચોક', 'સરકારી શાળા', 'દૂધ સહકારી મંડળી'] },
          { id: 'an-pt-3', name_gu: 'સોજિત્રા (Sojitra)', name_en: 'Sojitra', lat: 22.5412, lng: 72.7212, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['મલ્લા તળાવ', 'પટેલ વાસ', 'બજાર ચોક'] },
          { id: 'an-pt-4', name_gu: 'નાર (Nar)', name_en: 'Nar', lat: 22.4812, lng: 72.7112, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['રેલ્વે સ્ટેશન રોડ', 'દૂધ ડેરી', 'મહાદેવ મંદિર'] }
        ]
      },
      {
        name_gu: 'ખંભાત',
        name_en: 'Khambhat',
        villages: [
          { id: 'an-kh-1', name_gu: 'કણભાટ (Kanbhat)', name_en: 'Kanbhat', lat: 22.3112, lng: 72.6112, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['દરિયા કિનારો રોડ', 'હલવો માર્કેટ', 'ગામનો ચોરો'] },
          { id: 'an-kh-2', name_gu: 'તારાપુર (Tarapur)', name_en: 'Tarapur', lat: 22.4812, lng: 72.6512, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['હાઇવે ચોકડી', 'મુખ્ય બજાર', 'દૂધ મંડળી'] },
          { id: 'an-kh-3', name_gu: 'સોખડા ખંભાત (Sokhda)', name_en: 'Sokhda', lat: 22.3512, lng: 72.6412, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['પ્રાથમિક શાળા', 'પટેલ વાસ', 'રામજી મંદિર'] }
        ]
      },
      {
        name_gu: 'બોરસદ',
        name_en: 'Borsad',
        villages: [
          { id: 'an-br-1', name_gu: 'વાસણા (Vasna Borsad)', name_en: 'Vasna', lat: 22.4112, lng: 72.8812, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['પટેલ વાસ', 'દૂધ ડેરી', 'પ્રાથમિક શાળા'] },
          { id: 'an-br-2', name_gu: 'આંકલાવ (Anklav)', name_en: 'Anklav', lat: 22.3712, lng: 73.0112, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['મહીસાગર રોડ', 'મુખ્ય બજાર', 'દૂધ મંડળી'] },
          { id: 'an-br-3', name_gu: 'ભાદરણિયા (Bhadraniya)', name_en: 'Bhadraniya', lat: 22.3812, lng: 72.8612, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['ગામ તળાવ', 'પંચાયત ભવન', 'હનુમાનજી મંદિર'] }
        ]
      }
    ]
  },
  {
    id: 'kheda',
    name_gu: 'ખેડા (નડિયાદ)',
    name_en: 'Kheda (Nadiad)',
    region: 'મધ્ય ગુજરાત',
    centerLat: 22.7533,
    centerLng: 72.6836,
    talukas: [
      {
        name_gu: 'નડિયાદ ગ્રામીણ',
        name_en: 'Nadiad Rural',
        villages: [
          { id: 'kh-nd-1', name_gu: 'ઉત્તરસંડા (Uttarsanda)', name_en: 'Uttarsanda', lat: 22.6412, lng: 72.8912, slot: '૧૫-૨૦ મિનિટ', minOrder: 100, popular: true, landmarks: ['મઠિયા-પાપડ બજાર', 'રેલ્વે સ્ટેશન ફળિયું', 'સ્વામિનારાયણ મંદિર'] },
          { id: 'kh-nd-2', name_gu: 'પીજ (Pij)', name_en: 'Pij', lat: 22.6812, lng: 72.8112, slot: '૧૫-૨૦ મિનિટ', minOrder: 100, popular: true, landmarks: ['ટીવી ટાવર ચોક', 'પટેલ વાસ', 'દૂધ ડેરી'] },
          { id: 'kh-nd-3', name_gu: 'ચકલાસી (Chaklasi)', name_en: 'Chaklasi', lat: 22.6612, lng: 72.9412, slot: '૧૫-૨૦ મિનિટ', minOrder: 110, popular: true, landmarks: ['મુખ્ય બજાર', 'દૂધ મંડળી', 'પટેલ વાસ'] },
          { id: 'kh-nd-4', name_gu: 'વડતાલ (Vadtal)', name_en: 'Vadtal', lat: 22.5885, lng: 72.8752, slot: '૧૫-૨૦ મિનિટ', minOrder: 110, popular: true, landmarks: ['સ્વામિનારાયણ મંદિર પરિસર', 'ગોમતી તળાવ', 'ધર્મશાળા રોડ'] }
        ]
      },
      {
        name_gu: 'ઠાસરા (ડાકોર)',
        name_en: 'Thasra (Dakor)',
        villages: [
          { id: 'kh-th-1', name_gu: 'ડાકોર ગ્રામ્ય (Dakor Rural)', name_en: 'Dakor Rural', lat: 22.7551, lng: 73.1491, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['રણછોડરાયજી મંદિર પરિસર', 'ગોમતી તળાવ ઘાટ', 'ધર્મશાળા રોડ', 'દૂધ મંડળી'] },
          { id: 'kh-th-2', name_gu: 'સેવાલિયા (Sevaliya)', name_en: 'Sevaliya', lat: 22.8112, lng: 73.3412, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['મહી નદી પુલ', 'થર્મલ પાવર રોડ', 'બજાર ચોક'] },
          { id: 'kh-th-3', name_gu: 'ગળતેશ્વર (Galteshwar)', name_en: 'Galteshwar', lat: 22.7912, lng: 73.2412, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['મહાદેવ મંદિર ઘાટ', 'ગળતી નદી કાંઠો', 'પંચાયત'] }
        ]
      },
      {
        name_gu: 'મહેમદાવાદ',
        name_en: 'Mahemdavad',
        villages: [
          { id: 'kh-mh-1', name_gu: 'ખાત્રજ (Khatraj)', name_en: 'Khatraj', lat: 22.8412, lng: 72.7612, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['વાત્રક નદી કાંઠો', 'સિદ્ધિ વિનાયક ધામ', 'પટેલ વાસ'] },
          { id: 'kh-mh-2', name_gu: 'સિંહુજ (Sinhuj)', name_en: 'Sinhuj', lat: 22.8012, lng: 72.7912, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['ગામ તળાવ', 'દૂધ મંડળી', 'પ્રાથમિક શાળા'] },
          { id: 'kh-mh-3', name_gu: 'મહુધા (Mahudha)', name_en: 'Mahudha', lat: 22.8112, lng: 72.9312, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['ટાવર ચોક', 'પટેલ વાસ', 'દૂધ ડેરી'] }
        ]
      },
      {
        name_gu: 'કપડવંજ',
        name_en: 'Kapadvanj',
        villages: [
          { id: 'kh-kp-1', name_gu: 'અંતાલી (Antoli)', name_en: 'Antoli', lat: 23.0112, lng: 73.0812, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['ગામનો કુંડ', 'પંચાયત ચોક', 'દૂધ કેન્દ્ર'] },
          { id: 'kh-kp-2', name_gu: 'તોરણા (Torna)', name_en: 'Torna', lat: 23.0412, lng: 73.0112, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['પટેલ વાસ', 'દૂધ ડેરી', 'મહાદેવ મંદિર'] },
          { id: 'kh-kp-3', name_gu: 'કઠલાલ (Kathlal)', name_en: 'Kathlal', lat: 22.8912, lng: 73.0012, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['હાઇવે ચોકડી', 'મુખ્ય બજાર', 'દૂધ મંડળી'] }
        ]
      }
    ]
  },
  {
    id: 'vadodara',
    name_gu: 'વડોદરા ગ્રામીણ',
    name_en: 'Vadodara Rural',
    region: 'મધ્ય ગુજરાત',
    centerLat: 22.3072,
    centerLng: 73.1812,
    talukas: [
      {
        name_gu: 'વડોદરા ગ્રામીણ',
        name_en: 'Vadodara Rural',
        villages: [
          { id: 'vd-gr-1', name_gu: 'ભાયલી (Bhayli)', name_en: 'Bhayli', lat: 22.2812, lng: 73.1112, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['કેનાલ રોડ', 'પટેલ વાસ', 'ગામ તળાવ', 'પ્રાથમિક શાળા'] },
          { id: 'vd-gr-2', name_gu: 'સેવાસી (Sevasi)', name_en: 'Sevasi', lat: 22.3112, lng: 73.1212, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['વાવ રોડ', 'મહાદેવ મંદિર', 'દૂધ ડેરી'] },
          { id: 'vd-gr-3', name_gu: 'ચાપડ (Chapad)', name_en: 'Chapad', lat: 22.2112, lng: 73.1812, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['ગામ ચોરો', 'હનુમાન મંદિર', 'નવો વાસ'] },
          { id: 'vd-gr-4', name_gu: 'સમાવલી (Samlay / Savli)', name_en: 'Savli', lat: 22.5612, lng: 73.2212, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['જીઆઇડીસી ગેટ', 'મુખ્ય બજાર', 'દૂધ મંડળી'] },
          { id: 'vd-gr-5', name_gu: 'કરજણ (Karjan)', name_en: 'Karjan', lat: 22.0512, lng: 73.1212, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['નેશનલ હાઇવે ૪૮', 'નવા બજાર', 'પટેલ વાસ'] }
        ]
      },
      {
        name_gu: 'વાઘોડિયા',
        name_en: 'Waghodia',
        villages: [
          { id: 'vd-wg-1', name_gu: 'જરોદ (Jarod)', name_en: 'Jarod', lat: 22.3812, lng: 73.3412, slot: '૧૫-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['ચાર રસ્તા', 'પારુલ કેમ્પસ વિસ્તાર', 'દૂધ મંડળી'] },
          { id: 'vd-wg-2', name_gu: 'લીમડા (Limda)', name_en: 'Limda', lat: 22.3012, lng: 73.3712, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['યુનિવર્સિટી ગેટ ૨', 'ગામ ચોક', 'પટેલ વાસ'] },
          { id: 'vd-wg-3', name_gu: 'ગોરજ (Goraj)', name_en: 'Goraj', lat: 22.2712, lng: 73.4412, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['મુનિ સેવા આશ્રમ', 'ગામ તળાવ', 'દૂધ કેન્દ્ર'] }
        ]
      },
      {
        name_gu: 'ડભોઈ',
        name_en: 'Dabhoi',
        villages: [
          { id: 'vd-db-1', name_gu: 'કાયાવરોહણ (Kayavarohan)', name_en: 'Kayavarohan', lat: 22.0812, lng: 73.2412, slot: '૨૦-૨૫ મિનિટ', minOrder: 140, popular: true, landmarks: ['લકુલીશ મંદિર ચોક', 'તીર્થ ધામ', 'દૂધ કેન્દ્ર', 'બજાર રોડ'] },
          { id: 'vd-db-2', name_gu: 'ચાંદોદ (Chandod)', name_en: 'Chandod', lat: 21.9812, lng: 73.4612, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['નર્મદા-ઓરસંગ ત્રિવેણી ઘાટ', 'મલ્હારરાવ ઘાટ', 'બજાર ચોક'] },
          { id: 'vd-db-3', name_gu: 'કરનાળી (Karnali)', name_en: 'Karnali', lat: 21.9712, lng: 73.4412, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['કુબેર ભંડારી મંદિર', 'નર્મદા કિનારો', 'ધર્મશાળા'] }
        ]
      },
      {
        name_gu: 'પાદરા',
        name_en: 'Padra',
        villages: [
          { id: 'vd-pd-1', name_gu: 'મુવાલ (Muval)', name_en: 'Muval', lat: 22.2412, lng: 73.0112, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['શાકભાજી માર્કેટ રોડ', 'દૂધ ડેરી', 'પંચાયત'] },
          { id: 'vd-pd-2', name_gu: 'વડુ (Vadu)', name_en: 'Vadu', lat: 22.2012, lng: 72.9712, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['પટેલ વાસ', 'ગામ ચોરો', 'પ્રાથમિક શાળા'] },
          { id: 'vd-pd-3', name_gu: 'ડબકા (Dabka)', name_en: 'Dabka', lat: 22.2612, lng: 72.9412, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['મહી નદી તટ', 'મહાદેવ મંદિર', 'દૂધ મંડળી'] }
        ]
      }
    ]
  },
  {
    id: 'panchmahal',
    name_gu: 'પંચમહાલ (ગોધરા)',
    name_en: 'Panchmahal (Godhra)',
    region: 'મધ્ય ગુજરાત',
    centerLat: 22.7766,
    centerLng: 73.6148,
    talukas: [
      {
        name_gu: 'હાલોલ (પાવાગઢ)',
        name_en: 'Halol (Pavagadh)',
        villages: [
          { id: 'pm-hl-1', name_gu: 'પાવાગઢ તળેટી (Pavagadh Base)', name_en: 'Pavagadh Base', lat: 22.4912, lng: 73.5312, slot: '૧૫-૨૦ મિનિટ', minOrder: 130, popular: true, landmarks: ['માચી રોપવે ગેટ', 'માનસી તળાવ', 'ધર્મશાળા ચોક', 'દૂધ મંડળી'] },
          { id: 'pm-hl-2', name_gu: 'ચાંપાનેર ગ્રામ્ય (Champaner Heritage)', name_en: 'Champaner Heritage', lat: 22.4812, lng: 73.5412, slot: '૨૦-૨૫ મિનિટ', minOrder: 140, popular: true, landmarks: ['જામા મસ્જિદ રોડ', 'હેરિટેજ ગેટ', 'ગામનો ચોરો'] },
          { id: 'pm-hl-3', name_gu: 'જાંબુઘોડા (Jambughoda)', name_en: 'Jambughoda', lat: 22.3712, lng: 73.7312, slot: '૨૦-૩૦ મિનિટ', minOrder: 140, popular: true, landmarks: ['અભયારણ્ય ગેટ', 'મુખ્ય બજાર', 'દૂધ કેન્દ્ર'] }
        ]
      },
      {
        name_gu: 'ગોધરા ગ્રામીણ',
        name_en: 'Godhra Rural',
        villages: [
          { id: 'pm-gd-1', name_gu: 'વેજલપુર (Vejalpur)', name_en: 'Vejalpur', lat: 22.6912, lng: 73.5612, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['બજાર ચોક', 'પંચાયત ઘર', 'દૂધ ડેરી', 'પટેલ વાસ'] },
          { id: 'pm-gd-2', name_gu: 'ટુંવા (Tuwa)', name_en: 'Tuwa', lat: 22.7912, lng: 73.4612, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['ગરમ પાણીના કુંડ', 'રામજી મંદિર', 'દૂધ મંડળી'] },
          { id: 'pm-gd-3', name_gu: 'શેહરા (Shehra)', name_en: 'Shehra', lat: 22.9512, lng: 73.6312, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['બસ સ્ટેશન રોડ', 'પંચાયત ભવન', 'પ્રાથમિક શાળા'] }
        ]
      },
      {
        name_gu: 'કાલોલ',
        name_en: 'Kalol Panchmahal',
        villages: [
          { id: 'pm-kl-1', name_gu: 'ડેરોલ (Derol)', name_en: 'Derol', lat: 22.6112, lng: 73.4712, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['ડેરોલ સ્ટેશન ફળિયું', 'દૂધ કેન્દ્ર', 'હનુમાનજી મંદિર'] },
          { id: 'pm-kl-2', name_gu: 'અડાદરા (Adadra)', name_en: 'Adadra', lat: 22.5912, lng: 73.4412, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['ગામ તળાવ', 'પટેલ વાસ', 'પંચાયત ચોક'] }
        ]
      }
    ]
  },
  {
    id: 'dahod',
    name_gu: 'દાહોદ',
    name_en: 'Dahod',
    region: 'મધ્ય ગુજરાત',
    centerLat: 22.8378,
    centerLng: 74.2536,
    talukas: [
      {
        name_gu: 'દાહોદ ગ્રામીણ',
        name_en: 'Dahod Rural',
        villages: [
          { id: 'dh-gr-1', name_gu: 'રળીયાતી (Raliyati)', name_en: 'Raliyati', lat: 22.8412, lng: 74.2812, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['દૂધ મંડળી', 'પ્રાથમિક શાળા', 'ગામ ચોક'] },
          { id: 'dh-gr-2', name_gu: 'ગરબાડા (Garbada)', name_en: 'Garbada', lat: 22.6812, lng: 74.3112, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['મુખ્ય બજાર', 'દૂધ ડેરી', 'પંચાયત ચોક'] },
          { id: 'dh-gr-3', name_gu: 'કતવારા (Katwara)', name_en: 'Katwara', lat: 22.7712, lng: 74.3312, slot: '૨૦-૩૦ મિનિટ', minOrder: 130, popular: false, landmarks: ['ગામ તળાવ', 'હનુમાન મંદિર', 'શાળા'] }
        ]
      },
      {
        name_gu: 'ઝાલોદ',
        name_en: 'Jhalod',
        villages: [
          { id: 'dh-jh-1', name_gu: 'લીમડી (Limdi Dahod)', name_en: 'Limdi Dahod', lat: 23.0812, lng: 74.1512, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['મુખ્ય બજાર', 'માછણ નદી કાંઠો', 'દૂધ કેન્દ્ર'] },
          { id: 'dh-jh-2', name_gu: 'સુખસર (Sukhsar)', name_en: 'Sukhsar', lat: 23.1412, lng: 74.0212, slot: '૨૦-૩૦ મિનિટ', minOrder: 140, popular: false, landmarks: ['બસ સ્ટેશન ચોક', 'પ્રાથમિક શાળા', 'દૂધ મંડળી'] }
        ]
      },
      {
        name_gu: 'દેવગઢ બારિયા',
        name_en: 'Devgadh Baria',
        villages: [
          { id: 'dh-db-1', name_gu: 'પિપલોદ (Piplod)', name_en: 'Piplod', lat: 22.7512, lng: 73.9112, slot: '૨૫-૩૦ મિનિટ', minOrder: 140, popular: false, landmarks: ['રેલ્વે ક્રોસિંગ', 'રાજમહેલ રોડ', 'પંચાયત ચોક'] },
          { id: 'dh-db-2', name_gu: 'લીમખેડા (Limkheda)', name_en: 'Limkheda', lat: 22.8312, lng: 73.9912, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['રેલ્વે સ્ટેશન રોડ', 'બજાર ચોક', 'દૂધ કેન્દ્ર'] }
        ]
      }
    ]
  },
  {
    id: 'mahisagar',
    name_gu: 'મહીસાગર (લુણાવાડા)',
    name_en: 'Mahisagar (Lunawada)',
    region: 'મધ્ય ગુજરાત',
    centerLat: 23.136,
    centerLng: 73.6162,
    talukas: [
      {
        name_gu: 'બાલાસિનોર',
        name_en: 'Balasinor',
        villages: [
          { id: 'ms-bl-1', name_gu: 'રાયોલી ડાયનાસોર પાર્ક ગ્રામ્ય (Rayoli)', name_en: 'Rayoli Village', lat: 23.0412, lng: 73.3412, slot: '૨૦-૨૫ મિનિટ', minOrder: 140, popular: true, landmarks: ['ડાયનાસોર મ્યુઝિયમ ગેટ', 'ગામ તળાવ', 'પંચાયત ભવન'] },
          { id: 'ms-bl-2', name_gu: 'વણાકબોરી (Wanakbori)', name_en: 'Wanakbori', lat: 22.8912, lng: 73.3612, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['મહી ડેમ રોડ', 'થર્મલ કોલોની ગેટ', 'દૂધ મંડળી'] },
          { id: 'ms-bl-3', name_gu: 'વિરપુર મહીસાગર (Virpur Mahisagar)', name_en: 'Virpur Mahisagar', lat: 23.1912, lng: 73.4712, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['મુખ્ય બજાર', 'દૂધ ડેરી', 'રામજી મંદિર'] }
        ]
      },
      {
        name_gu: 'લુણાવાડા',
        name_en: 'Lunawada',
        villages: [
          { id: 'ms-ln-1', name_gu: 'મલેકપુર (Malekpur)', name_en: 'Malekpur', lat: 23.1912, lng: 73.5812, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['મહી નદી રોડ', 'દૂધ ડેરી', 'મુખ્ય ફળિયું'] },
          { id: 'ms-ln-2', name_gu: 'સંતરામપુર (Santrampur)', name_en: 'Santrampur', lat: 23.1912, lng: 73.8912, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['માનગઢ હિલ રોડ', 'બજાર ચોક', 'દૂધ મંડળી'] },
          { id: 'ms-ln-3', name_gu: 'કડાણા (Kadana)', name_en: 'Kadana', lat: 23.3112, lng: 73.8312, slot: '૨૫-૩૦ મિનિટ', minOrder: 140, popular: true, landmarks: ['કડાણા ડેમ રોડ', 'પંચાયત ચોક', 'શાળા'] }
        ]
      }
    ]
  },
  {
    id: 'chhota_udepur',
    name_gu: 'છોટા ઉદેપુર',
    name_en: 'Chhota Udepur',
    region: 'મધ્ય ગુજરાત',
    centerLat: 22.3108,
    centerLng: 74.0135,
    talukas: [
      {
        name_gu: 'બોડેલી',
        name_en: 'Bodeli',
        villages: [
          { id: 'cu-bd-1', name_gu: 'અલીપુરા (Alipura)', name_en: 'Alipura', lat: 22.2612, lng: 73.7112, slot: '૧૫-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['ઓરસંગ નદી પુલ', 'ચાર રસ્તા ચોક', 'દૂધ ડેરી'] },
          { id: 'cu-bd-2', name_gu: 'જબુગામ (Jabugam)', name_en: 'Jabugam', lat: 22.3012, lng: 73.7812, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['રેલ્વે સ્ટેશન રોડ', 'કૃષિ કેન્દ્ર', 'પંચાયત'] },
          { id: 'cu-bd-3', name_gu: 'પાવી જેતપુર (Pavi Jetpur)', name_en: 'Pavi Jetpur', lat: 22.3412, lng: 73.8312, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['મુખ્ય બજાર', 'દૂધ મંડળી', 'હનુમાન મંદિર'] }
        ]
      },
      {
        name_gu: 'સંખેડા',
        name_en: 'Sankheda',
        villages: [
          { id: 'cu-sk-1', name_gu: 'બહાદરપુર (Bahadarpur)', name_en: 'Bahadarpur', lat: 22.1812, lng: 73.6012, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['લાકડાના ફર્નિચર બજાર', 'ગામનો ચોરો', 'પટેલ વાસ'] },
          { id: 'cu-sk-2', name_gu: 'નસવાડી (Naswadi)', name_en: 'Naswadi', lat: 22.0512, lng: 73.7512, slot: '૨૦-૩૦ મિનિટ', minOrder: 140, popular: false, landmarks: ['બસ સ્ટેશન ચોક', 'પ્રાથમિક શાળા', 'દૂધ કેન્દ્ર'] },
          { id: 'cu-sk-3', name_gu: 'કવાંટ (Kawant)', name_en: 'Kawant', lat: 22.0912, lng: 74.0512, slot: '૨૫-૩૦ મિનિટ', minOrder: 150, popular: false, landmarks: ['ગેર મેળો ગ્રાઉન્ડ', 'મુખ્ય બજાર', 'પંચાયત'] }
        ]
      }
    ]
  },

  // =================== દક્ષિણ ગુજરાત (South Gujarat) ===================
  {
    id: 'surat',
    name_gu: 'સુરત ગ્રામીણ',
    name_en: 'Surat Rural',
    region: 'દક્ષિણ ગુજરાત',
    centerLat: 21.1702,
    centerLng: 72.8311,
    talukas: [
      {
        name_gu: 'કામરેજ',
        name_en: 'Kamrej',
        villages: [
          { id: 'sr-km-1', name_gu: 'ખોલવડ (Kholvad)', name_en: 'Kholvad', lat: 21.2712, lng: 72.9612, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['તાપી નદી તટ', 'ચાર રસ્તા ચોક', 'પટેલ વાસ', 'દૂધ ડેરી'] },
          { id: 'sr-km-2', name_gu: 'વલથાણ (Valthan)', name_en: 'Valthan', lat: 21.2412, lng: 72.9812, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['હાઇવે ટોલનાકા રોડ', 'સુગર ફેક્ટરી વિસ્તાર', 'પંચાયત'] },
          { id: 'sr-km-3', name_gu: 'કઠોર (Kathor)', name_en: 'Kathor', lat: 21.2812, lng: 72.9312, slot: '૧૫-૨૦ મિનિટ', minOrder: 110, popular: true, landmarks: ['તાપી બ્રિજ પાસે', 'મુખ્ય બજાર', 'દૂધ મંડળી'] },
          { id: 'sr-km-4', name_gu: 'પાસોદરા (Pasodara)', name_en: 'Pasodara', lat: 21.2612, lng: 72.9212, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['પાટીયા ચોકડી', 'પટેલ ફળિયું', 'પ્રાથમિક શાળા'] }
        ]
      },
      {
        name_gu: 'બારડોલી',
        name_en: 'Bardoli',
        villages: [
          { id: 'sr-bd-1', name_gu: 'બાબલા (Babla)', name_en: 'Babla', lat: 21.1112, lng: 73.1112, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['સ્વરાજ આશ્રમ રોડ', 'સુગર મિલ ગેટ', 'પાટીદાર વાસ'] },
          { id: 'sr-bd-2', name_gu: 'કડોદ (Kadod)', name_en: 'Kadod', lat: 21.1912, lng: 73.1812, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['તાપી કાંઠો', 'ગામનો મુખ્ય દરવાજો', 'શ્રી રામ મંદિર'] },
          { id: 'sr-bd-3', name_gu: 'મઢી (Madhi)', name_en: 'Madhi', lat: 21.1312, lng: 73.2112, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['સુગર ફેક્ટરી રોડ', 'ખમણ બજાર', 'દૂધ ડેરી'] },
          { id: 'sr-bd-4', name_gu: 'મોટા (Mota)', name_en: 'Mota', lat: 21.1512, lng: 73.0612, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['રામજી મંદિર ચોક', 'પટેલ ફળિયું', 'પંચાયત'] }
        ]
      },
      {
        name_gu: 'ઓલપાડ',
        name_en: 'Olpad',
        villages: [
          { id: 'sr-ol-1', name_gu: 'સાયણ ગ્રામ્ય (Sayan Rural)', name_en: 'Sayan Rural', lat: 21.3212, lng: 72.8812, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['સુગર ફેક્ટરી રોડ', 'રેલ્વે ક્રોસિંગ ફળિયું', 'દૂધ કેન્દ્ર'] },
          { id: 'sr-ol-2', name_gu: 'કીમ ગ્રામ્ય (Kim Rural)', name_en: 'Kim Rural', lat: 21.4012, lng: 72.9312, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['હાઇવે સર્કલ', 'ઇન્ડસ્ટ્રીયલ પાર્ક', 'ગામ ચોક'] },
          { id: 'sr-ol-3', name_gu: 'મસમા (Masma)', name_en: 'Masma', lat: 21.3012, lng: 72.7812, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['ગામ તળાવ', 'પટેલ વાસ', 'પ્રાથમિક શાળા'] },
          { id: 'sr-ol-4', name_gu: 'સરસ (Saras)', name_en: 'Saras', lat: 21.3412, lng: 72.7312, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['સિદ્ધનાથ મહાદેવ મંદિર', 'દૂધ મંડળી', 'પંચાયત'] }
        ]
      },
      {
        name_gu: 'ચોર્યાસી',
        name_en: 'Choryasi',
        villages: [
          { id: 'sr-ch-1', name_gu: 'ડુમસ ગ્રામ્ય (Dumas Rural)', name_en: 'Dumas Rural', lat: 21.0812, lng: 72.7112, slot: '૧૫-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['દરિયા કિનારો રોડ', 'લંગર ચોક', 'ગણેશ મંદિર', 'કોળી વાસ'] },
          { id: 'sr-ch-2', name_gu: 'હજીરા ગ્રામ્ય (Hazira)', name_en: 'Hazira', lat: 21.1112, lng: 72.6512, slot: '૨૦-૨૫ મિનિટ', minOrder: 140, popular: true, landmarks: ['પોર્ટ રોડ', 'ગામનો દરવાજો', 'પંચાયત ચોક'] },
          { id: 'sr-ch-3', name_gu: 'સચીન ગ્રામ્ય (Sachin Rural)', name_en: 'Sachin Rural', lat: 21.0812, lng: 72.8812, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['જીઆઇડીસી ગેટ', 'રેલ્વે સ્ટેશન રોડ', 'દૂધ ડેરી'] }
        ]
      }
    ]
  },
  {
    id: 'bharuch',
    name_gu: 'ભરૂચ',
    name_en: 'Bharuch',
    region: 'દક્ષિણ ગુજરાત',
    centerLat: 21.7051,
    centerLng: 72.9959,
    talukas: [
      {
        name_gu: 'અંકલેશ્વર',
        name_en: 'Ankleshwar',
        villages: [
          { id: 'bh-ak-1', name_gu: 'માંડવા (Mandva)', name_en: 'Mandva', lat: 21.6112, lng: 73.0112, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['જીઆઇડીસી રોડ', 'ગામ તળાવ', 'પટેલ વાસ', 'હનુમાનજી મંદિર'] },
          { id: 'bh-ak-2', name_gu: 'ગડખોલ (Gadkhol)', name_en: 'Gadkhol', lat: 21.6212, lng: 73.0412, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['પાટિયા ચોકડી', 'પટેલ સોસાયટી', 'દૂધ મંડળી'] },
          { id: 'bh-ak-3', name_gu: 'હાંસોટ (Hansot)', name_en: 'Hansot', lat: 21.5812, lng: 72.8112, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['મુખ્ય બજાર', 'દૂધ ડેરી', 'પંચાયત ભવન'] }
        ]
      },
      {
        name_gu: 'વાગરા (દહેજ)',
        name_en: 'Vagra (Dahej)',
        villages: [
          { id: 'bh-vg-1', name_gu: 'દહેજ ગ્રામ્ય (Dahej Village)', name_en: 'Dahej Village', lat: 21.7112, lng: 72.5812, slot: '૨૦-૨૫ મિનિટ', minOrder: 150, popular: true, landmarks: ['બંદર રોડ', 'એસઇઝેડ ગેટ ૧', 'ગ્રામ પંચાયત ચોક'] },
          { id: 'bh-vg-2', name_gu: 'જોલવા (Jolva)', name_en: 'Jolva', lat: 21.7412, lng: 72.6412, slot: '૨૦-૨૫ મિનિટ', minOrder: 140, popular: false, landmarks: ['જીઆઇડીસી રોડ', 'ગામ તળાવ', 'દૂધ કેન્દ્ર'] },
          { id: 'bh-vg-3', name_gu: 'વાગરા ગ્રામ્ય (Vagra Village)', name_en: 'Vagra Village', lat: 21.8412, lng: 72.8412, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['મુખ્ય ચોક', 'પંચાયત ભવન', 'શાળા'] }
        ]
      },
      {
        name_gu: 'ભરૂચ ગ્રામીણ',
        name_en: 'Bharuch Rural',
        villages: [
          { id: 'bh-gr-1', name_gu: 'શુક્લતીર્થ (Shuklatirth)', name_en: 'Shuklatirth', lat: 21.7512, lng: 73.1212, slot: '૧૫-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['નર્મદા નદી ઘાટ', 'ઓમકારેશ્વર મંદિર ચોક', 'દૂધ ડેરી'] },
          { id: 'bh-gr-2', name_gu: 'પાલેજ (Palej)', name_en: 'Palej', lat: 21.9212, lng: 73.0812, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['નેશનલ હાઇવે ૪૮', 'રેલ્વે સ્ટેશન રોડ', 'બજાર ચોક'] },
          { id: 'bh-gr-3', name_gu: 'નબીપુર (Nabipur)', name_en: 'Nabipur', lat: 21.8212, lng: 73.0512, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['હાઇવે ક્રોસિંગ', 'દૂધ મંડળી', 'પટેલ વાસ'] }
        ]
      },
      {
        name_gu: 'જંબુસર',
        name_en: 'Jambusar',
        villages: [
          { id: 'bh-jb-1', name_gu: 'કાવી (Kavi)', name_en: 'Kavi', lat: 22.1912, lng: 72.6312, slot: '૨૦-૩૦ મિનિટ', minOrder: 140, popular: true, landmarks: ['સ્તંભેશ્વર મહાદેવ રોડ', 'દરિયા કિનારો', 'પંચાયત'] },
          { id: 'bh-jb-2', name_gu: 'ટંકારીયા (Tankariya)', name_en: 'Tankariya', lat: 21.9112, lng: 72.8112, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['મુખ્ય બજાર', 'દૂધ ડેરી', 'શાળા ચોક'] }
        ]
      }
    ]
  },
  {
    id: 'navsari',
    name_gu: 'નવસારી',
    name_en: 'Navsari',
    region: 'દક્ષિણ ગુજરાત',
    centerLat: 20.9467,
    centerLng: 72.9282,
    talukas: [
      {
        name_gu: 'જલાલપોર',
        name_en: 'Jalalpore',
        villages: [
          { id: 'nv-jl-1', name_gu: 'દાંડી (Dandi Heritage)', name_en: 'Dandi Village', lat: 20.8812, lng: 72.7912, slot: '૧૫-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['રાષ્ટ્રીય મીઠા સત્યાગ્રહ સ્મારક', 'દરિયા કિનારો', 'પંચાયત ભવન', 'પ્રાથમિક શાળા'] },
          { id: 'nv-jl-2', name_gu: 'ઉભરાટ ગ્રામ્ય (Ubhrat)', name_en: 'Ubhrat Rural', lat: 20.9512, lng: 72.7712, slot: '૨૦-૨૫ મિનિટ', minOrder: 140, popular: false, landmarks: ['બીચ રોડ', 'માછીમાર વાસ', 'દૂધ કેન્દ્ર'] },
          { id: 'nv-jl-3', name_gu: 'મરોલી (Maroli)', name_en: 'Maroli', lat: 21.0212, lng: 72.9112, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['રેલ્વે સ્ટેશન બજાર', 'પટેલ ફળિયું', 'દૂધ મંડળી'] },
          { id: 'nv-jl-4', name_gu: 'વેસ્મા (Vesma)', name_en: 'Vesma', lat: 21.0312, lng: 72.9612, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['હાઇવે ચોકડી', 'રામજી મંદિર', 'પંચાયત'] }
        ]
      },
      {
        name_gu: 'ગણદેવી',
        name_en: 'Gandevi',
        villages: [
          { id: 'nv-gd-1', name_gu: 'અમલસાડ (Amalsad)', name_en: 'Amalsad', lat: 20.8112, lng: 72.9612, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['ચીકુ વાડી વિસ્તાર', 'રેલ્વે ફાટક ચોક', 'અંધેશ્વર મહાદેવ રોડ'] },
          { id: 'nv-gd-2', name_gu: 'બીલીમોરા ગ્રામ્ય (Bilimora Rural)', name_en: 'Bilimora Rural', lat: 20.7612, lng: 72.9512, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['અંબિકા નદી કાંઠો', 'સોમનાથ મંદિર ચોક', 'પટેલ વાસ'] },
          { id: 'nv-gd-3', name_gu: 'ચીખલી (Chikhli)', name_en: 'Chikhli', lat: 20.7512, lng: 73.0612, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['નેશનલ હાઇવે ૪૮', 'મેઇન બજાર', 'દૂધ મંડળી'] },
          { id: 'nv-gd-4', name_gu: 'વાંસદા (Vansda)', name_en: 'Vansda', lat: 20.7612, lng: 73.3612, slot: '૨૦-૩૦ મિનિટ', minOrder: 140, popular: false, landmarks: ['રાજમહેલ ચોક', 'નેશનલ પાર્ક રોડ', 'પંચાયત'] }
        ]
      }
    ]
  },
  {
    id: 'valsad',
    name_gu: 'વલસાડ',
    name_en: 'Valsad',
    region: 'દક્ષિણ ગુજરાત',
    centerLat: 20.5992,
    centerLng: 72.9342,
    talukas: [
      {
        name_gu: 'વલસાડ ગ્રામીણ',
        name_en: 'Valsad Rural',
        villages: [
          { id: 'vl-gr-1', name_gu: 'તીથલ ગ્રામ્ય (Tithal Rural)', name_en: 'Tithal Rural', lat: 20.6012, lng: 72.9012, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['સ્વામિનારાયણ મંદિર રોડ', 'સાંઈબાબા મંદિર ચોક', 'હાફૂસ કેરી વાડી'] },
          { id: 'vl-gr-2', name_gu: 'ડુંગરી (Dungri)', name_en: 'Dungri', lat: 20.6812, lng: 72.9512, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['રેલ્વે સ્ટેશન બજાર', 'દૂધ ડેરી', 'પંચાયત'] },
          { id: 'vl-gr-3', name_gu: 'અતુલ (Atul)', name_en: 'Atul', lat: 20.5312, lng: 72.9312, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['પાર નદી પુલ', 'કેમ્પસ ગેટ', 'પટેલ ફળિયું'] }
        ]
      },
      {
        name_gu: 'પારડી',
        name_en: 'Pardi',
        villages: [
          { id: 'vl-pr-1', name_gu: 'ઉદવાડા ગ્રામ્ય (Udvada)', name_en: 'Udvada Rural', lat: 20.4812, lng: 72.9212, slot: '૧૫-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['ઈરાનશાહ આતશ બહેરામ ચોક', 'પારસી વાસ', 'ગામ તળાવ'] },
          { id: 'vl-pr-2', name_gu: 'વાપી ગ્રામ્ય (Vapi Rural)', name_en: 'Vapi Rural', lat: 20.3812, lng: 72.9112, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['દમણગંગા રોડ', 'ચણોદ ગામ', 'પંચાયત ચોક'] },
          { id: 'vl-pr-3', name_gu: 'બલિઠા (Balitha)', name_en: 'Balitha', lat: 20.4112, lng: 72.9212, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['હાઇવે સર્કલ', 'પટેલ ફળિયું', 'દૂધ કેન્દ્ર'] }
        ]
      },
      {
        name_gu: 'ઉમરગામ',
        name_en: 'Umbergaon',
        villages: [
          { id: 'vl-um-1', name_gu: 'સંજાણ (Sanjan)', name_en: 'Sanjan', lat: 20.2012, lng: 72.8012, slot: '૨૦-૩૦ મિનિટ', minOrder: 140, popular: true, landmarks: ['સંજાણ સ્તંભ રોડ', 'વરાલી નદી કિનારો', 'પંચાયત ચોક'] },
          { id: 'vl-um-2', name_gu: 'ભિલાડ (Bhilad)', name_en: 'Bhilad', lat: 20.2712, lng: 72.8312, slot: '૧૫-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['હાઇવે ચેકપોસ્ટ', 'રેલ્વે સ્ટેશન રોડ', 'બજાર ચોક'] },
          { id: 'vl-um-3', name_gu: 'સરીગામ (Sarigam)', name_en: 'Sarigam', lat: 20.3012, lng: 72.8512, slot: '૧૫-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['જીઆઇડીસી ગેટ', 'ગામ તળાવ', 'દૂધ મંડળી'] }
        ]
      }
    ]
  },
  {
    id: 'narmada',
    name_gu: 'નર્મદા (રાજપીપળા)',
    name_en: 'Narmada (Rajpipla)',
    region: 'દક્ષિણ ગુજરાત',
    centerLat: 21.8712,
    centerLng: 73.5012,
    talukas: [
      {
        name_gu: 'ગરૂડેશ્વર (એકતા નગર)',
        name_en: 'Garudeshwar (Ekta Nagar)',
        villages: [
          { id: 'nr-gr-1', name_gu: 'કેવડિયા ગ્રામ્ય (Kevadia Rural)', name_en: 'Kevadia Rural', lat: 21.8912, lng: 73.7112, slot: '૧૫-૨૫ મિનિટ', minOrder: 140, popular: true, landmarks: ['સ્ટેચ્યુ ઓફ યુનિટી વ્યૂ રોડ', 'નર્મદા ઘાટ', 'દૂધ કેન્દ્ર', 'પંચાયત'] },
          { id: 'nr-gr-2', name_gu: 'ગોરા (Gora)', name_en: 'Gora', lat: 21.8612, lng: 73.6812, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['નર્મદા ડેમ કોલોની', 'શૂલપાણેશ્વર મંદિર ચોક'] },
          { id: 'nr-gr-3', name_gu: 'તિલકવાડા (Tilakwada)', name_en: 'Tilakwada', lat: 21.9412, lng: 73.5812, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['નર્મદા નદી ઘાટ', 'મુખ્ય બજાર', 'દૂધ મંડળી'] }
        ]
      },
      {
        name_gu: 'નાંદોદ',
        name_en: 'Nandod',
        villages: [
          { id: 'nr-nd-1', name_gu: 'પોઈચા ગ્રામ્ય (Poicha)', name_en: 'Poicha Rural', lat: 21.9312, lng: 73.4512, slot: '૧૫-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['નીલકંઠધામ સ્વામિનારાયણ મંદિર', 'નર્મદા બ્રિજ રોડ', 'દૂધ ડેરી'] },
          { id: 'nr-nd-2', name_gu: 'દેડિયાપાડા (Dediapada)', name_en: 'Dediapada', lat: 21.6212, lng: 73.5912, slot: '૨૫-૩૦ મિનિટ', minOrder: 140, popular: true, landmarks: ['મુખ્ય બજાર', 'દૂધ કેન્દ્ર', 'પંચાયત ભવન'] },
          { id: 'nr-nd-3', name_gu: 'સાગબારા (Sagbara)', name_en: 'Sagbara', lat: 21.5512, lng: 73.7912, slot: '૨૫-૩૫ મિનિટ', minOrder: 150, popular: false, landmarks: ['બસ સ્ટેશન ચોક', 'વન વિસ્તાર રોડ', 'શાળા'] }
        ]
      }
    ]
  },
  {
    id: 'tapi',
    name_gu: 'તાપી (વ્યારા)',
    name_en: 'Tapi (Vyara)',
    region: 'દક્ષિણ ગુજરાત',
    centerLat: 21.1167,
    centerLng: 73.3833,
    talukas: [
      {
        name_gu: 'વ્યારા ગ્રામીણ',
        name_en: 'Vyara Rural',
        villages: [
          { id: 'tp-vy-1', name_gu: 'બાજીપુરા (Bajipura)', name_en: 'Bajipura', lat: 21.1412, lng: 73.2812, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['સુમુલ ડેરી શીત કેન્દ્ર', 'નેશનલ હાઇવે ૫૩', 'ગામ ચોરો'] },
          { id: 'tp-vy-2', name_gu: 'કાકરાપાર ગ્રામ્ય (Kakrapar)', name_en: 'Kakrapar', lat: 21.2312, lng: 73.3412, slot: '૨૦-૨૫ મિનિટ', minOrder: 140, popular: false, landmarks: ['અણુમથક કોલોની બહાર', 'કેનાલ રોડ', 'પંચાયત'] },
          { id: 'tp-vy-3', name_gu: 'વાલોડ (Valod)', name_en: 'Valod', lat: 21.0412, lng: 73.2612, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['લીજ્જત પાપડ કેન્દ્ર', 'મુખ્ય બજાર', 'દૂધ મંડળી'] },
          { id: 'tp-vy-4', name_gu: 'ડોલવણ (Dolvan)', name_en: 'Dolvan', lat: 20.9212, lng: 73.3412, slot: '૨૦-૩૦ મિનિટ', minOrder: 130, popular: false, landmarks: ['ગામ તળાવ', 'પ્રાથમિક શાળા', 'પંચાયત ચોક'] }
        ]
      },
      {
        name_gu: 'સોનગઢ',
        name_en: 'Songadh',
        villages: [
          { id: 'tp-sg-1', name_gu: 'ઉકાઈ ગ્રામ્ય (Ukai Rural)', name_en: 'Ukai Rural', lat: 21.2812, lng: 73.5812, slot: '૨૦-૨૫ મિનિટ', minOrder: 140, popular: true, landmarks: ['ઉકાઈ ડેમ વ્યૂ પોઈન્ટ', 'તાપી નદી રોડ', 'દૂધ મંડળી'] },
          { id: 'tp-sg-2', name_gu: 'નિઝર (Nizar)', name_en: 'Nizar', lat: 21.4612, lng: 74.2012, slot: '૨૫-૩૫ મિનિટ', minOrder: 150, popular: false, landmarks: ['મુખ્ય બજાર', 'દૂધ કેન્દ્ર', 'પંચાયત ભવન'] }
        ]
      }
    ]
  },
  {
    id: 'dang',
    name_gu: 'ડાંગ (આહવા)',
    name_en: 'Dang (Ahwa)',
    region: 'દક્ષિણ ગુજરાત',
    centerLat: 20.7512,
    centerLng: 73.6812,
    talukas: [
      {
        name_gu: 'આહવા',
        name_en: 'Ahwa',
        villages: [
          { id: 'dg-ah-1', name_gu: 'સાપુતારા ગ્રામ્ય (Saputara Rural)', name_en: 'Saputara Rural', lat: 20.5712, lng: 73.7412, slot: '૧૫-૨૫ મિનિટ', minOrder: 150, popular: true, landmarks: ['લેક વ્યૂ રોડ', 'રોઝ ગાર્ડન ચોક', 'આદિવાસી મ્યુઝિયમ'] },
          { id: 'dg-ah-2', name_gu: 'શબરીધામ સુબીર (Shabridham)', name_en: 'Shabridham', lat: 20.9112, lng: 73.7812, slot: '૨૫-૩૫ મિનિટ', minOrder: 160, popular: true, landmarks: ['શબરી કુટીર', 'પંપા સરોવર રોડ', 'વન વિસ્તાર ચોક'] },
          { id: 'dg-ah-3', name_gu: 'મહાલ ઈકો કેમ્પ (Mahal)', name_en: 'Mahal', lat: 20.9112, lng: 73.6512, slot: '૨૫-૩૫ મિનિટ', minOrder: 150, popular: false, landmarks: ['પૂર્ણા નદી કાંઠો', 'વન કુટીર', 'પંચાયત'] }
        ]
      },
      {
        name_gu: 'વધઈ',
        name_en: 'Waghai',
        villages: [
          { id: 'dg-wg-1', name_gu: 'ગિરા ધોધ ગ્રામ્ય (Gira Falls)', name_en: 'Gira Falls Village', lat: 20.7612, lng: 73.5112, slot: '૨૦-૨૫ મિનિટ', minOrder: 140, popular: true, landmarks: ['બોટનિકલ ગાર્ડન ગેટ', 'અંબિકા નદી પટ', 'દૂધ કેન્દ્ર'] },
          { id: 'dg-wg-2', name_gu: 'પિંપરી (Pimpri)', name_en: 'Pimpri', lat: 20.7512, lng: 73.5912, slot: '૨૦-૩૦ મિનિટ', minOrder: 140, popular: false, landmarks: ['આહવા હાઇવે', 'પ્રાથમિક શાળા', 'ગામ ચોરો'] },
          { id: 'dg-wg-3', name_gu: 'સાકરપાતળ (Sakarpatal)', name_en: 'Sakarpatal', lat: 20.7812, lng: 73.5512, slot: '૨૦-૩૦ મિનિટ', minOrder: 140, popular: false, landmarks: ['મુખ્ય ફળિયું', 'દૂધ મંડળી', 'પંચાયત'] }
        ]
      },
      {
        name_gu: 'સુબીર',
        name_en: 'Subir',
        villages: [
          { id: 'dg-sb-1', name_gu: 'સુબીર ગ્રામીણ (Subir Rural)', name_en: 'Subir Rural', lat: 20.9212, lng: 73.7612, slot: '૨૫-૩૫ મિનિટ', minOrder: 150, popular: true, landmarks: ['સુબીર બજાર ચોક', 'વન વિભાગ કચેરી', 'પ્રાથમિક શાળા'] },
          { id: 'dg-sb-2', name_gu: 'સિંગાણા (Singana)', name_en: 'Singana', lat: 20.9512, lng: 73.7312, slot: '૨૫-૩૫ મિનિટ', minOrder: 150, popular: false, landmarks: ['પૂર્ણા નદી રોડ', 'પંચાયત ભવન', 'દૂધ કેન્દ્ર'] }
        ]
      }
    ]
  },

  // =================== સૌરાષ્ટ્ર (Saurashtra) ===================
  {
    id: 'rajkot',
    name_gu: 'રાજકોટ',
    name_en: 'Rajkot',
    region: 'સૌરાષ્ટ્ર',
    centerLat: 22.3039,
    centerLng: 70.8022,
    talukas: [
      {
        name_gu: 'ગોંડલ',
        name_en: 'Gondal',
        villages: [
          { id: 'rj-gd-1', name_gu: 'વિરપુર જલારામ (Virpur)', name_en: 'Virpur Jalaram', lat: 21.8412, lng: 70.7612, slot: '૧૫-૨૦ મિનિટ', minOrder: 100, popular: true, landmarks: ['જલારામ બાપા મંદિર ચોક', 'અન્નક્ષેત્ર રોડ', 'મુખ્ય બજાર', 'દૂધ ડેરી'] },
          { id: 'rj-gd-2', name_gu: 'કાગવડ ખોડલધામ (Kagvad)', name_en: 'Kagvad Khodaldham', lat: 21.7812, lng: 70.7112, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['ખોડલધામ મંદિર મુખ્ય ગેટ', 'શક્તિ વન ચોક', 'ખેડૂત વાસ'] },
          { id: 'rj-gd-3', name_gu: 'ભૂણાવા (Bhunava)', name_en: 'Bhunava', lat: 21.9112, lng: 70.7812, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['હાઇવે હોટલ પાસે', 'પટેલ વાસ', 'દૂધ મંડળી'] },
          { id: 'rj-gd-4', name_gu: 'મોવિયા (Moviya)', name_en: 'Moviya', lat: 21.9212, lng: 70.8512, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['પટેલ ચોક', 'દૂધ ડેરી', 'પ્રાથમિક શાળા'] },
          { id: 'rj-gd-5', name_gu: 'ગોમટા (Gomta)', name_en: 'Gomta', lat: 21.8812, lng: 70.7912, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['ભાદર નદી કાંઠો', 'રામજી મંદિર', 'પંચાયત'] }
        ]
      },
      {
        name_gu: 'રાજકોટ ગ્રામીણ',
        name_en: 'Rajkot Rural',
        villages: [
          { id: 'rj-gr-1', name_gu: 'કુવાડવા (Kuvadva)', name_en: 'Kuvadva', lat: 22.3712, lng: 70.9312, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['હાઇવે સર્કલ', 'જીઆઇડીસી રોડ', 'ગામનો દરવાજો', 'પંચાયત ચોક'] },
          { id: 'rj-gr-2', name_gu: 'શાપર વેરાવળ (Shapar)', name_en: 'Shapar Veraval', lat: 22.1812, lng: 70.7812, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['ઇન્ડસ્ટ્રીયલ ઝોન મેઇન રોડ', 'શીતળા માતા મંદિર', 'પટેલ સોસાયટી'] },
          { id: 'rj-gr-3', name_gu: 'મેટોડા (Metoda)', name_en: 'Metoda', lat: 22.2412, lng: 70.6612, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['જીઆઇડીસી ગેટ ૧', 'કાલાવડ રોડ', 'પટેલ વાસ'] },
          { id: 'rj-gr-4', name_gu: 'સરધાર (Sardhar)', name_en: 'Sardhar', lat: 22.1312, lng: 70.9812, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['સ્વામિનારાયણ મંદિર', 'મુખ્ય બજાર', 'દૂધ મંડળી'] }
        ]
      },
      {
        name_gu: 'જેતપુર',
        name_en: 'Jetpur',
        villages: [
          { id: 'rj-jp-1', name_gu: 'પેઢલા (Pedhla)', name_en: 'Pedhla', lat: 21.7312, lng: 70.6212, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['સાડી ડાઇંગ માર્કેટ રોડ', 'ભાદર નદી કિનારો', 'દૂધ કેન્દ્ર'] },
          { id: 'rj-jp-2', name_gu: 'જેતલસર (Jetalsar)', name_en: 'Jetalsar', lat: 21.6612, lng: 70.5712, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['રેલ્વે જંકશન ચોક', 'ગામ તળાવ', 'પંચાયત ભવન'] },
          { id: 'rj-jp-3', name_gu: 'દેવકી ગાલોળ (Devki Galol)', name_en: 'Devki Galol', lat: 21.6912, lng: 70.7212, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['રામજી મંદિર ચોક', 'પટેલ વાસ', 'શાળા'] }
        ]
      },
      {
        name_gu: 'જસદણ',
        name_en: 'Jasdan',
        villages: [
          { id: 'rj-js-1', name_gu: 'આટકોટ (Atkot)', name_en: 'Atkot', lat: 22.0112, lng: 71.1812, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['કેડી હોસ્પિટલ રોડ', 'ગૌશાળા ચોક', 'પટેલ વાસ'] },
          { id: 'rj-js-2', name_gu: 'વિંછીયા (Vinchhiya)', name_en: 'Vinchhiya', lat: 22.2212, lng: 71.3812, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['મુખ્ય બજાર', 'દૂધ ડેરી', 'પંચાયત ચોક'] },
          { id: 'rj-js-3', name_gu: 'ભાડલા (Bhadla)', name_en: 'Bhadla', lat: 22.1012, lng: 71.0912, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['હાઇવે ચોકડી', 'પ્રાથમિક શાળા', 'હનુમાન મંદિર'] }
        ]
      }
    ]
  },
  {
    id: 'morbi',
    name_gu: 'મોરબી',
    name_en: 'Morbi',
    region: 'સૌરાષ્ટ્ર',
    centerLat: 22.812,
    centerLng: 70.8378,
    talukas: [
      {
        name_gu: 'મોરબી ગ્રામીણ',
        name_en: 'Morbi Rural',
        villages: [
          { id: 'mb-gr-1', name_gu: 'રવાપર (Ravapar)', name_en: 'Ravapar', lat: 22.8012, lng: 70.8112, slot: '૧૫-૨૦ મિનિટ', minOrder: 100, popular: true, landmarks: ['ધૂનડા રોડ', 'પટેલ વાસ', 'ગામનું તળાવ', 'પ્રાથમિક શાળા'] },
          { id: 'mb-gr-2', name_gu: 'લાલપર (Lalpar)', name_en: 'Lalpar', lat: 22.8212, lng: 70.9112, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['સિરામિક સિટી રોડ', 'હનુમાનજી મંદિર', 'દૂધ ડેરી'] },
          { id: 'mb-gr-3', name_gu: 'ટંકારા (Tankara)', name_en: 'Tankara', lat: 22.6612, lng: 70.7512, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['દયાનંદ સરસ્વતી જન્મસ્થાન', 'મુખ્ય બજાર', 'દૂધ મંડળી'] },
          { id: 'mb-gr-4', name_gu: 'ઘુંટુ (Ghuntu)', name_en: 'Ghuntu', lat: 22.8612, lng: 70.8912, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['સિરામિક ઝોન રોડ', 'રામજી મંદિર', 'પંચાયત'] }
        ]
      },
      {
        name_gu: 'વાંકાનેર',
        name_en: 'Wankaner',
        villages: [
          { id: 'mb-wk-1', name_gu: 'સિંધાવદર (Sindhavadar)', name_en: 'Sindhavadar', lat: 22.6812, lng: 70.9512, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['મચ્છુ નદી કાંઠો', 'રાજમહેલ રોડ', 'પંચાયત ચોક'] },
          { id: 'mb-wk-2', name_gu: 'તિથવા (Tithva)', name_en: 'Tithva', lat: 22.5812, lng: 70.9212, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['ગામ તળાવ', 'દૂધ ડેરી', 'પટેલ વાસ'] },
          { id: 'mb-wk-3', name_gu: 'લૂણસર (Lunsar)', name_en: 'Lunsar', lat: 22.6412, lng: 71.0512, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['પ્રાથમિક શાળા', 'હનુમાન મંદિર', 'ચોરો'] }
        ]
      },
      {
        name_gu: 'હળવદ',
        name_en: 'Halvad',
        villages: [
          { id: 'mb-hl-1', name_gu: 'ચરાડવા (Charadva)', name_en: 'Charadva', lat: 22.9812, lng: 71.2112, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['સામંતસર તળાવ', 'બ્રાહ્મણ વાસ', 'દૂધ મંડળી'] },
          { id: 'mb-hl-2', name_gu: 'ટીકર (Tikar Rann)', name_en: 'Tikar', lat: 23.1212, lng: 71.1312, slot: '૨૫-૩૦ મિનિટ', minOrder: 140, popular: false, landmarks: ['રણ કાંઠો રોડ', 'ગામ ચોરો', 'પંચાયત'] },
          { id: 'mb-hl-3', name_gu: 'માળીયા મિયાણા (Maliya Miyana)', name_en: 'Maliya Miyana', lat: 23.0912, lng: 70.7512, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['નેશનલ હાઇવે', 'મીઠા અગર રોડ', 'બજાર ચોક'] }
        ]
      }
    ]
  },
  {
    id: 'jamnagar',
    name_gu: 'જામનગર',
    name_en: 'Jamnagar',
    region: 'સૌરાષ્ટ્ર',
    centerLat: 22.4707,
    centerLng: 70.0577,
    talukas: [
      {
        name_gu: 'જામનગર ગ્રામીણ',
        name_en: 'Jamnagar Rural',
        villages: [
          { id: 'jm-gr-1', name_gu: 'બેડી (Bedi Village)', name_en: 'Bedi Village', lat: 22.5012, lng: 70.0412, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['બંદર રોડ', 'દરગાહ ચોક', 'માછીમાર સોસાયટી'] },
          { id: 'jm-gr-2', name_gu: 'સિક્કા ગ્રામ્ય (Sikka Rural)', name_en: 'Sikka Rural', lat: 22.4312, lng: 69.8312, slot: '૧૫-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['રિલાયન્સ રિફાઇનરી ગેટ રોડ', 'ગામનો દરવાજો', 'પંચાયત'] },
          { id: 'jm-gr-3', name_gu: 'અલિયાબાડા (Aliabada)', name_en: 'Aliabada', lat: 22.4512, lng: 70.2112, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['શાળા કેમ્પસ', 'હાઇવે ચોકડી', 'દૂધ મંડળી'] },
          { id: 'jm-gr-4', name_gu: 'ધુવાવ (Dhuvav)', name_en: 'Dhuvav', lat: 22.4912, lng: 70.1112, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['ગામ તળાવ', 'પટેલ વાસ', 'પંચાયત'] }
        ]
      },
      {
        name_gu: 'કાલાવડ',
        name_en: 'Kalavad',
        villages: [
          { id: 'jm-kl-1', name_gu: 'મોટા વડાળા (Mota Vadala)', name_en: 'Mota Vadala', lat: 22.2512, lng: 70.3812, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['ગામ ચોરો', 'પટેલ વાસ', 'દૂધ ડેરી'] },
          { id: 'jm-kl-2', name_gu: 'નિકાવા (Nikava)', name_en: 'Nikava', lat: 22.1812, lng: 70.4912, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['રાજકોટ રોડ', 'પટેલ વાસ', 'દૂધ કેન્દ્ર'] },
          { id: 'jm-kl-3', name_gu: 'જામજોધપુર (Jamjodhpur)', name_en: 'Jamjodhpur', lat: 21.9012, lng: 70.0312, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['મુખ્ય બજાર', 'વેણુ ડેમ રોડ', 'દૂધ મંડળી'] }
        ]
      },
      {
        name_gu: 'ધ્રોલ',
        name_en: 'Dhrol',
        villages: [
          { id: 'jm-dh-1', name_gu: 'ભૂચર મોરી શહીદ વન ગ્રામ્ય', name_en: 'Bhuchar Mori Village', lat: 22.5612, lng: 70.4112, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['શહીદ સ્મારક રોડ', 'ગામ તળાવ', 'પંચાયત ભવન'] },
          { id: 'jm-dh-2', name_gu: 'જોડિયા (Jodiya)', name_en: 'Jodiya', lat: 22.6912, lng: 70.3012, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['દરિયા કિનારો', 'મુખ્ય બજાર', 'પંચાયત ચોક'] },
          { id: 'jm-dh-3', name_gu: 'લતીપર (Latipar)', name_en: 'Latipar', lat: 22.4912, lng: 70.5112, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['પટેલ વાસ', 'દૂધ ડેરી', 'શાળા'] }
        ]
      }
    ]
  },
  {
    id: 'devbhumi_dwarka',
    name_gu: 'દેવભૂમિ દ્વારકા',
    name_en: 'Devbhumi Dwarka',
    region: 'સૌરાષ્ટ્ર',
    centerLat: 22.2442,
    centerLng: 68.9685,
    talukas: [
      {
        name_gu: 'દ્વારકા',
        name_en: 'Dwarka',
        villages: [
          { id: 'dd-dw-1', name_gu: 'બેટ દ્વારકા (Bet Dwarka)', name_en: 'Bet Dwarka Village', lat: 22.4512, lng: 69.0912, slot: '૨૦-૩૦ મિનિટ', minOrder: 150, popular: true, landmarks: ['સુદર્શન સેતુ એપ્રોચ રોડ', 'શંખોદ્ધાર તીર્થ ચોક', 'દરિયા કિનારો'] },
          { id: 'dd-dw-2', name_gu: 'મીઠાપુર ગ્રામ્ય (Mithapur)', name_en: 'Mithapur Rural', lat: 22.3812, lng: 68.9912, slot: '૧૫-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['ટાટા કેમિકલ્સ ટાઉનશીપ', 'રેલ્વે સ્ટેશન રોડ', 'દૂધ મંડળી'] },
          { id: 'dd-dw-3', name_gu: 'શિવરાજપુર (Shivrajpur)', name_en: 'Shivrajpur', lat: 22.3312, lng: 68.9512, slot: '૨૦-૨૫ મિનિટ', minOrder: 140, popular: true, landmarks: ['બ્લુ ફ્લેગ બીચ રોડ', 'ગામ ચોરો', 'પંચાયત'] },
          { id: 'dd-dw-4', name_gu: 'ઓખા ગ્રામ્ય (Okha Rural)', name_en: 'Okha Rural', lat: 22.4612, lng: 69.0712, slot: '૨૦-૩૦ મિનિટ', minOrder: 140, popular: true, landmarks: ['જેટી રોડ', 'બજાર ચોક', 'રેલ્વે સ્ટેશન'] }
        ]
      },
      {
        name_gu: 'ખંભાળિયા',
        name_en: 'Khambhalia',
        villages: [
          { id: 'dd-kh-1', name_gu: 'સલાયા (Salaya Port Village)', name_en: 'Salaya Village', lat: 22.3112, lng: 69.6012, slot: '૨૦-૨૫ મિનિટ', minOrder: 140, popular: false, landmarks: ['વાહનવટા બંદર', 'મુખ્ય બજાર', 'પંચાયત ચોક'] },
          { id: 'dd-kh-2', name_gu: 'ભાટિયા (Bhatiya)', name_en: 'Bhatiya', lat: 22.1012, lng: 69.2912, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['દ્વારકા હાઇવે', 'બજાર ચોક', 'દૂધ મંડળી'] },
          { id: 'dd-kh-3', name_gu: 'ભાણવડ (Bhanvad)', name_en: 'Bhanvad', lat: 21.9212, lng: 69.7812, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['બરડા ડુંગર રોડ', 'મુખ્ય બજાર', 'પટેલ વાસ'] }
        ]
      }
    ]
  },
  {
    id: 'porbandar',
    name_gu: 'પોરબંદર',
    name_en: 'Porbandar',
    region: 'સૌરાષ્ટ્ર',
    centerLat: 21.6417,
    centerLng: 69.6293,
    talukas: [
      {
        name_gu: 'પોરબંદર ગ્રામીણ',
        name_en: 'Porbandar Rural',
        villages: [
          { id: 'pb-gr-1', name_gu: 'માધવપુર ઘેડ (Madhavpur Ghed)', name_en: 'Madhavpur Ghed', lat: 21.2512, lng: 69.9512, slot: '૧૫-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['રૂક્ષ્મણી-કૃષ્ણ વિવાહ ચોક', 'મેળા ગ્રાઉન્ડ', 'દરિયા કાંઠો', 'દૂધ ડેરી'] },
          { id: 'pb-gr-2', name_gu: 'બગવદર (Bagwadar)', name_en: 'Bagwadar', lat: 21.7512, lng: 69.7512, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['હાઇવે ચોકડી', 'મેઇન બજાર', 'પટેલ વાસ'] },
          { id: 'pb-gr-6', name_gu: 'છાયા ગ્રામ્ય (Chhaya Rural)', name_en: 'Chhaya Rural', lat: 21.6312, lng: 69.6412, slot: '૧૫-૨૦ મિનિટ', minOrder: 110, popular: true, landmarks: ['સુદામાપુરી રોડ', 'મુખ્ય ચોક', 'દૂધ ડેરી'] }
        ]
      },
      {
        name_gu: 'રાણાવાવ',
        name_en: 'Ranavav',
        villages: [
          { id: 'pb-gr-3', name_gu: 'આદિત્યાણા (Adityana)', name_en: 'Adityana', lat: 21.7112, lng: 69.6912, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['ચૂના પથ્થર ખાણ વિસ્તાર', 'જામવંત ગુફા રોડ', 'પંચાયત'] },
          { id: 'pb-gr-4', name_gu: 'રાણાવાવ ગ્રામીણ (Ranavav)', name_en: 'Ranavav Rural', lat: 21.6812, lng: 69.7412, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['સિમેન્ટ ફેક્ટરી રોડ', 'મુખ્ય બજાર', 'દૂધ મંડળી'] },
          { id: 'pb-rn-3', name_gu: 'બિલેશ્વર (Bileshwar)', name_en: 'Bileshwar', lat: 21.7812, lng: 69.7912, slot: '૨૦-૩૦ મિનિટ', minOrder: 130, popular: false, landmarks: ['મહાદેવ મંદિર', 'બરડા ડુંગર તળેટી', 'પંચાયત'] }
        ]
      },
      {
        name_gu: 'કુતિયાણા',
        name_en: 'Kutiyana',
        villages: [
          { id: 'pb-gr-5', name_gu: 'કુતિયાણા ગ્રામીણ (Kutiyana)', name_en: 'Kutiyana', lat: 21.6212, lng: 69.9812, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['ભાદર નદી પુલ', 'બજાર ચોક', 'પટેલ વાસ'] },
          { id: 'pb-kt-2', name_gu: 'મહિયારી (Mahiyari)', name_en: 'Mahiyari', lat: 21.6612, lng: 70.0212, slot: '૨૦-૩૦ મિનિટ', minOrder: 130, popular: false, landmarks: ['ગામ તળાવ', 'રામજી મંદિર', 'દૂધ મંડળી'] }
        ]
      }
    ]
  },
  {
    id: 'junagadh',
    name_gu: 'જૂનાગઢ',
    name_en: 'Junagadh',
    region: 'સૌરાષ્ટ્ર',
    centerLat: 21.5222,
    centerLng: 70.4579,
    talukas: [
      {
        name_gu: 'જૂનાગઢ ગ્રામીણ',
        name_en: 'Junagadh Rural',
        villages: [
          { id: 'jn-gr-1', name_gu: 'ભવનાથ તળેટી (Bhavnath)', name_en: 'Bhavnath Foothills', lat: 21.5312, lng: 70.4812, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['ગિરનાર રોપવે ગેટ', 'મૃગી કુંડ', 'દત્તાત્રેય આશ્રમ રોડ', 'દૂધ કેન્દ્ર'] },
          { id: 'jn-gr-2', name_gu: 'સાબલપુર (Sabalpur)', name_en: 'Sabalpur', lat: 21.5612, lng: 70.4212, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['ચોકડી સર્કલ', 'પટેલ વાસ', 'ગામ તળાવ'] },
          { id: 'jn-gr-3', name_gu: 'વંથલી (Vanthali)', name_en: 'Vanthali', lat: 21.4712, lng: 70.3212, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['ઓઝત નદી પુલ', 'મુખ્ય બજાર', 'દૂધ મંડળી'] },
          { id: 'jn-gr-4', name_gu: 'બિલખા (Bilkha)', name_en: 'Bilkha', lat: 21.4312, lng: 70.6012, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['નાથજીદાદા આશ્રમ', 'ગામનો દરવાજો', 'શાળા ચોક'] }
        ]
      },
      {
        name_gu: 'વિસાવદર (સાસણ ગીર)',
        name_en: 'Visavadar (Sasan Gir)',
        villages: [
          { id: 'jn-vs-1', name_gu: 'સાસણ ગીર ગ્રામ્ય (Sasan Gir)', name_en: 'Sasan Gir Village', lat: 21.1312, lng: 70.5912, slot: '૧૫-૨૫ મિનિટ', minOrder: 140, popular: true, landmarks: ['સિંહ સફારી ગેટ', 'રેલ્વે સ્ટેશન રોડ', 'માલધારી નેસડો', 'દૂધ ડેરી'] },
          { id: 'jn-vs-2', name_gu: 'સતાધાર (Satadhar)', name_en: 'Satadhar', lat: 21.2912, lng: 70.8312, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['આપા ગીગા આશ્રમ પરિસર', 'અન્નક્ષેત્ર રોડ', 'ગૌશાળા ચોક'] },
          { id: 'jn-vs-3', name_gu: 'મેંદરડા (Mendarda)', name_en: 'Mendarda', lat: 21.3112, lng: 70.4412, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['મધુવંતી નદી કાંઠો', 'બજાર ચોક', 'દૂધ મંડળી'] },
          { id: 'jn-vs-4', name_gu: 'ભેંસાણ (Bhesan)', name_en: 'Bhesan', lat: 21.5512, lng: 70.7012, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['પરબ વાવડી રોડ', 'પટેલ વાસ', 'પંચાયત'] }
        ]
      },
      {
        name_gu: 'કેશોદ',
        name_en: 'Keshod',
        villages: [
          { id: 'jn-ks-1', name_gu: 'અગત્રાઈ (Agatrai)', name_en: 'Agatrai', lat: 21.3412, lng: 70.2112, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['ગામનો ચોરો', 'દૂધ સહકારી મંડળી', 'પટેલ વાસ'] },
          { id: 'jn-ks-2', name_gu: 'માણાવદર (Manavadar)', name_en: 'Manavadar', lat: 21.4912, lng: 70.1412, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['રસાલા ડેમ રોડ', 'મુખ્ય બજાર', 'દૂધ ડેરી'] },
          { id: 'jn-ks-3', name_gu: 'માંગરોળ (Mangrol)', name_en: 'Mangrol', lat: 21.1212, lng: 70.1112, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['બંદર રોડ', 'ટાઉન હોલ ચોક', 'પંચાયત'] }
        ]
      }
    ]
  },
  {
    id: 'gir_somnath',
    name_gu: 'ગીર સોમનાથ (વેરાવળ)',
    name_en: 'Gir Somnath (Veraval)',
    region: 'સૌરાષ્ટ્ર',
    centerLat: 20.9012,
    centerLng: 70.3712,
    talukas: [
      {
        name_gu: 'પાટણ-સોમનાથ',
        name_en: 'Patan-Somnath',
        villages: [
          { id: 'gs-sm-1', name_gu: 'સોમનાથ તીર્થ ગ્રામ્ય', name_en: 'Somnath Tirth Village', lat: 20.888, lng: 70.4012, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['પ્રભાસ પાટણ ત્રિવેણી સંગમ ઘાટ', 'ભાલકા તીર્થ રોડ', 'સાગર દર્શન ચોક', 'દૂધ ડેરી'] },
          { id: 'gs-sm-2', name_gu: 'ભાલકા (Bhalka)', name_en: 'Bhalka', lat: 20.8912, lng: 70.3612, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['શ્રી કૃષ્ણ ભાલકા તીર્થ', 'વેરાવળ હાઇવે', 'પંચાયત'] },
          { id: 'gs-sm-3', name_gu: 'પ્રાચી તીર્થ (Prachi Tirth)', name_en: 'Prachi Tirth', lat: 20.9212, lng: 70.6412, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['માધવરાયજી મંદિર', 'સરસ્વતી નદી ઘાટ', 'બજાર ચોક'] },
          { id: 'gs-sm-4', name_gu: 'સુત્રાપાડા (Sutrapada)', name_en: 'Sutrapada', lat: 20.8412, lng: 70.4812, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['બંદર રોડ', 'પટેલ વાસ', 'દૂધ મંડળી'] }
        ]
      },
      {
        name_gu: 'તાલાલા (કેસર કેરી હબ)',
        name_en: 'Talala (Kesar Hub)',
        villages: [
          { id: 'gs-tl-1', name_gu: 'આંબાવાડી ગ્રામ્ય (Ambavadi Talala)', name_en: 'Ambavadi Talala', lat: 21.0512, lng: 70.5212, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['કેસર મેંગો માર્કેટ યાર્ડ', 'ગીર કેનાલ રોડ', 'ખેડૂત સોસાયટી', 'દૂધ કેન્દ્ર'] },
          { id: 'gs-tl-2', name_gu: 'આંકોલવાડી (Ankolwadi)', name_en: 'Ankolwadi', lat: 21.0212, lng: 70.6212, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['ગીર બોર્ડર રોડ', 'પટેલ વાસ', 'પ્રાથમિક શાળા'] },
          { id: 'gs-tl-3', name_gu: 'ભોજદે (Bhojde)', name_en: 'Bhojde', lat: 21.1112, lng: 70.5512, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['હિરણ નદી કાંઠો', 'કેરી વાડી વિસ્તાર', 'દૂધ ડેરી'] }
        ]
      },
      {
        name_gu: 'કોડિનાર',
        name_en: 'Kodinar',
        villages: [
          { id: 'gs-kd-1', name_gu: 'મૂળ દ્વારકા (Mul Dwarka)', name_en: 'Mul Dwarka', lat: 20.7612, lng: 70.6612, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['દરિયા કિનારો', 'પુરાતન મંદિર ચોક', 'માછીમાર સોસાયટી'] },
          { id: 'gs-kd-2', name_gu: 'ઊના (Una)', name_en: 'Una', lat: 20.8212, lng: 71.0412, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['દીવ રોડ', 'ટાવર ચોક', 'દૂધ મંડળી'] },
          { id: 'gs-kd-3', name_gu: 'દેલવાડા ઊના (Delwada Una)', name_en: 'Delwada Una', lat: 20.7712, lng: 71.0512, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['ગુપ્ત પ્રયાગ રોડ', 'બજાર ચોક', 'પંચાયત'] }
        ]
      }
    ]
  },
  {
    id: 'amreli',
    name_gu: 'અમરેલી',
    name_en: 'Amreli',
    region: 'સૌરાષ્ટ્ર',
    centerLat: 21.6032,
    centerLng: 71.2221,
    talukas: [
      {
        name_gu: 'ધારી',
        name_en: 'Dhari',
        villages: [
          { id: 'am-dh-1', name_gu: 'આંબરડી સફારી પાર્ક ગ્રામ્ય', name_en: 'Ambardi Safari Village', lat: 21.3212, lng: 71.0112, slot: '૧૫-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['સફારી ગેટ', 'શેત્રુંજી નદી કાંઠો', 'દૂધ ડેરી'] },
          { id: 'am-dh-2', name_gu: 'ચલાલા (Chalala)', name_en: 'Chalala', lat: 21.4112, lng: 71.1812, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['આપા દાના આશ્રમ', 'ગામનો ચોરો', 'પટેલ વાસ'] },
          { id: 'am-dh-3', name_gu: 'બગસરા (Bagasara)', name_en: 'Bagasara', lat: 21.4912, lng: 70.9512, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['ઇમિટેશન જ્વેલરી બજાર', 'પટેલ વાસ', 'દૂધ મંડળી'] }
        ]
      },
      {
        name_gu: 'રાજુલા (પીપાવાવ)',
        name_en: 'Rajula (Pipavav)',
        villages: [
          { id: 'am-rj-1', name_gu: 'પીપાવાવ પોર્ટ ગ્રામ્ય (Pipavav)', name_en: 'Pipavav Village', lat: 20.9112, lng: 71.5012, slot: '૨૦-૨૫ મિનિટ', minOrder: 150, popular: true, landmarks: ['પોર્ટ એપ્રોચ રોડ', 'કોસ્ટલ હાઇવે', 'દૂધ મંડળી'] },
          { id: 'am-rj-2', name_gu: 'સાવરકુંડલા (Savarkundla)', name_en: 'Savarkundla', lat: 21.3412, lng: 71.3012, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['નાવલી નદી કાંઠો', 'ત્રાજવા બજાર', 'દૂધ ડેરી'] },
          { id: 'am-rj-3', name_gu: 'જાફરાબાદ (Jafrabad)', name_en: 'Jafrabad', lat: 20.8612, lng: 71.3712, slot: '૨૦-૩૦ મિનિટ', minOrder: 140, popular: false, landmarks: ['બંદર રોડ', 'દીવાદાંડી ચોક', 'પંચાયત'] }
        ]
      },
      {
        name_gu: 'લાઠી',
        name_en: 'Lathi',
        villages: [
          { id: 'am-lt-1', name_gu: 'દામનગર (Damnagar)', name_en: 'Damnagar', lat: 21.7012, lng: 71.5112, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['સ્વામિનારાયણ ગુરુકુળ', 'મેઇન બજાર ચોક', 'પંચાયત'] },
          { id: 'am-lt-2', name_gu: 'બાબરા (Babra)', name_en: 'Babra', lat: 21.8412, lng: 71.3112, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['કાળુભાર નદી કાંઠો', 'બજાર ચોક', 'દૂધ મંડળી'] },
          { id: 'am-lt-3', name_gu: 'ચાવંડ (Chavand)', name_en: 'Chavand', lat: 21.7912, lng: 71.4412, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['હાઇવે ચોકડી', 'રામજી મંદિર', 'શાળા'] }
        ]
      }
    ]
  },
  {
    id: 'bhavnagar',
    name_gu: 'ભાવનગર',
    name_en: 'Bhavnagar',
    region: 'સૌરાષ્ટ્ર',
    centerLat: 21.7645,
    centerLng: 72.1519,
    talukas: [
      {
        name_gu: 'પાલિતાણા',
        name_en: 'Palitana',
        villages: [
          { id: 'bv-pl-1', name_gu: 'શેત્રુંજય તળેટી ગ્રામ્ય (Palitana Taleti)', name_en: 'Palitana Taleti', lat: 21.5212, lng: 71.8312, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['જૈન તીર્થ ગેટ', 'ધર્મશાળા રોડ', 'દૂધ શીત કેન્દ્ર', 'પંચાયત ભવન'] },
          { id: 'bv-pl-2', name_gu: 'ગારિયાધાર રોડ ગ્રામ્ય', name_en: 'Gariadhar Road Village', lat: 21.5512, lng: 71.7412, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['ખેડૂત વાસ', 'ગામનો કૂવો', 'હનુમાનજી મંદિર'] },
          { id: 'bv-pl-3', name_gu: 'તળાજા (Talaja)', name_en: 'Talaja', lat: 21.3512, lng: 72.0312, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['નરસિંહ મહેતા જન્મસ્થળ', 'બજાર ચોક', 'દૂધ ડેરી'] }
        ]
      },
      {
        name_gu: 'મહુવા (બગદાણા)',
        name_en: 'Mahuwa (Bagdana)',
        villages: [
          { id: 'bv-mh-1', name_gu: 'બગદાણા બાપા સીતારામ (Bagdana)', name_en: 'Bagdana Bapa Sitaram', lat: 21.2112, lng: 71.6812, slot: '૧૫-૨૦ મિનિટ', minOrder: 100, popular: true, landmarks: ['બગદાણા આશ્રમ ચોક', 'બજરંગદાસ બાપા સમાધિ', 'બગડ નદી ઘાટ', 'દૂધ ડેરી'] },
          { id: 'bv-mh-2', name_gu: 'તલગાજરડા (Talgajarda)', name_en: 'Talgajarda', lat: 21.1312, lng: 71.7412, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['ચિત્રકૂટ ધામ', 'રામજી મંદિર ચોક', 'દૂધ મંડળી'] },
          { id: 'bv-mh-3', name_gu: 'કાટપર (Katpar)', name_en: 'Katpar', lat: 21.0612, lng: 71.7812, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['ભવાની બીચ રોડ', 'માછીમાર વાસ', 'પંચાયત'] }
        ]
      },
      {
        name_gu: 'ભાવનગર ગ્રામીણ (કોળિયાક)',
        name_en: 'Bhavnagar Rural',
        villages: [
          { id: 'bv-gr-1', name_gu: 'કોળિયાક નિષ્કલંક મહાદેવ (Koliak)', name_en: 'Koliak Village', lat: 21.6112, lng: 72.2812, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['દરિયાઈ મહાદેવ મંદિર રોડ', 'ભાદરવી અમાસ મેળો ચોક', 'કોળી વાસ'] },
          { id: 'bv-gr-2', name_gu: 'અલંગ શિપ બ્રેકિંગ ગ્રામ્ય', name_en: 'Alang Village', lat: 21.4112, lng: 72.1812, slot: '૨૦-૨૫ મિનિટ', minOrder: 140, popular: true, landmarks: ['શિપયાર્ડ રોડ', 'લેબર કોલોની', 'પંચાયત ચોક'] },
          { id: 'bv-gr-3', name_gu: 'ઘોઘા (Ghogha)', name_en: 'Ghogha', lat: 21.6812, lng: 72.2812, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['રો-રો ફેરી ટર્મિનલ રોડ', 'બંદર ચોક', 'દૂધ મંડળી'] },
          { id: 'bv-gr-4', name_gu: 'વરતેજ (Vartej)', name_en: 'Vartej', lat: 21.7412, lng: 72.0612, slot: '૧૫-૨૦ મિનિટ', minOrder: 110, popular: true, landmarks: ['રાજકોટ હાઇવે ચોકડી', 'પટેલ વાસ', 'શાળા'] }
        ]
      },
      {
        name_gu: 'સિહોર',
        name_en: 'Sihor',
        villages: [
          { id: 'bv-sh-1', name_gu: 'સોનગઢ (Songadh Saurashtra)', name_en: 'Songadh', lat: 21.6912, lng: 71.9612, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['કુંદકુંદ કહાન તીર્થ ચોક', 'હાઇવે બ્રિજ', 'દૂધ મંડળી'] },
          { id: 'bv-sh-2', name_gu: 'વલ્લભીપુર (Vallabhipur)', name_en: 'Vallabhipur', lat: 21.8812, lng: 71.8812, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['પ્રાચીન વિદ્યાપીઠ રોડ', 'મુખ્ય બજાર', 'દૂધ ડેરી'] },
          { id: 'bv-sh-3', name_gu: 'ઉમરાળા (Umrala)', name_en: 'Umrala', lat: 21.8412, lng: 71.8112, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['કાળુભાર નદી કાંઠો', 'પટેલ વાસ', 'પંચાયત'] }
        ]
      }
    ]
  },
  {
    id: 'botad',
    name_gu: 'બોટાદ',
    name_en: 'Botad',
    region: 'સૌરાષ્ટ્ર',
    centerLat: 22.1704,
    centerLng: 71.6664,
    talukas: [
      {
        name_gu: 'બરવાળા (સાળંગપુર)',
        name_en: 'Barwala (Salangpur)',
        villages: [
          { id: 'bt-sl-1', name_gu: 'સાળંગપુર કષ્ટભંજન હનુમાનજી', name_en: 'Salangpur Hanumanji', lat: 22.1512, lng: 71.7612, slot: '૧૫-૨૦ મિનિટ', minOrder: 100, popular: true, landmarks: ['કષ્ટભંજન દેવ પરિસર', 'કિંગ ઓફ સાળંગપુર પ્રતિમા', 'ભોજનાલય ચોક', 'દૂધ કેન્દ્ર'] },
          { id: 'bt-sl-2', name_gu: 'બરવાળા ગ્રામીણ (Barwala)', name_en: 'Barwala', lat: 22.1512, lng: 71.8912, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['મુખ્ય બજાર', 'દૂધ મંડળી', 'પંચાયત ચોક'] },
          { id: 'bt-sl-3', name_gu: 'રોજીદ (Rojid)', name_en: 'Rojid', lat: 22.2112, lng: 71.8212, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['ગામ તળાવ', 'પટેલ વાસ', 'પ્રાથમિક શાળા'] }
        ]
      },
      {
        name_gu: 'ગઢડા (સ્વામિનારાયણ ધામ)',
        name_en: 'Gadhada',
        villages: [
          { id: 'bt-gd-1', name_gu: 'ગોપીનાથજી ધામ ગ્રામ્ય (Gadhada)', name_en: 'Gadhada Village', lat: 21.9612, lng: 71.5812, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['ઘેલા નદી ઘાટ', 'મોટા મંદિર ચોક', 'દરબાર વાસ'] },
          { id: 'bt-gd-2', name_gu: 'ઢસા (Dhasa)', name_en: 'Dhasa', lat: 21.7912, lng: 71.5412, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['રેલ્વે જંકશન રોડ', 'બજાર ચોક', 'દૂધ ડેરી'] },
          { id: 'bt-gd-3', name_gu: 'નિંગાળા (Ningala)', name_en: 'Ningala', lat: 21.9912, lng: 71.6512, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['પટેલ વાસ', 'ગામ ચોરો', 'શાળા'] }
        ]
      },
      {
        name_gu: 'બોટાદ ગ્રામીણ',
        name_en: 'Botad Rural',
        villages: [
          { id: 'bt-gr-1', name_gu: 'પાળીયાદ (Paliyad)', name_en: 'Paliyad', lat: 22.2512, lng: 71.5412, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['વિસામણ બાપુ આશ્રમ ચોક', 'ગામનો દરવાજો', 'પટેલ વાસ'] },
          { id: 'bt-gr-2', name_gu: 'રાણપુર (Ranpur)', name_en: 'Ranpur', lat: 22.3612, lng: 71.7112, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['ભાદર નદી પુલ', 'મુખ્ય બજાર', 'દૂધ મંડળી'] },
          { id: 'bt-gr-3', name_gu: 'લાઠીદડ (Lathidad)', name_en: 'Lathidad', lat: 22.1412, lng: 71.6112, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['હાઇવે ચોકડી', 'દૂધ કેન્દ્ર', 'પંચાયત'] }
        ]
      }
    ]
  },
  {
    id: 'surendranagar',
    name_gu: 'સુરેન્દ્રનગર',
    name_en: 'Surendranagar',
    region: 'સૌરાષ્ટ્ર',
    centerLat: 22.7278,
    centerLng: 71.6372,
    talukas: [
      {
        name_gu: 'ચોટીલા',
        name_en: 'Chotila',
        villages: [
          { id: 'sn-ct-1', name_gu: 'ચોટીલા ડુંગર તળેટી (Chotila)', name_en: 'Chotila Foothills', lat: 22.4212, lng: 71.1912, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['ચામુંડા માતાજી મંદિર પગથિયાં', 'હાઇવે ઓવરબ્રિજ ચોક', 'દૂધ ડેરી', 'પંચાયત'] },
          { id: 'sn-ct-2', name_gu: 'સાયલા (Sayla)', name_en: 'Sayla', lat: 22.5412, lng: 71.4712, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['લાલજી મહારાજ આશ્રમ', 'હાઇવે સર્કલ', 'બજાર ચોક'] },
          { id: 'sn-ct-3', name_gu: 'મૂળી (Muli)', name_en: 'Muli', lat: 22.6312, lng: 71.4512, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['માંડવરાયજી મંદિર', 'સ્વામિનારાયણ મંદિર', 'દૂધ મંડળી'] }
        ]
      },
      {
        name_gu: 'થાનગઢ (તરણેતર)',
        name_en: 'Thangadh (Tarnetar)',
        villages: [
          { id: 'sn-tr-1', name_gu: 'તરણેતર મેળો ગ્રામ્ય (Tarnetar)', name_en: 'Tarnetar Village', lat: 22.5812, lng: 71.2412, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['ત્રિનેત્રેશ્વર મહાદેવ મંદિર કુંડ', 'મેળા ગ્રાઉન્ડ', 'માલધારી નેસ'] },
          { id: 'sn-tr-2', name_gu: 'થાનગઢ ગ્રામીણ (Thangadh)', name_en: 'Thangadh', lat: 22.5712, lng: 71.2112, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['સિરામિક માર્કેટ રોડ', 'રેલ્વે સ્ટેશન ચોક', 'દૂધ કેન્દ્ર'] }
        ]
      },
      {
        name_gu: 'દસાડા (પાટડી)',
        name_en: 'Dasada (Patdi)',
        villages: [
          { id: 'sn-ds-1', name_gu: 'ઝીંઝુવાડા (Zinzuwada)', name_en: 'Zinzuwada', lat: 23.3512, lng: 71.6912, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['ઐતિહાસિક કિલ્લો ગેટ', 'રણ કાંઠો', 'દૂધ કેન્દ્ર'] },
          { id: 'sn-ds-2', name_gu: 'પાટડી (Patdi)', name_en: 'Patdi', lat: 23.1812, lng: 71.7912, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['દરબાર ગઢ ચોક', 'મુખ્ય બજાર', 'પંચાયત'] },
          { id: 'sn-ds-3', name_gu: 'ખારાઘોડા (Kharaghoda)', name_en: 'Kharaghoda', lat: 23.1712, lng: 71.7312, slot: '૨૦-૩૦ મિનિટ', minOrder: 140, popular: false, landmarks: ['સોલ્ટ વર્ક્સ ગેટ', 'રણ સફારી રોડ', 'દૂધ મંડળી'] }
        ]
      },
      {
        name_gu: 'લીંબડી',
        name_en: 'Limbdi',
        villages: [
          { id: 'sn-lb-1', name_gu: 'જાંબુ (Jambu)', name_en: 'Jambu Limbdi', lat: 22.5412, lng: 71.7812, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['ભોગાવા નદી કાંઠો', 'પટેલ વાસ', 'શાળા ચોક'] },
          { id: 'sn-lb-2', name_gu: 'વઢવાણ ગ્રામીણ (Wadhwan)', name_en: 'Wadhwan', lat: 22.7012, lng: 71.6812, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['રાણકદેવી મંદિર રોડ', 'હવા મહેલ ચોક', 'દૂધ ડેરી'] },
          { id: 'sn-lb-3', name_gu: 'ચૂડા (Chuda)', name_en: 'Chuda', lat: 22.4812, lng: 71.6912, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['રેલ્વે સ્ટેશન રોડ', 'ગામ ચોરો', 'પંચાયત'] }
        ]
      }
    ]
  },

  // =================== કચ્છ અને સ્પેશિયલ (Kutch & Special) ===================
  {
    id: 'kutch',
    name_gu: 'કચ્છ (ભુજ)',
    name_en: 'Kutch (Bhuj)',
    region: 'કચ્છ',
    centerLat: 23.242,
    centerLng: 69.6669,
    talukas: [
      {
        name_gu: 'ભુજ ગ્રામીણ',
        name_en: 'Bhuj Rural',
        villages: [
          { id: 'kt-bj-1', name_gu: 'માધાપર (Madhapar Asia Richest Village)', name_en: 'Madhapar Village', lat: 23.2212, lng: 69.6912, slot: '૧૫-૨૦ મિનિટ', minOrder: 100, popular: true, landmarks: ['બેંક ચોક', 'સ્વામિનારાયણ મંદિર નવું ફળિયું', 'પટેલ ચોક', 'દૂધ ડેરી'] },
          { id: 'kt-bj-2', name_gu: 'ધોરડો સફેદ રણ (Dhordo White Desert)', name_en: 'Dhordo White Rann', lat: 23.8212, lng: 69.5112, slot: '૨૦-૩૦ મિનિટ', minOrder: 150, popular: true, landmarks: ['ટેન્ટ સિટી ગેટ ૧', 'રણ ઉત્સવ પ્લેટફોર્મ', 'ભુંગા સોસાયટી'] },
          { id: 'kt-bj-3', name_gu: 'ભુજોડી (Bhujodi)', name_en: 'Bhujodi', lat: 23.2212, lng: 69.7512, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['વંદે માતરમ મેમોરિયલ', 'હસ્તકલા બજાર', 'હીરાલક્ષ્મી ક્રાફ્ટ પાર્ક'] },
          { id: 'kt-bj-4', name_gu: 'કુકમા (Kukma)', name_en: 'Kukma', lat: 23.2112, lng: 69.8012, slot: '૨૦-૨૫ મિનિટ', minOrder: 120, popular: false, landmarks: ['મુખ્ય બજાર', 'પટેલ વાસ', 'દૂધ મંડળી'] }
        ]
      },
      {
        name_gu: 'અંજાર',
        name_en: 'Anjar',
        villages: [
          { id: 'kt-aj-1', name_gu: 'રતનાલ (Ratnal)', name_en: 'Ratnal', lat: 23.1812, lng: 69.8912, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['આહીર વાસ', 'ગામનો ચોરો', 'દૂધ સહકારી મંડળી', 'શાળા'] },
          { id: 'kt-aj-2', name_gu: 'આદિપુર ગ્રામ્ય (Adipur Rural)', name_en: 'Adipur Rural', lat: 23.0712, lng: 70.0712, slot: '૧૫-૨૦ મિનિટ', minOrder: 120, popular: true, landmarks: ['ટોલનાકા રોડ', 'ગાંધી સમાધિ પાસે', 'પંચાયત'] },
          { id: 'kt-aj-3', name_gu: 'દુધઈ (Dudhai)', name_en: 'Dudhai', lat: 23.3212, lng: 70.1312, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['દૂધ ડેરી', 'પટેલ વાસ', 'રામજી મંદિર'] }
        ]
      },
      {
        name_gu: 'માંડવી',
        name_en: 'Mandvi',
        villages: [
          { id: 'kt-md-1', name_gu: 'વિજય વિલાસ પેલેસ ગ્રામ્ય', name_en: 'Vijay Vilas Village', lat: 22.8212, lng: 69.3112, slot: '૧૫-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['પેલેસ રોડ', 'દરિયા કિનારો', 'પંચાયત ચોક'] },
          { id: 'kt-md-2', name_gu: 'મુંદ્રા ગ્રામ્ય (Mundra Rural)', name_en: 'Mundra Rural', lat: 22.8412, lng: 69.7212, slot: '૧૫-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['પોર્ટ રોડ', 'બારાજા ચોક', 'દૂધ મંડળી'] },
          { id: 'kt-md-3', name_gu: 'ભુજપુર (Bhujpur)', name_en: 'Bhujpur', lat: 22.8812, lng: 69.6212, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['જૈન દેરાસર ચોક', 'ગામ તળાવ', 'પંચાયત'] }
        ]
      },
      {
        name_gu: 'લખપત (માતાના મઢ)',
        name_en: 'Lakhpat (Matanamadh)',
        villages: [
          { id: 'kt-lk-1', name_gu: 'માતાના મઢ આશાપુરા ધામ', name_en: 'Mata No Madh', lat: 23.5412, lng: 68.9512, slot: '૨૦-૩૦ મિનિટ', minOrder: 140, popular: true, landmarks: ['આશાપુરા મંદિર પરિસર', 'ધર્મશાળા ચોક', 'બસ સ્ટેન્ડ રોડ'] },
          { id: 'kt-lk-2', name_gu: 'નખત્રાણા (Nakhatrana)', name_en: 'Nakhatrana', lat: 23.3512, lng: 69.2712, slot: '૧૫-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['વથાણ ચોક', 'મુખ્ય બજાર', 'દૂધ ડેરી'] },
          { id: 'kt-lk-3', name_gu: 'નારાયણ સરોવર (Narayan Sarovar)', name_en: 'Narayan Sarovar', lat: 23.6712, lng: 68.5412, slot: '૨૫-૩૫ મિનિટ', minOrder: 160, popular: true, landmarks: ['કોટેશ્વર મહાદેવ રોડ', 'સરોવર ઘાટ', 'ધર્મશાળા'] }
        ]
      },
      {
        name_gu: 'ભચાઉ (ધોળાવીરા)',
        name_en: 'Bhachau (Dholavira)',
        villages: [
          { id: 'kt-bh-1', name_gu: 'ધોળાવીરા (Dholavira Heritage)', name_en: 'Dholavira', lat: 23.8861, lng: 70.2125, slot: '૨૫-૩૫ મિનિટ', minOrder: 160, popular: true, landmarks: ['હડપ્પન સાઇટ ગેટ', 'ખડીર બેટ રોડ', 'પંચાયત'] },
          { id: 'kt-bh-2', name_gu: 'ભચાઉ ગ્રામીણ (Bhachau Rural)', name_en: 'Bhachau Rural', lat: 23.2912, lng: 70.3412, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['હાઇવે ચોકડી', 'મુખ્ય બજાર', 'દૂધ મંડળી'] }
        ]
      }
    ]
  },
  {
    id: 'dholera_sir',
    name_gu: 'અમદાવાદ સ્પેશિયલ (ધોલેરા SIR / સાણંદ)',
    name_en: 'Dholera SIR & Sanand Hub',
    region: 'મધ્ય ગુજરાત',
    centerLat: 22.245,
    centerLng: 72.193,
    talukas: [
      {
        name_gu: 'ધોલેરા સ્માર્ટ સિટી',
        name_en: 'Dholera Smart City',
        villages: [
          { id: 'ds-dh-1', name_gu: 'ધોલેરા ગામ (Dholera Village)', name_en: 'Dholera Village', lat: 22.2412, lng: 72.1912, slot: '૧૫-૨૫ મિનિટ', minOrder: 120, popular: true, landmarks: ['સ્માર્ટ સિટી એડમિન ભવન રોડ', 'ગામનો જૂનો ચોરો', 'હનુમાનજી મંદિર'] },
          { id: 'ds-dh-2', name_gu: 'ભાવિ એક્સપ્રેસવે વિલેજ (Bhavi Expressway)', name_en: 'Bhavi Village', lat: 22.2912, lng: 72.2412, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: false, landmarks: ['એક્સપ્રેસવે જંકશન', 'દૂધ ડેરી', 'પંચાયત'] },
          { id: 'ds-dh-3', name_gu: 'પીપળી (Pipli)', name_en: 'Pipli', lat: 22.3412, lng: 72.2112, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['એક્સપ્રેસવે ક્રોસિંગ', 'પટેલ વાસ', 'દૂધ મંડળી'] },
          { id: 'ds-dh-4', name_gu: 'ફેદરા (Fedra)', name_en: 'Fedra', lat: 22.4112, lng: 72.2312, slot: '૨૦-૨૫ મિનિટ', minOrder: 130, popular: true, landmarks: ['હાઇવે ચોકડી', 'મુખ્ય બજાર', 'પ્રાથમિક શાળા'] }
        ]
      }
    ]
  }
];

// Flattened all villages across all 34 Gujarat districts for ultra-fast search & GPS match
export const allVillagesFlat = gujaratDistricts.flatMap((district) =>
  district.talukas.flatMap((taluka) =>
    taluka.villages.map((village) => ({
      ...village,
      districtId: district.id,
      district_gu: district.name_gu,
      district_en: district.name_en,
      taluka_gu: taluka.name_gu,
      taluka_en: taluka.name_en,
      region: district.region,
      // Full searchable text string
      searchText: `${village.name_gu} ${village.name_en} ${taluka.name_gu} ${taluka.name_en} ${district.name_gu} ${district.name_en} ${village.landmarks ? village.landmarks.join(' ') : ''}`.toLowerCase(),
      active: true
    }))
  )
);

/**
 * Universal Search across Gujarat:
 * Can search by Village name, Taluka, District, or specific village landmark/faliyu
 */
export function searchGujaratLocations(query = '') {
  if (!query || !query.trim()) return allVillagesFlat.slice(0, 20); // Default to top 20
  const q = query.toLowerCase().trim();
  return allVillagesFlat.filter((v) => v.searchText.includes(q));
}

// Distance calculation using Haversine formula
function getDistanceFromLatLonInKm(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radius of the earth in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Find the nearest village anywhere in Gujarat based on device GPS coordinates
 */
export function getNearestGujaratVillage(lat, lng) {
  if (!lat || !lng) return allVillagesFlat[0]; // Default Vihar
  let nearest = allVillagesFlat[0];
  let minDistance = Infinity;

  allVillagesFlat.forEach((v) => {
    const dist = getDistanceFromLatLonInKm(lat, lng, v.lat, v.lng);
    if (dist < minDistance) {
      minDistance = dist;
      nearest = { ...v, distanceKm: Math.round(dist) };
    }
  });

  return nearest;
}
