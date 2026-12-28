import { useEffect, useState } from "react";

export type SupportedLanguage =
  | "English"
  | "Hindi"
  | "Marathi"
  | "Bengali"
  | "Gujarati"
  | "Punjabi"
  | "Urdu"
  | "Tamil"
  | "Telugu"
  | "Malayalam"
  | "Kannada";

export const languageOptions: {
  id: SupportedLanguage;
  nativeLabel: string;
  htmlLang: string;
  voiceLocale: string;
  rtl?: boolean;
}[] = [
  { id: "English", nativeLabel: "English", htmlLang: "en", voiceLocale: "en-IN" },
  { id: "Hindi", nativeLabel: "हिंदी", htmlLang: "hi", voiceLocale: "hi-IN" },
  { id: "Marathi", nativeLabel: "मराठी", htmlLang: "mr", voiceLocale: "mr-IN" },
  { id: "Bengali", nativeLabel: "বাংলা", htmlLang: "bn", voiceLocale: "bn-IN" },
  { id: "Gujarati", nativeLabel: "ગુજરાતી", htmlLang: "gu", voiceLocale: "gu-IN" },
  { id: "Punjabi", nativeLabel: "ਪੰਜਾਬੀ", htmlLang: "pa", voiceLocale: "pa-IN" },
  { id: "Urdu", nativeLabel: "اردو", htmlLang: "ur", voiceLocale: "ur-IN", rtl: true },
  { id: "Tamil", nativeLabel: "தமிழ்", htmlLang: "ta", voiceLocale: "ta-IN" },
  { id: "Telugu", nativeLabel: "తెలుగు", htmlLang: "te", voiceLocale: "te-IN" },
  { id: "Malayalam", nativeLabel: "മലയാളം", htmlLang: "ml", voiceLocale: "ml-IN" },
  { id: "Kannada", nativeLabel: "ಕನ್ನಡ", htmlLang: "kn", voiceLocale: "kn-IN" },
];

export type TranslationBundle = {
  poweredBy: string;
  tagline: string;
  welcomeSub: string;
  getStarted: string;
  continueAs: string;
  continueBtn: string;
  backBtn: string;
  skipBtn: string;
  addBtn: string;
  copyBtn: string;
  copiedBtn: string;
  savingBtn: string;
  preferredLanguage: string;
  preferredLanguageSub: string;
  ageRangeTitle: string;
  ageRangeSub: string;
  youngsters: string;
  adults: string;
  elderly: string;
  under18Notice: string;
  whoSettingUpAs: string;
  whoSettingUpAsSub: string;
  roleCaregiver: string;
  roleElder: string;
  roleCustomer: string;
  addElderProfile: string;
  addElderProfileSub: string;
  birthdateOfElder: string;
  birthdateSub: string;
  inputPairingPin: string;
  inputPairingPinSub: string;
  scanQrCode: string;
  scanQrCodeSub: string;
  dietaryTitleCaregiver: string;
  dietaryTitleSelf: string;
  dietarySub: string;
  enableModePrefix: string;
  enabledLabel: string;
  offForNowLabel: string;
  setPinTitle: string;
  setPinSub: string;
  walletTitle: string;
  walletSub: string;
  skipWalletBtn: string;
  connectCaretakerTitle: string;
  connectCaretakerSub: string;
  caregiverCodeOption: string;
  selfSetupOption: string;
  caregiverManagesOption: string;
  chooseOwnOption: string;
  sendQrTitle: string;
  sendQrSub: string;
  selectAddressNotes: string;
  selectAddressNotesSub: string;
  helloCustomer: string;
  helloCustomerSub: string;
  birthdateVerification: string;
  autoPlanTitle: string;
  autoPlanSub: string;
  planOn: string;
  noPlan: string;
  recurringBasketTitle: string;
  recurringBasketSub: string;
  weekly: string;
  biweekly: string;
  monthly: string;
  allSetTitle: string;
  allSetSub: string;
  allSetElderSub: string;
  allSetCaregiverSub: string;
  deliveringTo: string;
  chooseAddress: string;
  connectSwiggy: string;
  connected: string;
  disconnect: string;
  navHome: string;
  navSunao: string;
  navHereToHelp: string;
  navHistory: string;
  navNewChat: string;
  homeHeadline: string;
  homeSubtitleDefault: string;
  homeSubtitleElder: string;
  homeSubtitleCaregiver: string;
  searchPlaceholder: string;
  askSunao: string;
  tryLabel: string;
  chooseService: string;
  chooseServiceSub: string;
  tileFoodTitle: string;
  tileFoodDesc: string;
  tileGroceryTitle: string;
  tileGroceryDesc: string;
  tileDineoutTitle: string;
  tileDineoutDesc: string;
  tileScenesTitle: string;
  tileScenesDesc: string;
  helpfulTools: string;
  orderAtPaceTitle: string;
  orderAtPaceDesc: string;
  madeForPaceTitle: string;
  madeForPaceDesc: string;
  makeComfortable: string;
  largerText: string;
  moreContrast: string;
  speakRequest: string;
  testDietaryCheck: string;
  checkBtn: string;
  switchPhase: string;
  footerLeft: string;
  footerRight: string;
};

