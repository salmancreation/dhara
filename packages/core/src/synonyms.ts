/**
 * মানুষ যেভাবে বলে (Banglish/কথ্য) → আইনের পাতায় যে শব্দ থাকে।
 * এটি শুধু সার্চের সহায়ক; কোনো আইনি দাবি নয়।
 */
export const SYNONYMS: [RegExp, string[]][] = [
  [/police|পুলিশ/, ["police", "পুলিশ"]],
  [/dhore|dhora|arrest|gref?tar|গ্রেপ্তার|গ্রেফতার|ধরে ?নিয়ে|ধরেছে|আটক/, ["arrest", "গ্রেপ্তার", "গ্রেফতার", "detained", "custody"]],
  [/porowana|porwana|পরোয়ানা|warrant/, ["warrant", "পরোয়ানা"]],
  [/jamin|bail|জামিন/, ["bail", "জামিন"]],
  [/\bgd\b|jidi|জিডি|সাধারণ ডায়েরি|ejahar|এজাহার|\bfir\b|মামলা নিচ্ছে না/, ["information in cognizable", "information in non-cognizable", "diary"]],
  [/beton|salary|wage|বেতন|মজুরি/, ["মজুরী", "মজুরি", "wages"]],
  [/chakri|chatai|চাকরি|ছাঁটাই|বরখাস্ত/, ["ছাঁটাই", "বরখাস্ত", "অবসান", "শ্রমিক"]],
  [/maternity|মাতৃত্ব|প্রসূতি/, ["প্রসূতি"]],
  [/talak|divorce|তালাক/, ["talaq", "তালাক", "dissolution of marriage"]],
  [/denmohor|mohorana|দেনমোহর|মোহরানা/, ["dower", "দেনমোহর"]],
  [/khorposh|voronposhon|bhoron|ভরণ ?পোষণ|খোরপোশ/, ["maintenance", "ভরণপোষণ", "ভরণ-পোষণ"]],
  [/joutuk|jotuk|dowry|যৌতুক/, ["যৌতুক", "dowry"]],
  [/nirjaton|মারধর|মারে|নির্যাতন|mardhor|torture/, ["নির্যাতন", "সহিংসতা", "hurt"]],
  [/balya|বাল্য ?বিবাহ|বাল্যবিয়ে/, ["বাল্য", "child marriage"]],
  [/jomi|jami|land|জমি|দখল|dokhol/, ["immoveable property", "possession", "land", "দখল"]],
  [/dolil|দলিল|registry|রেজিস্ট্রি/, ["registration", "instrument", "deed"]],
  [/bhara|vara|ভাড়া|rent/, ["lease", "rent"]],
  [/cheque|check|চেক|bounce|ডিজঅনার/, ["cheque", "dishonour"]],
  [/dhar|taka|ধার|টাকা|ঋণ|পাওনা/, ["loan", "debt", "money"]],
  [/protarona|cheat|প্রতারণা|ঠকি/, ["cheating", "fraud", "প্রতারণা"]],
  [/churi|চুরি|theft/, ["theft", "চুরি"]],
  [/hack|হ্যাক|ছবি ছড়া|cyber|সাইবার|অনলাইন|facebook|ফেসবুক/, ["সাইবার", "হ্যাকিং", "কম্পিউটার"]],
  [/vejal|bhejal|ভেজাল|দোকান|ওজনে কম/, ["ভেজাল", "ভোক্তা", "পণ্য"]],
  [/somoysima|সময়সীমা|মেয়াদ|tamadi|তামাদি/, ["limitation", "তামাদি"]],
  [/appeal|আপিল/, ["appeal", "আপিল"]],
  [/legal aid|আইনি সহায়তা|উকিল|lawyer|ukil/, ["আইনগত সহায়তা", "pleader"]],
];

/** কিছু চেনা প্রশ্নে কোন ধারা আগে দেখানো ভালো (আইনজীবী যাচাই বাকি) */
export const BOOSTS: [RegExp, string[]][] = [
  [/(police|পুলিশ).*(dhor|ধর|arrest|গ্রেপ্তার|গ্রেফতার|আটক)|porowana|পরোয়ানা ছাড়া/, ["crpc/54", "crpc/61", "constitution/33", "crpc/46a"]],
  [/\bgd\b|জিডি|এজাহার/, ["crpc/154", "crpc/155"]],
  [/jamin|জামিন|\bbail\b/, ["crpc/496", "crpc/497", "crpc/498"]],
  [/বেতন|মজুরি|beton/, ["labour/123", "labour/132", "labour/33"]],
  [/cheque|চেক/, ["negotiable-instruments/138"]],
];