const en: TranslationBundle = {
  poweredBy: "Powered by",
  tagline: "An App For The Simple Folkman",
  welcomeSub: "Warm, accessible ordering for groceries, meals, and daily essentials—at your own pace.",
  getStarted: "Log in / Get Started",
  continueAs: "Continue as",
  continueBtn: "Continue",
  backBtn: "Back",
  skipBtn: "Skip for Now",
  addBtn: "Add",
  copyBtn: "Copy",
  copiedBtn: "Copied",
  savingBtn: "Saving…",
  preferredLanguage: "Preferred language",
  preferredLanguageSub: "Choose your language and the whole app updates immediately",
  ageRangeTitle: "Specify Your Age Range",
  ageRangeSub: "Helps tailor text sizing and guided ordering defaults",
  youngsters: "Youngsters",
  adults: "Adults",
  elderly: "Elderly",
  under18Notice: "Under 18 users should set up ordering with a parent or caregiver.",
  whoSettingUpAs: "Who are you setting up as?",
  whoSettingUpAsSub: "Pick a role to tailor dietary alerts, wallet limits, and layout comfort",
  roleCaregiver: "As a Caregiver/Parent",
  roleElder: "Elderly",
  roleCustomer: "Customer",
  addElderProfile: "Add Elder Profile",
  addElderProfileSub: "Enter details for the person you care for (fictional for demo)",
  birthdateOfElder: "Birthdate Of Elder",
  birthdateSub: "Personalizes reminders and accessibility settings",
  inputPairingPin: "Input Pairing Pin",
  inputPairingPinSub: "Optional code from the elder’s device to connect right away",
  scanQrCode: "Scan his/her QR Code",
  scanQrCodeSub: "Or skip now and share the generated Family Link Code at the end",
  dietaryTitleCaregiver: "Do they have any Dietary Restrictions?",
  dietaryTitleSelf: "Do you have any Dietary Restrictions?",
  dietarySub: "Select or describe restrictions for AI pre-cart warnings",
  enableModePrefix: "Enable",
  enabledLabel: "Enabled",
  offForNowLabel: "Off for now",
  setPinTitle: "Set a Pin",
  setPinSub: "4 to 6 digit PIN to approve restricted items or wallet overrides",
  walletTitle: "Wallet Amount",
  walletSub: "Monthly spending limit (local demo cap in ₹)",
  skipWalletBtn: "Skip wallet limit",
  connectCaretakerTitle: "Connect to a Caretaker?",
  connectCaretakerSub: "Link with a caregiver code or set up easy large-text ordering yourself",
  caregiverCodeOption: "Caregiver Code",
  selfSetupOption: "Set up myself",
  caregiverManagesOption: "Caregiver manages wallet & approvals",
  chooseOwnOption: "I choose my own items",
  sendQrTitle: "Send your QR Code",
  sendQrSub: "Share this QR code with your caretaker to connect devices",
  selectAddressNotes: "Select Address & Notes",
  selectAddressNotesSub: "Save your usual delivery area and any extra food notes",
  helloCustomer: "Hello Customer",
  helloCustomerSub: "Enter your name and delivery area (fictional for demo)",
  birthdateVerification: "Birthdate Verification",
  autoPlanTitle: "Auto-Delivery Reminder Plan",
  autoPlanSub: "Prompts you to confirm recurring essentials—never orders silently",
  planOn: "Plan on",
  noPlan: "No plan",
  recurringBasketTitle: "Recurring Essentials Basket",
  recurringBasketSub: "Add the groceries you want queued on your schedule",
  weekly: "Weekly",
  biweekly: "Every 2 weeks",
  monthly: "Monthly",
  allSetTitle: "You are all SET!",
  allSetSub: "Press Continue to shop with Dehleez",
  allSetElderSub: "Press Continue to open your large-text ordering view",
  allSetCaregiverSub: "Share this Family Link Code with the Elderly phase so rules carry over",
  deliveringTo: "DELIVERING TO",
  chooseAddress: "Choose an address",
  connectSwiggy: "Connect Swiggy",
  connected: "Connected",
  disconnect: "Disconnect",
  navHome: "Home",
  navSunao: "Sunao",
  navHereToHelp: "Here to help",
  navHistory: "Chat history",
  navNewChat: "New chat",
  homeHeadline: "How can we make today easier?",
  homeSubtitleDefault: "A meal, a few essentials, or a little help choosing. Start wherever you like.",
  homeSubtitleElder: "Big text and simple choices for daily groceries and essentials. Start with Instamart or ask Sunao.",
  homeSubtitleCaregiver: "Manage ordering, dietary alerts, and spending limits in one place.",
  searchPlaceholder: "What do you need today?",
  askSunao: "Ask Sunao",
  tryLabel: "Try:",
  chooseService: "Choose a service",
  chooseServiceSub: "Food, groceries, dining, and events.",
  tileFoodTitle: "A meal, delivered",
  tileFoodDesc: "Find something you’ll enjoy, then review it together.",
  tileGroceryTitle: "Things for home",
  tileGroceryDesc: "Fresh food and everyday essentials from Instamart.",
  tileDineoutTitle: "A table out",
  tileDineoutDesc: "Choose a place and a time that works for you.",
  tileScenesTitle: "Something to do",
  tileScenesDesc: "Explore events and shows around you.",
  helpfulTools: "Helpful tools",
  orderAtPaceTitle: "Order at your pace.",
  orderAtPaceDesc: "Browse clear options, compare details, and review each choice before you confirm.",
  madeForPaceTitle: "Made for your pace",
  madeForPaceDesc: "Speak, type, or take a moment to decide. You’re always in control.",
  makeComfortable: "Make it comfortable",
  largerText: "Larger text",
  moreContrast: "More contrast",
  speakRequest: "Speak a request",
  testDietaryCheck: "Test AI dietary check",
  checkBtn: "Check",
  switchPhase: "Switch phase",
  footerLeft: "Food, made easier.",
  footerRight: "Thoughtfully built for everyone.",
};

function withFallback(overrides: Partial<TranslationBundle>): TranslationBundle {
  return { ...en, ...overrides };
}

export const translations: Record<SupportedLanguage, TranslationBundle> = {
  English: en,
  Hindi: withFallback({
    poweredBy: "संचालित",
    tagline: "सरल लोगों के लिए एक सरल ऐप",
    welcomeSub: "किराना, भोजन और रोज़मर्रा की ज़रूरतों का आसान व सुरक्षित ऑर्डर—आपकी सुविधानुसार।",
    getStarted: "लॉग इन / शुरू करें",
    continueAs: "जारी रखें:",
    continueBtn: "जारी रखें",
    backBtn: "पीछे जाएं",
    skipBtn: "अभी छोड़ें",
    addBtn: "जोड़ें",
    copyBtn: "कॉपी करें",
    copiedBtn: "कॉपी हो गया",
    savingBtn: "सहेजा जा रहा है…",
    preferredLanguage: "पसंदीदा भाषा",
    preferredLanguageSub: "भाषा चुनते ही पूरा ऐप तुरंत बदल जाएगा",
    ageRangeTitle: "अपनी आयु सीमा चुनें",
    ageRangeSub: "टेक्स्ट का आकार और आसान विकल्प चुनने में मदद करता है",
    youngsters: "युवा",
    adults: "वयस्क",
    elderly: "वरिष्ठ नागरिक",
    under18Notice: "18 से कम उम्र के उपयोगकर्ता माता-पिता या देखभालकर्ता के साथ सेटअप करें।",
    whoSettingUpAs: "आप किसके लिए सेटअप कर रहे हैं?",
    whoSettingUpAsSub: "आहार अलर्ट, वॉलेट सीमा और आरामदायक लेआउट के लिए भूमिका चुनें",
    roleCaregiver: "देखभालकर्ता / अभिभावक",
    roleElder: "वरिष्ठ नागरिक",
    roleCustomer: "सामान्य ग्राहक",
    addElderProfile: "वरिष्ठ प्रोफ़ाइल जोड़ें",
    addElderProfileSub: "जिनकी आप देखभाल करते हैं उनका विवरण दर्ज करें",
    birthdateOfElder: "वरिष्ठ की जन्मतिथि",
    birthdateSub: "रिमाइंडर और सुगम सेटिंग्स के लिए",
    inputPairingPin: "पेयरिंग पिन दर्ज करें",
    inputPairingPinSub: "वरिष्ठ के फ़ोन का कोड दर्ज करें (वैकल्पिक)",
    scanQrCode: "QR कोड स्कैन करें",
    scanQrCodeSub: "या अभी छोड़ें और अंत में फ़ैमिली लिंक कोड साझा करें",
    dietaryTitleCaregiver: "क्या उन्हें कोई आहार प्रतिबंध है?",
    dietaryTitleSelf: "क्या आपको कोई आहार प्रतिबंध है?",
    dietarySub: "कार्ट में जोड़ने से पहले AI चेतावनी के लिए चुनें",
    enableModePrefix: "चालू करें:",
    enabledLabel: "चालू",
    offForNowLabel: "अभी बंद",
    setPinTitle: "पिन सेट करें",
    setPinSub: "वॉलेट या प्रतिबंधित आइटम की अनुमति के लिए 4–6 अंकों का पिन",
    walletTitle: "वॉलेट सीमा",
    walletSub: "मासिक खर्च सीमा (₹ में डेमो सीमा)",
    skipWalletBtn: "वॉलेट सीमा छोड़ें",
    connectCaretakerTitle: "देखभालकर्ता से जुड़ें?",
    connectCaretakerSub: "केयरगिवर कोड से जुड़ें या बड़े टेक्स्ट में स्वयं सेटअप करें",
    caregiverCodeOption: "केयरगिवर कोड",
    selfSetupOption: "स्वयं सेटअप करें",
    caregiverManagesOption: "देखभालकर्ता वॉलेट और अनुमति संभालेंगे",
    chooseOwnOption: "मैं स्वयं आइटम चुनूंगा",
    sendQrTitle: "अपना QR कोड भेजें",
    sendQrSub: "जुड़ने के लिए यह QR कोड देखभालकर्ता को भेजें",
    selectAddressNotes: "पता और नोट्स चुनें",
    selectAddressNotesSub: "अपना डिलीवरी क्षेत्र और खान-पान के नोट्स सहेजें",
    helloCustomer: "नमस्ते ग्राहक",
    helloCustomerSub: "अपना नाम और डिलीवरी क्षेत्र दर्ज करें",
    birthdateVerification: "जन्मतिथि सत्यापन",
    autoPlanTitle: "ऑटो-डिलीवरी रिमाइंडर प्लान",
    autoPlanSub: "नियमित किराने के लिए आपको याद दिलाता है—बिना पूछे ऑर्डर नहीं करता",
    planOn: "प्लान चालू",
    noPlan: "कोई प्लान नहीं",
    recurringBasketTitle: "नियमित ज़रूरी सामान",
    recurringBasketSub: "अपनी सूची में रोज़मर्रा के सामान जोड़ें",
    weekly: "साप्ताहिक",
    biweekly: "हर 2 सप्ताह",
    monthly: "मासिक",
    allSetTitle: "सब तैयार है!",
    allSetSub: "Dehleez के साथ खरीदारी करने के लिए जारी रखें दबाएं",
    allSetElderSub: "बड़े टेक्स्ट वाला आसान व्यू खोलने के लिए जारी रखें दबाएं",
    allSetCaregiverSub: "इस फ़ैमिली लिंक कोड को वरिष्ठ चरण के साथ साझा करें",
    deliveringTo: "डिलीवरी पता",
    chooseAddress: "पता चुनें",
    connectSwiggy: "Swiggy जोड़ें",
    connected: "जुड़ा हुआ",
    disconnect: "हटाएं",
    navHome: "होम",
    navSunao: "सुनाओ",
    navHereToHelp: "मदद के लिए तैयार",
    navHistory: "चैट इतिहास",
    navNewChat: "नई चैट",
    homeHeadline: "आज आपका दिन कैसे आसान बनाएं?",
    homeSubtitleDefault: "भोजन, रोज़मर्रा का सामान या चुनने में मदद—जहाँ से चाहें शुरू करें।",
    homeSubtitleElder: "बड़े अक्षर और आसान विकल्प। Instamart से शुरू करें या सुनाओ से पूछें।",
    homeSubtitleCaregiver: "ऑर्डर, आहार चेतावनियाँ और वॉलेट सीमा एक ही जगह संभालें।",
    searchPlaceholder: "आज आपको क्या चाहिए?",
    askSunao: "सुनाओ से पूछें",
    tryLabel: "आज़माएं:",
    chooseService: "सेवा चुनें",
    chooseServiceSub: "भोजन, किराना, डाइनिंग और इवेंट्स।",
    tileFoodTitle: "घर पर भोजन मंगाएं",
    tileFoodDesc: "अपनी पसंद का खाना चुनें और साथ मिलकर जांचें।",
    tileGroceryTitle: "घर का सामान",
    tileGroceryDesc: "Instamart से ताज़ा किराना और रोज़ की चीज़ें।",
    tileDineoutTitle: "बाहर भोजन",
    tileDineoutDesc: "अपने समय और पसंद की जगह चुनें।",
    tileScenesTitle: "कुछ खास कार्यक्रम",
    tileScenesDesc: "अपने आसपास के शो और इवेंट्स देखें।",
    helpfulTools: "सहायक उपकरण",
    orderAtPaceTitle: "अपनी गति से ऑर्डर करें।",
    orderAtPaceDesc: "स्पष्ट विकल्प देखें और पुष्टि करने से पहले आराम से जांचें।",
    madeForPaceTitle: "आपकी सुविधा के लिए",
    madeForPaceDesc: "बोलें, लिखें या सोचकर चुनें—नियंत्रण हमेशा आपके हाथ में है।",
    makeComfortable: "इसे आरामदायक बनाएं",
    largerText: "बड़ा टेक्स्ट",
    moreContrast: "अधिक कंट्रास्ट",
    speakRequest: "बोलकर बताएं",
    testDietaryCheck: "AI आहार जांच आज़माएं",
    checkBtn: "जांचें",
    switchPhase: "चरण बदलें",
    footerLeft: "भोजन, अब और आसान।",
    footerRight: "सभी के लिए सोच-समझकर बनाया गया।",
  }),
  Marathi: withFallback({
    poweredBy: "द्वारा संचालित",
    tagline: "साध्या माणसांसाठी सोपे अ‍ॅप",
    welcomeSub: "किराणा, जेवण आणि दैनंदिन गरजांची सुरक्षित व सोपी ऑर्डर—तुमच्या गतीने.",
    getStarted: "लॉग इन / सुरू करा",
    continueAs: "पुढे सुरू ठेवा:",
    continueBtn: "पुढे जा",
    backBtn: "मागे जा",
    skipBtn: "सध्या वगळा",
    addBtn: "जोडा",
    copyBtn: "कॉपी करा",
    copiedBtn: "कॉपी झाले",
    savingBtn: "जतन करत आहे…",
    preferredLanguage: "आवडती भाषा",
    preferredLanguageSub: "भाषा निवडताच संपूर्ण अ‍ॅप लगेच बदलेल",
    ageRangeTitle: "तुमचा वयोगट निवडा",
    ageRangeSub: "अक्षरांचा आकार आणि सोप्या सेटिंग्जसाठी",
    youngsters: "तरुण",
    adults: "प्रौढ",
    elderly: "ज्येष्ठ नागरिक",
    whoSettingUpAs: "तुम्ही कोणासाठी सेटअप करत आहात?",
    whoSettingUpAsSub: "आहार सूचना, वॉलेट मर्यादा आणि सोप्या मांडणीसाठी भूमिका निवडा",
    roleCaregiver: "काळजीवाहू / पालक",
    roleElder: "ज्येष्ठ नागरिक",
    roleCustomer: "ग्राहक",
    addElderProfile: "ज्येष्ठ प्रोफाइल जोडा",
    birthdateOfElder: "ज्येष्ठांची जन्मतारीख",
    inputPairingPin: "पेअरिंग पिन टाका",
    scanQrCode: "QR कोड स्कॅन करा",
    dietaryTitleCaregiver: "त्यांना काही आहार बंधने आहेत का?",
    dietaryTitleSelf: "तुम्हाला काही आहार बंधने आहेत का?",
    setPinTitle: "पिन सेट करा",
    walletTitle: "वॉलेट मर्यादा",
    connectCaretakerTitle: "काळजीवाहूशी जोडायचे का?",
    sendQrTitle: "तुमचा QR कोड पाठवा",
    helloCustomer: "नमस्कार ग्राहक",
    birthdateVerification: "जन्मतारीख पडताळणी",
    allSetTitle: "सर्व तयार आहे!",
    allSetSub: "खरेदी सुरू करण्यासाठी पुढे जा दाबा",
    deliveringTo: "डिलिव्हरी पत्ता",
    chooseAddress: "पत्ता निवडा",
    connectSwiggy: "Swiggy जोडा",
    connected: "जोडलेले",
    disconnect: "काढा",
    navHome: "मुख्यपृष्ठ",
    navSunao: "सुनाओ",
    navHistory: "चॅट इतिहास",
    navNewChat: "नवीन चॅट",
    homeHeadline: "आज तुमचा दिवस कसा सोपा करू?",
    homeSubtitleDefault: "जेवण, किराणा किंवा निवडीसाठी मदत—कुठूनही सुरुवात करा.",
    homeSubtitleElder: "मोठे अक्षर आणि सोपे पर्याय. Instamart निवडा किंवा सुनाओला विचारा.",
    homeSubtitleCaregiver: "ऑर्डर, आहार इशारे आणि वॉलेट मर्यादा एकाच ठिकाणी सांभाळा.",
    searchPlaceholder: "आज तुम्हाला काय हवे आहे?",
    askSunao: "सुनाओला विचारा",
    tryLabel: "प्रयत्न करा:",
    chooseService: "सेवा निवडा",
    chooseServiceSub: "जेवण, किराणा, डायनिंग आणि कार्यक्रम.",
    tileFoodTitle: "घरपोच जेवण",
    tileFoodDesc: "तुमच्या आवडीचे जेवण शोधा आणि निवांत तपासा.",
    tileGroceryTitle: "घरातील सामान",
    tileGroceryDesc: "Instamart वरून ताजा किराणा आणि दैनंदिन वस्तू.",
    tileDineoutTitle: "बाहेर जेवण",
    tileDineoutDesc: "तुमच्या सोयीची जागा आणि वेळ निवडा.",
    tileScenesTitle: "मनोरंजन व कार्यक्रम",
    tileScenesDesc: "तुमच्या आजूबाजूचे कार्यक्रम पहा.",
    helpfulTools: "उपयुक्त साधने",
    orderAtPaceTitle: "तुमच्या गतीने ऑर्डर करा.",
    madeForPaceTitle: "तुमच्या सोयीसाठी",
    makeComfortable: "वापर सोपा करा",
    largerText: "मोठे अक्षर",
    moreContrast: "जास्त कॉन्ट्रास्ट",
    speakRequest: "बोलून सांगा",
    testDietaryCheck: "AI आहार तपासणी",
    checkBtn: "तपासा",
    switchPhase: "टप्पा बदला",
    footerLeft: "जेवण, आता अधिक सोपे.",
    footerRight: "सर्वांसाठी विचारपूर्वक बनवलेले.",
  }),
  Bengali: withFallback({
    poweredBy: "চালিত",
    tagline: "সাধারণ মানুষের জন্য সহজ অ্যাপ",
    welcomeSub: "মুদিখানা, খাবার ও নিত্যপ্রয়োজনীয় জিনিস সহজেই অর্ডার করুন—আপনার নিজের গতিতে।",
    getStarted: "লগ ইন / শুরু করুন",
    continueAs: "চালিয়ে যান:",
    continueBtn: "এগিয়ে যান",
    backBtn: "পিছনে",
    skipBtn: "এখন এড়িয়ে যান",
    preferredLanguage: "পছন্দের ভাষা",
    preferredLanguageSub: "ভাষা বেছে নিলেই পুরো অ্যাপ বদলে যাবে",
    ageRangeTitle: "আপনার বয়সসীমা জানান",
    youngsters: "তরুণ",
    adults: "প্রাপ্তবয়স্ক",
    elderly: "বয়স্ক",
    whoSettingUpAs: "কার জন্য সেটআপ করছেন?",
    roleCaregiver: "অভিভাবক / কেয়ারগিভার",
    roleElder: "বয়স্ক ব্যবহারকারী",
    roleCustomer: "সাধারণ গ্রাহক",
    allSetTitle: "সব প্রস্তুত!",
    deliveringTo: "ডেলিভারি ঠিকানা",
    chooseAddress: "ঠিকানা বেছে নিন",
    connectSwiggy: "Swiggy যুক্ত করুন",
    connected: "যুক্ত আছে",
    navHome: "হোম",
    navSunao: "শুনাও",
    navHistory: "চ্যাট ইতিহাস",
    navNewChat: "নতুন চ্যাট",
    homeHeadline: "আজ আপনার দিনটি কীভাবে সহজ করি?",
    searchPlaceholder: "আজ আপনার কী প্রয়োজন?",
    askSunao: "শুনাও-কে জিজ্ঞাসা করুন",
    chooseService: "পরিষেবা বেছে নিন",
    tileFoodTitle: "খাবার ডেলিভারি",
    tileGroceryTitle: "ঘরের বাজার",
    tileDineoutTitle: "বাইরে খাওয়া",
    tileScenesTitle: "অনুষ্ঠান ও শো",
    helpfulTools: "সহায়ক টুলস",
    makeComfortable: "আরামদায়ক করুন",
    largerText: "বড় লেখা",
    moreContrast: "বেশি কনট্রাস্ট",
    switchPhase: "ধাপ বদলান",
  }),
  Gujarati: withFallback({
    poweredBy: "દ્વારા સંચાલિત",
    tagline: "સરળ લોકો માટે સરળ એપ",
    welcomeSub: "કરિયાણું, ભોજન અને રોજિંદી વસ્તુઓનો સરળ અને સુરક્ષિત ઓર્ડર.",
    getStarted: "લોગ ઇન / શરૂ કરો",
    continueAs: "આગળ વધો:",
    continueBtn: "આગળ વધો",
    backBtn: "પાછા જાઓ",
    skipBtn: "અત્યારે છોડો",
    preferredLanguage: "પસંદગીની ભાષા",
    preferredLanguageSub: "ભાષા પસંદ કરતા જ આખી એપ બદલાઈ જશે",
    ageRangeTitle: "તમારી ઉંમર પસંદ કરો",
    youngsters: "યુવાનો",
    adults: "પુખ્ત",
    elderly: "વડીલો",
    whoSettingUpAs: "તમે કોના માટે સેટઅપ કરો છો?",
    roleCaregiver: "કેરગિવર / વાલી",
    roleElder: "વડીલ",
    roleCustomer: "ગ્રાહક",
    allSetTitle: "બધું તૈયાર છે!",
    deliveringTo: "ડિલિવરી સરનામું",
    chooseAddress: "સરનામું પસંદ કરો",
    connectSwiggy: "Swiggy જોડો",
    connected: "જોડાયેલ",
    navHome: "હોમ",
    navSunao: "સુનાઓ",
    navHistory: "ચેટ ઇતિહાસ",
    navNewChat: "નવી ચેટ",
    homeHeadline: "આજે તમારો દિવસ કેવી રીતે સરળ બનાવીએ?",
    searchPlaceholder: "આજે તમને શું જોઈએ છે?",
    askSunao: "સુનાઓને પૂછો",
    chooseService: "સેવા પસંદ કરો",
    tileFoodTitle: "ઘરે ભોજન",
    tileGroceryTitle: "ઘરનો સામાન",
    tileDineoutTitle: "બહાર જમવું",
    tileScenesTitle: "કાર્યક્રમો",
    helpfulTools: "ઉપયોગી સાધનો",
    makeComfortable: "સરળ બનાવો",
    largerText: "મોટા અક્ષર",
    moreContrast: "વધુ કોન્ટ્રાસ્ટ",
    switchPhase: "તબક્કો બદલો",
  }),
  Punjabi: withFallback({
    poweredBy: "ਦੁਆਰਾ ਸੰਚਾਲਿਤ",
    tagline: "ਸਾਦੇ ਲੋਕਾਂ ਲਈ ਸੌਖੀ ਐਪ",
    welcomeSub: "ਕਰਿਆਨਾ, ਭੋਜਨ ਅਤੇ ਰੋਜ਼ਾਨਾ ਦੀਆਂ ਚੀਜ਼ਾਂ ਦਾ ਸੌਖਾ ਅਤੇ ਸੁਰੱਖਿਅਤ ਆਰਡਰ।",
    getStarted: "ਲੌਗ ਇਨ / ਸ਼ੁਰੂ ਕਰੋ",
    continueAs: "ਜਾਰੀ ਰੱਖੋ:",
    continueBtn: "ਅੱਗੇ ਵਧੋ",
    backBtn: "ਪਿੱਛੇ",
    skipBtn: "ਹੁਣੇ ਛੱਡੋ",
    preferredLanguage: "ਪਸੰਦੀਦਾ ਭਾਸ਼ਾ",
    preferredLanguageSub: "ਭਾਸ਼ਾ ਚੁਣਦੇ ਹੀ ਸਾਰੀ ਐਪ ਬਦਲ ਜਾਵੇਗੀ",
    ageRangeTitle: "ਆਪਣੀ ਉਮਰ ਚੁਣੋ",
    youngsters: "ਨੌਜਵਾਨ",
    adults: "ਬਾਲਗ",
    elderly: "ਬਜ਼ੁਰਗ",
    whoSettingUpAs: "ਤੁਸੀਂ ਕਿਸ ਲਈ ਸੈੱਟਅੱਪ ਕਰ ਰਹੇ ਹੋ?",
    roleCaregiver: "ਦੇਖਭਾਲ ਕਰਨ ਵਾਲਾ / ਮਾਪੇ",
    roleElder: "ਬਜ਼ੁਰਗ",
    roleCustomer: "ਗਾਹਕ",
    allSetTitle: "ਸਭ ਤਿਆਰ ਹੈ!",
    deliveringTo: "ਡਿਲੀਵਰੀ ਪਤਾ",
    chooseAddress: "ਪਤਾ ਚੁਣੋ",
    connectSwiggy: "Swiggy ਜੋੜੋ",
    connected: "ਜੁੜਿਆ ਹੋਇਆ",
    navHome: "ਹੋਮ",
    navSunao: "ਸੁਣਾਓ",
    navHistory: "ਚੈਟ ਇਤਿਹਾਸ",
    navNewChat: "ਨਵੀਂ ਚੈਟ",
    homeHeadline: "ਅੱਜ ਤੁਹਾਡਾ ਦਿਨ ਕਿਵੇਂ ਸੌਖਾ ਬਣਾਈਏ?",
    searchPlaceholder: "ਅੱਜ ਤੁਹਾਨੂੰ ਕੀ ਚਾਹੀਦਾ ਹੈ?",
    askSunao: "ਸੁਣਾਓ ਨੂੰ ਪੁੱਛੋ",
    chooseService: "ਸੇਵਾ ਚੁਣੋ",
    helpfulTools: "ਮਦਦਗਾਰ ਟੂਲ",
    largerText: "ਵੱਡਾ ਟੈਕਸਟ",
    moreContrast: "ਵੱਧ ਕੰਟਰਾਸਟ",
    switchPhase: "ਪੜਾਅ ਬਦਲੋ",
  }),
  Urdu: withFallback({
    poweredBy: "تعاون از",
    tagline: "سادہ لوگوں کے لیے ایک آسان ایپ",
    welcomeSub: "راشن، کھانا اور روزمرہ کی ضروریات کا محفوظ اور آسان آرڈر—آپ کی رفتار سے۔",
    getStarted: "لاگ ان / شروع کریں",
    continueAs: "جاری رکھیں:",
    continueBtn: "جاری رکھیں",
    backBtn: "واپس",
    skipBtn: "ابھی چھوڑیں",
    preferredLanguage: "پسندیدہ زبان",
    preferredLanguageSub: "زبان منتخب کرتے ہی پوری ایپ بدل جائے گی",
    ageRangeTitle: "اپنی عمر کی حد منتخب کریں",
    youngsters: "نوجوان",
    adults: "بالغ",
    elderly: "بزرگ",
    whoSettingUpAs: "آپ کس کے لیے سیٹ اپ کر رہے ہیں؟",
    roleCaregiver: "دیکھ بھال کرنے والا / والدین",
    roleElder: "بزرگ",
    roleCustomer: "صارف",
    allSetTitle: "سب تیار ہے!",
    deliveringTo: "ڈیلیوری کا پتہ",
    chooseAddress: "پتہ منتخب کریں",
    connectSwiggy: "Swiggy جوڑیں",
    connected: "منسلک",
    navHome: "ہوم",
    navSunao: "سناؤ",
    navHistory: "چیٹ تاریخ",
    navNewChat: "نئی چیٹ",
    homeHeadline: "آج آپ کا دن کیسے آسان بنائیں؟",
    searchPlaceholder: "آج آپ کو کیا چاہیے؟",
    askSunao: "سناؤ سے پوچھیں",
    chooseService: "سروس منتخب کریں",
    helpfulTools: "مددگار ٹولز",
    largerText: "بڑا متن",
    moreContrast: "زیادہ کنٹراسٹ",
    switchPhase: "مرحلہ بدلیں",
  }),
  Tamil: withFallback({
    poweredBy: "இயக்குவது",
    tagline: "எளிய மக்களுக்கான எளிமையான செயலி",
    welcomeSub: "மளிகை, உணவு மற்றும் அன்றாடத் தேவைகளை எளிதாகவும் பாதுகாப்பாகவும் ஆர்டர் செய்யுங்கள்.",
    getStarted: "உள்நுழை / தொடங்கு",
    continueAs: "தொடரவும்:",
    continueBtn: "தொடரவும்",
    backBtn: "பின்செல்",
    skipBtn: "இப்போது தவிர்க்கவும்",
    preferredLanguage: "விருப்ப மொழி",
    preferredLanguageSub: "மொழியைத் தேர்ந்தெடுத்தவுடன் செயலி உடனே மாறும்",
    ageRangeTitle: "உங்கள் வயது வரம்பைத் தேர்ந்தெடுக்கவும்",
    youngsters: "இளைஞர்கள்",
    adults: "பெரியவர்கள்",
    elderly: "மூத்த குடிமக்கள்",
    whoSettingUpAs: "யாருக்காக அமைக்கிறீர்கள்?",
    roleCaregiver: "பராமரிப்பாளர் / பெற்றோர்",
    roleElder: "மூத்த குடிமக்கள்",
    roleCustomer: "வாடிக்கையாளர்",
    allSetTitle: "எல்லாம் தயார்!",
    deliveringTo: "டெலிவரி முகவரி",
    chooseAddress: "முகவரியைத் தேர்ந்தெடு",
    connectSwiggy: "Swiggy இணை",
    connected: "இணைக்கப்பட்டது",
    navHome: "முகப்பு",
    navSunao: "சுனாவ்",
    navHistory: "உரையாடல் வரலாறு",
    navNewChat: "புதிய உரையாடல்",
    homeHeadline: "இன்று உங்கள் நாளை எப்படி எளிதாக்கலாம்?",
    searchPlaceholder: "இன்று உங்களுக்கு என்ன வேண்டும்?",
    askSunao: "சுனாவிடம் கேள்",
    chooseService: "சேவையைத் தேர்ந்தெடு",
    tileFoodTitle: "உணவு டெலிவரி",
    tileGroceryTitle: "வீட்டுப் பொருட்கள்",
    tileDineoutTitle: "வெளியில் உணவருந்த",
    tileScenesTitle: "நிகழ்ச்சிகள்",
    helpfulTools: "உதவி கருவிகள்",
    largerText: "பெரிய எழுத்து",
    moreContrast: "அதிக தெளிவு",
    switchPhase: "நிலையை மாற்று",
  }),
  Telugu: withFallback({
    poweredBy: "శక్తితో",
    tagline: "సాధారణ ప్రజల కోసం సులభమైన యాప్",
    welcomeSub: "కిరాణా, ఆహారం మరియు రోజువారీ అవసరాలను సులభంగా ఆర్డర్ చేయండి.",
    getStarted: "లాగిన్ / ప్రారంభించండి",
    continueAs: "కొనసాగండి:",
    continueBtn: "కొనసాగండి",
    backBtn: "వెనక్కి",
    skipBtn: "ఇప్పుడు దాటవేయండి",
    preferredLanguage: "ఇష్టమైన భాష",
    preferredLanguageSub: "భాష ఎంచుకున్న వెంటనే యాప్ మొత్తం మారుతుంది",
    ageRangeTitle: "మీ వయస్సు ఎంచుకోండి",
    youngsters: "యువకులు",
    adults: "పెద్దలు",
    elderly: "వృద్ధులు",
    whoSettingUpAs: "మీరు ఎవరి కోసం సెటప్ చేస్తున్నారు?",
    roleCaregiver: "సంరక్షకుడు / తల్లిదండ్రులు",
    roleElder: "వృద్ధులు",
    roleCustomer: "కస్టమర్",
    allSetTitle: "అన్నీ సిద్ధంగా ఉన్నాయి!",
    deliveringTo: "డెలివరీ చిరునామా",
    chooseAddress: "చిరునామా ఎంచుకోండి",
    connectSwiggy: "Swiggy కనెక్ట్ చేయండి",
    connected: "కనెక్ట్ అయింది",
    navHome: "హోమ్",
    navSunao: "సునావ్",
    navHistory: "చాట్ చరిత్ర",
    navNewChat: "కొత్త చాట్",
    homeHeadline: "ఈరోజు మీ పనిని ఎలా సులభం చేయాలి?",
    searchPlaceholder: "ఈరోజు మీకు ఏమి కావాలి?",
    askSunao: "సునావ్‌ను అడగండి",
    chooseService: "సేవను ఎంచుకోండి",
    helpfulTools: "సహాయక సాధనాలు",
    largerText: "పెద్ద అక్షరాలు",
    moreContrast: "ఎక్కువ కాంట్రాస్ట్",
    switchPhase: "దశను మార్చండి",
  }),
  Malayalam: withFallback({
    poweredBy: "പ്രവർത്തിപ്പിക്കുന്നത്",
    tagline: "സാധാരണക്കാർക്കായുള്ള ലളിതമായ ആപ്പ്",
    welcomeSub: "പലചരക്ക്, ഭക്ഷണം, നിത്യോപയോഗ സാധനങ്ങൾ എളുപ്പത്തിൽ ഓർഡർ ചെയ്യൂ.",
    getStarted: "ലോഗിൻ / തുടങ്ങുക",
    continueAs: "തുടരുക:",
    continueBtn: "തുടരുക",
    backBtn: "തിരികെ",
    skipBtn: "ഇപ്പോൾ ഒഴിവാക്കുക",
    preferredLanguage: "ഇഷ്ടപ്പെട്ട ഭാഷ",
    preferredLanguageSub: "ഭാഷ തിരഞ്ഞെടുക്കുമ്പോൾ ആപ്പ് മുഴുവൻ ഉടൻ മാറും",
    ageRangeTitle: "നിങ്ങളുടെ പ്രായം തിരഞ്ഞെടുക്കുക",
    youngsters: "യുവാക്കൾ",
    adults: "മുതിർന്നവർ",
    elderly: "വയോജനങ്ങൾ",
    whoSettingUpAs: "ആർക്കുവേണ്ടിയാണ് സജ്ജീകരിക്കുന്നത്?",
    roleCaregiver: "പരിചാരകൻ / രക്ഷിതാവ്",
    roleElder: "വയോജനങ്ങൾ",
    roleCustomer: "ഉപഭോക്താവ്",
    allSetTitle: "എല്ലാം തയ്യാർ!",
    deliveringTo: "ഡെലിവറി വിലാസം",
    chooseAddress: "വിലാസം തിരഞ്ഞെടുക്കുക",
    connectSwiggy: "Swiggy ബന്ധിപ്പിക്കുക",
    connected: "ബന്ധിപ്പിച്ചു",
    navHome: "ഹോം",
    navSunao: "സുനാവോ",
    navHistory: "ചാറ്റ് ചരിത്രം",
    navNewChat: "പുതിയ ചാറ്റ്",
    homeHeadline: "ഇന്ന് നിങ്ങളുടെ ദിവസം എങ്ങനെ എളുപ്പമാക്കാം?",
    searchPlaceholder: "ഇന്ന് നിങ്ങൾക്ക് എന്താണ് വേണ്ടത്?",
    askSunao: "സുനാവോയോട് ചോദിക്കൂ",
    chooseService: "സേവനം തിരഞ്ഞെടുക്കുക",
    helpfulTools: "സഹായ ഉപകരണങ്ങൾ",
    largerText: "വലിയ അക്ഷരം",
    moreContrast: "കൂടുതൽ കോൺട്രാസ്റ്റ്",
    switchPhase: "ഘട്ടം മാറ്റുക",
  }),
  Kannada: withFallback({
    poweredBy: "ಚಾಲಿತ",
    tagline: "ಸಾಮಾನ್ಯ ಜನರಿಗಾಗಿ ಸರಳ ಆ್ಯಪ್",
    welcomeSub: "ದಿನಸಿ, ಊಟ ಮತ್ತು ಅಗತ್ಯ ವಸ್ತುಗಳನ್ನು ಸುಲಭವಾಗಿ ಹಾಗೂ ಸುರಕ್ಷಿತವಾಗಿ ಆರ್ಡರ್ ಮಾಡಿ.",
    getStarted: "ಲಾಗಿನ್ / ಪ್ರಾರಂಭಿಸಿ",
    continueAs: "ಮುಂದುವರಿಸಿ:",
    continueBtn: "ಮುಂದುವರಿಸಿ",
    backBtn: "ಹಿಂದೆ",
    skipBtn: "ಈಗ ಬಿಟ್ಟುಬಿಡಿ",
    preferredLanguage: "ಆದ್ಯತೆಯ ಭಾಷೆ",
    preferredLanguageSub: "ಭಾಷೆ ಆಯ್ಕೆ ಮಾಡಿದ ತಕ್ಷಣ ಸಂಪೂರ್ಣ ಆ್ಯಪ್ ಬದಲಾಗುತ್ತದೆ",
    ageRangeTitle: "ನಿಮ್ಮ ವಯಸ್ಸಿನ ವರ್ಗ ಆಯ್ಕೆಮಾಡಿ",
    youngsters: "ಯುವಕರು",
    adults: "ವಯಸ್ಕರು",
    elderly: "ಹಿರಿಯ ನಾಗರಿಕರು",
    whoSettingUpAs: "ನೀವು ಯಾರಿಗಾಗಿ ಸೆಟಪ್ ಮಾಡುತ್ತಿದ್ದೀರಿ?",
    roleCaregiver: "ಆರೈಕೆದಾರರು / ಪೋಷಕರು",
    roleElder: "ಹಿರಿಯ ನಾಗರಿಕರು",
    roleCustomer: "ಗ್ರಾಹಕರು",
    allSetTitle: "ಎಲ್ಲವೂ ಸಿದ್ಧವಾಗಿದೆ!",
    deliveringTo: "ಡೆಲಿವರಿ ವಿಳಾಸ",
    chooseAddress: "ವಿಳಾಸ ಆಯ್ಕೆಮಾಡಿ",
    connectSwiggy: "Swiggy ಸಂಪರ್ಕಿಸಿ",
    connected: "ಸಂಪರ್ಕಿಸಲಾಗಿದೆ",
    navHome: "ಮುಖಪುಟ",
    navSunao: "ಸುನಾವ್",
    navHistory: "ಚಾಟ್ ಇತಿಹಾಸ",
    navNewChat: "ಹೊಸ ಚಾಟ್",
    homeHeadline: "ಇಂದು ನಿಮ್ಮ ದಿನವನ್ನು ಹೇಗೆ ಸುಲಭಗೊಳಿಸಲಿ?",
    searchPlaceholder: "ಇಂದು ನಿಮಗೆ ಏನು ಬೇಕು?",
    askSunao: "ಸುನಾವ್ ಕೇಳಿ",
    chooseService: "ಸೇವೆ ಆಯ್ಕೆಮಾಡಿ",
    tileFoodTitle: "ಊಟ ಡೆಲಿವರಿ",
    tileGroceryTitle: "ಮನೆಯ ಸಾಮಾನು",
    tileDineoutTitle: "ಹೊರಗೆ ಊಟ",
    tileScenesTitle: "ಕಾರ್ಯಕ್ರಮಗಳು",
    helpfulTools: "ಸಹಾಯಕ ಸಾಧನಗಳು",
    largerText: "ದೊಡ್ಡ ಅಕ್ಷರ",
    moreContrast: "ಹೆಚ್ಚು ಕಾಂಟ್ರಾಸ್ಟ್",
    switchPhase: "ಹಂತ ಬದಲಿಸಿ",
  }),
};

const storageKey = "dehleez:language:v1";
const listeners = new Set<() => void>();

function readStoredLanguage(): SupportedLanguage {
  try {
    const saved = localStorage.getItem(storageKey) as SupportedLanguage | null;
    if (saved && saved in translations) return saved;
  } catch {
    // Fallback to English if storage is restricted.
  }
  return "English";
}

let currentLanguage: SupportedLanguage = typeof window === "undefined" ? "English" : readStoredLanguage();

function applyDocumentLanguage(lang: SupportedLanguage) {
  if (typeof document === "undefined") return;
  const meta = languageOptions.find((entry) => entry.id === lang) ?? languageOptions[0];
  document.documentElement.lang = meta.htmlLang;
  document.documentElement.dir = meta.rtl ? "rtl" : "ltr";
}

if (typeof window !== "undefined") {
  applyDocumentLanguage(currentLanguage);
}

export function setAppLanguage(next: SupportedLanguage) {
  currentLanguage = next;
  applyDocumentLanguage(next);
  try {
    localStorage.setItem(storageKey, next);
  } catch {
    // Ignore storage errors.
  }
  listeners.forEach((notify) => notify());
}

export function useLanguage() {
  const [language, setLocal] = useState<SupportedLanguage>(currentLanguage);

  useEffect(() => {
    const sync = () => setLocal(currentLanguage);
    listeners.add(sync);
    return () => {
      listeners.delete(sync);
    };
  }, []);

  const meta = languageOptions.find((entry) => entry.id === language) ?? languageOptions[0];
  return {
    language,
    setLanguage: setAppLanguage,
    t: translations[language],
    voiceLocale: meta.voiceLocale,
  };
}
