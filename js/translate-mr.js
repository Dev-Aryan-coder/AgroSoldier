/* ==========================================================================
   English <-> Devanagari Marathi (मराठी) Translator (js/translate-mr.js)
   - Instant, CSP-safe client-side translation (zero external scripts)
   - Persists language choice across all pages via localStorage
   ========================================================================== */

(function () {
  const LANG_KEY = "masf_lang";

  const MR_DICT = {
    // Brand & Header
    "Mane Agro Soldier Foundation": "माने अ‍ॅग्रो सोल्जर फाउंडेशन",
    "Mane AgroSoldier Foundation": "माने अ‍ॅग्रोसोल्जर फाउंडेशन",
    "AI & IoT Smart Agriculture NGO": "AI व IoT स्मार्ट शेती संस्था (NGO)",
    "Home": "मुख्यपृष्ठ",
    "About Us": "आमच्याबद्दल",
    "Programs": "उपक्रम",
    "Programs & Tech": "उपक्रम आणि तंत्रज्ञान",
    "Blog": "ब्लॉग",
    "Blog & Resources": "ब्लॉग आणि मार्गदर्शन",
    "Contact Us": "संपर्क",
    "Donate / Join Us": "सहकार्य / सहभागी व्हा",

    // Hero Section
    "AI & IoT for Rural India": "ग्रामीण भारतासाठी AI आणि IoT",
    "Empowering Farmers with": "शेतकऱ्यांचे सक्षमीकरण",
    "Smart AI & IoT": "स्मार्ट AI व IoT",
    "Technology": "तंत्रज्ञानाद्वारे",
    "Mane Agro Soldier Foundation brings affordable soil sensors, AI crop disease detection, and solar drip irrigation directly to small farmers—boosting yields and saving water.": "माने अ‍ॅग्रो सोल्जर फाउंडेशन लहान आणि अल्पभूधारक शेतकऱ्यांसाठी परवडणारे माती सेन्सर, AI पीक रोग तपासणी आणि सौर ठिबक सिंचन थेट शेतात पोहोचवते — ज्यामुळे उत्पादन वाढते आणि पाण्याची बचत होते.",
    "Explore Our Programs": "आमचे उपक्रम पहा",
    "Sponsor an IoT Kit": "IoT किटसाठी सहकार्य करा",
    "Farmers Trained": "प्रशिक्षित शेतकरी",
    "IoT Field Kits Deployed": "बसवलेले IoT किट्स",
    "Average Water Saved": "सरासरी पाणी बचत",
    "Live Demo Node · Hingoli Plot #04": "थेट डेमो सेन्सर · हिंगोली प्लॉट #04",
    "Solar Powered": "सौरऊर्जेवर चालणारे",
    "Soil Moisture": "मातीतील ओलावा",
    "Field Temp": "शेताचे तापमान",
    "Soil pH": "मातीचा सामू (pH)",
    "AI Crop Status": "AI पीक स्थिती",
    "Healthy": "निरोगी",

    // Home: Programs & Field Gallery
    "Our Core Programs": "आमचे मुख्य उपक्रम",
    "Smart Farming Solutions Built for Rural Farmers": "ग्रामीण शेतकऱ्यांसाठी तयार केलेली स्मार्ट शेती साधने",
    "Practical, solar-powered, and affordable agricultural technology deployed directly in rural villages.": "गावांमध्ये थेट वापरण्यासाठी व्यावहारिक, सौरऊर्जेवर चालणारे आणि परवडणारे शेती तंत्रज्ञान.",
    "IoT Soil Sensors": "IoT माती सेन्सर",
    "Real-time soil moisture, pH, and micro-climate sensors that send simple SMS/voice alerts to farmers.": "मातीतील ओलावा, सामू (pH) आणि हवामानाची माहिती देणारे सेन्सर, जे शेतकऱ्यांना सोप्या SMS/व्हॉईसद्वारे सूचना देतात.",
    "AI Crop Doctor": "AI पीक डॉक्टर",
    "Snap a leaf photo on any smartphone to detect pests or fungal diseases early with organic treatment steps.": "कोणत्याही स्मार्टफोनवर पानाचा फोटो काढून किडी व बुरशीजन्य रोग लवकर ओळखा आणि सेंद्रिय उपाय मिळवा.",
    "Smart Solar Irrigation": "स्मार्ट सौर सिंचन",
    "Automated solar-powered drip valves that water crops only when moisture drops below optimal thresholds.": "ओलावा कमी झाल्यावरच पिकांना पाणी देणारे सौरऊर्जेवरील स्वयंचलित ठिबक व्हॉल्व्ह.",
    "Village Tech Camps": "गाव पातळीवरील प्रशिक्षण शिबिरे",
    "On-ground workshops teaching farmers and rural youth how to operate, maintain, and benefit from agri-tech.": "शेतकरी आणि ग्रामीण युवकांना स्मार्ट शेती तंत्रज्ञान वापरण्याचे व सांभाळण्याचे प्रत्यक्ष प्रशिक्षण.",
    "Learn more →": "अधिक वाचा →",
    "IoT Soil Monitoring": "IoT माती तपासणी",
    "Solar sensor nodes helping farmers save water and monitor soil health.": "पाणी वाचवण्यासाठी आणि मातीच्या आरोग्यावर लक्ष ठेवण्यासाठी सौर सेन्सर.",
    "AI Crop Diagnostics": "AI पीक रोग निदान",
    "Quick smartphone leaf scanning for early pest and disease awareness.": "कीड व रोग वेळेवर ओळखण्यासाठी स्मार्टफोनद्वारे सोपी पान तपासणी.",
    "Village Field Training": "गावातील प्रत्यक्ष प्रशिक्षण",
    "Hands-on sustainable farming & solar drip irrigation workshops in Hingoli.": "हिंगोली येथे शाश्वत शेती आणि सौर ठिबक सिंचनाची प्रत्यक्ष कार्यशाळा.",

    // Home: Why Choose Us
    "Why Choose Us": "आम्हाला का निवडावे",
    "Technology Designed Around Farmers, Not Complexity": "क्लिष्टतेपेक्षा शेतकऱ्यांच्या सोयीसाठी बनवलेले तंत्रज्ञान",
    "High-tech agriculture only works when it is affordable, easy to understand, and built for rural connectivity.": "आधुनिक शेती तंत्रज्ञान तेव्हाच यशस्वी होते जेव्हा ते परवडणारे, समजायला सोपे आणि ग्रामीण भागासाठी उपयुक्त असते.",
    "Local Language Voice Alerts": "मराठी व स्थानिक भाषेत सूचना",
    "Farmers receive clear Marathi and Hindi voice/SMS recommendations—no technical jargon required.": "शेतकऱ्यांना स्पष्ट मराठी व हिंदी व्हॉईस/SMS सल्ला मिळतो — कोणत्याही तांत्रिक भाषेची गरज नाही.",
    "Solar & Offline-First Design": "सौरऊर्जा व ऑफलाईन सुविधा",
    "Sensors run on compact solar panels and store data locally when rural mobile networks drop.": "सेन्सर लहान सौर पॅनेलवर चालतात आणि नेटवर्क नसतानाही माहिती सुरक्षित साठवतात.",
    "Subsidized & Donor-Backed Kits": "देणगी व सहकार्याद्वारे सवलतीचे किट",
    "Marginal farmers receive IoT sensor nodes at zero or minimal cost through CSR and community sponsorships.": "CSR आणि सामाजिक सहकार्याद्वारे अल्पभूधारक शेतकऱ्यांना अत्यंत कमी खर्चात IoT सेन्सर उपलब्ध होतात.",
    "100% Transparent Impact": "१००% पारदर्शक कार्य",
    "Every sponsored village plot is tracked with measurable water savings, crop health, and yield improvements.": "प्रत्येक प्लॉटमधील पाण्याची बचत, पिकांचे आरोग्य आणि उत्पादनातील वाढ स्पष्टपणे नोंदवली जाते.",

    // Home: Testimonials & Partners
    "Real Impact Across Rural Communities": "ग्रामीण भागातील प्रत्यक्ष बदल",
    "Farmer & Partner Voices": "शेतकरी आणि सहकाऱ्यांचे अनुभव",
    "Hear from the farmers and agricultural volunteers using our AI and IoT tools every day.": "आमची AI आणि IoT साधने दररोज वापरणाऱ्या शेतकऱ्यांचे आणि कार्यकर्त्यांचे अनुभव वाचा.",
    "\"Earlier I watered my onion field by guesswork. With the IoT moisture sensor, I saved 40% water and reduced electricity bills significantly.\"": "\"पूर्वी मी अंदाजाने कांदा पिकाला पाणी द्यायचो. IoT ओलावा सेन्सरमुळे ४०% पाण्याची बचत झाली आणि वीज बिलही खूप कमी आले.\"",
    "\"The AI leaf scan caught early blight in our tomato crop three days before it spread. The local-language guidance saved our entire harvest.\"": "\"AI पान स्कॅनमुळे टोमॅटोवरील करपा रोग पसरण्याआधीच तीन दिवस लवकर कळला. मराठीतील मार्गदर्शनामुळे माझे संपूर्ण पीक वाचले.\"",
    "\"Sponsoring 10 IoT kits through Mane Agro Soldier Foundation was seamless, and we received quarterly field reports showing real water savings.\"": "\"माने अ‍ॅग्रो सोल्जर फाउंडेशनमार्फत १० IoT किट्सना सहकार्य करणे सोपे होते आणि पाण्याच्या बचतीचे प्रत्यक्ष अहवाल आम्हाला मिळाले.\"",
    "Ramesh Shinde": "रमेश शिंदे",
    "Onion Farmer, Nashik": "कांदा उत्पादक शेतकरी",
    "Sunita Patil": "सुनिता पाटील",
    "Vegetable Grower, Satara": "भाजीपाला उत्पादक शेतकरी",
    "Vikram Kulkarni": "विक्रम कुलकर्णी",
    "CSR Partner & Volunteer": "CSR सहभागी व स्वयंसेवक",
    "Supported By Community & Agri-Tech Partners": "समाज आणि कृषी-तंत्रज्ञान सहकाऱ्यांचे पाठबळ",
    "Krishi Vigyan Hub": "कृषी विज्ञान केंद्र",
    "Kisan Seva Kendra": "किसान सेवा केंद्र",
    "GreenGrid Solar": "ग्रीनग्रिड सोलर",
    "AgriVision AI Lab": "अ‍ॅग्रीव्हिजन AI लॅब",
    "Rural Youth Network": "ग्रामीण युवक नेटवर्क",

    // About Page
    "About Mane Agro Soldier Foundation": "माने अ‍ॅग्रो सोल्जर फाउंडेशनबद्दल",
    "Bridging the gap between modern AI & IoT research and the farmers who feed our nation.": "आधुनिक AI व IoT तंत्रज्ञान आणि देशाला अन्न पुरवणारा शेतकरी यांच्यातील दरी जोडण्याचे आमचे कार्य.",
    "Our Story": "आमची कहाणी",
    "Rooted in Hingoli, Maharashtra": "हिंगोली, महाराष्ट्रात रुजलेले कार्य",
    "is a registered Section 8 non-profit organization headquartered in": "ही एक नोंदणीकृत सेक्शन ८ ना-नफा संस्था असून तिचे मुख्यालय",
    "Mathargaon, Basmath (Basmathnagar), Hingoli district, Maharashtra": "माथरगाव, बसमत (बसमतनगर), जिल्हा हिंगोली, महाराष्ट्र",
    ". We work to transform rural livelihoods through sustainable agriculture, organic farming, livestock & poultry management, and practical AI & IoT awareness.": "येथे आहे. शाश्वत शेती, सेंद्रिय शेती, पशुपालन व कुक्कुटपालन व्यवस्थापन आणि प्रत्यक्ष AI व IoT जागृतीद्वारे ग्रामीण जीवनमान सुधारण्याचे आम्ही काम करतो.",
    "Led by": "नेतृत्व:",
    "Laxman Shankarrao Mane": "लक्ष्मण शंकरराव माने",
    "alongside Director": "आणि संचालिका",
    "Rajeshri Laxman Mane": "राजश्री लक्ष्मण माने",
    ", the foundation also works alongside allied initiatives like": "यांच्या मार्गदर्शनाखाली ही संस्था इतर संलग्न उपक्रमांसोबतही कार्य करते, जसे की",
    "Mane Livestock Farming Pvt. Ltd.": "माने लाईव्हस्टॉक फार्मिंग प्रा. लि.",
    "and the": "आणि",
    "brand—helping small farmers build climate resilience, diversified income, and stronger market access.": "उपक्रम — ज्यामुळे लहान शेतकऱ्यांना हवामान बदलाचा सामना करणे, पूरक उत्पन्न मिळवणे आणि चांगली बाजारपेठ गाठणे सोपे होते.",
    "Core Focus Areas": "मुख्य कार्यक्षेत्रे",
    "Sustainable & Organic Farming": "शाश्वत आणि सेंद्रिय शेती",
    "Climate-resilient cultivation, soil health restoration, and low-cost natural farming methods.": "हवामानाला अनुकूल शेती, मातीचे आरोग्य सुधारणा आणि कमी खर्चाची नैसर्गिक शेती पद्धत.",
    "Livestock & Poultry Management": "पशुपालन आणि कुक्कुटपालन व्यवस्थापन",
    "Training and guidance for goat husbandry, dairy, and specialized poultry such as Kadaknath & Gramapriya.": "शेळीपालन, दुग्धव्यवसाय आणि कडकनाथ व ग्रामप्रिया कुक्कुटपालनाचे प्रशिक्षण आणि मार्गदर्शन.",
    "AI, IoT & Market Access": "AI, IoT आणि बाजारपेठ जोडणी",
    "Connecting Hingoli's rural producers and FPOs with smart farming tools and wider B2B/export markets.": "हिंगोलीतील शेतकरी व शेतकरी उत्पादक कंपन्यांना (FPO) स्मार्ट शेती साधनांशी आणि मोठ्या बाजारपेठेशी जोडणे.",
    "Purpose & Direction": "उद्देश आणि दिशा",
    "Our Mission & Vision": "आमचे ध्येय आणि दृष्टिकोन",
    "Our Mission": "आमचे ध्येय",
    "To transform rural livelihoods by supporting small and marginal farmers with sustainable agriculture, animal husbandry training, smart AI & IoT awareness, and stronger FPO/market linkages.": "लहान आणि अल्पभूधारक शेतकऱ्यांना शाश्वत शेती, पशुपालन प्रशिक्षण, स्मार्ट AI व IoT जागृती आणि मजबूत बाजारपेठ जोडणी देऊन ग्रामीण जीवनमान सुधारणे.",
    "Our Vision": "आमचा दृष्टिकोन",
    "\"Rooted in Hingoli, Maharashtra, reaching the world.\"": "\"हिंगोली, महाराष्ट्रात रुजलेले कार्य — जगापर्यंत पोहोचणारे ध्येय.\"",
    "Empowering rural producers so their agricultural and livestock products scale sustainably to broader domestic and international markets.": "ग्रामीण उत्पादकांना सक्षम करणे जेणेकरून त्यांची कृषी व पशुधन उत्पादने देशांतर्गत आणि आंतरराष्ट्रीय बाजारपेठेत पोहोचू शकतील.",
    "Leadership": "नेतृत्व",
    "Meet the Leadership": "आमच्या नेतृत्वाची ओळख",
    "Dedicated grassroots leadership rooted in Mathargaon, Basmath, Hingoli district.": "माथरगाव, बसमत, जिल्हा हिंगोली येथे कार्यरत समर्पित नेतृत्व.",
    "Founder & Director": "संस्थापक व संचालक",
    "Agricultural economist and entrepreneur leading rural development, FPO linkages, and sustainable farming initiatives.": "ग्रामीण विकास, FPO जोडणी आणि शाश्वत शेती उपक्रमांचे नेतृत्व करणारे कृषी अर्थतज्ज्ञ व उद्योजक.",
    "Director": "संचालिका",
    "Guides foundation operations, community welfare programs, and rural livelihood outreach across Hingoli.": "हिंगोली जिल्ह्यातील संस्थेचे कामकाज, सामाजिक कल्याण आणि ग्रामीण उपजीविका उपक्रमांचे मार्गदर्शन करतात.",
    "AgroSoldier Field Team": "अ‍ॅग्रोसोल्जर क्षेत्रिय संघ",
    "Training & Outreach": "प्रशिक्षण व संपर्क विभाग",
    "Supports farmers with organic practices, livestock care, skill development, and smart agri-tech demonstrations.": "शेतकऱ्यांना सेंद्रिय शेती, पशुसंवर्धन, कौशल्य विकास आणि स्मार्ट कृषी तंत्रज्ञानाचे प्रत्यक्ष मार्गदर्शन देतो.",

    // Services Page
    "AI & IoT Smart Farming Programs": "AI आणि IoT स्मार्ट शेती उपक्रम",
    "We combine low-cost hardware, local-language AI tools, and hands-on village training to make precision agriculture accessible to everyone.": "कमी खर्चाची साधने, मराठीतील AI मार्गदर्शन आणि गावातील प्रत्यक्ष प्रशिक्षणाच्या मदतीने आम्ही आधुनिक शेती प्रत्येकासाठी सोपी करतो.",
    "IoT Hardware": "IoT हार्डवेअर",
    "IoT Soil & Weather Monitoring Kit": "IoT माती आणि हवामान तपासणी किट",
    "Weatherproof field nodes measure soil moisture, soil temperature, pH, and humidity in real time—helping farmers avoid over-watering and fertilizer waste.": "पावसापासून सुरक्षित असलेले सेन्सर मातीतील ओलावा, तापमान, सामू (pH) आणि आर्द्रता मोजतात — ज्यामुळे जास्त पाणी व खतांचा अपव्यय टळतो.",
    "Solar-powered battery backup": "सौरऊर्जेवर चालणारी बॅटरी",
    "SMS & Marathi/Hindi voice alerts": "SMS व मराठी/हिंदी व्हॉईस सूचना",
    "Offline data logging support": "ऑफलाईन माहिती साठवण सुविधा",
    "Contact on WhatsApp": "व्हॉट्सअ‍ॅपवर संपर्क साधा",
    "Artificial Intelligence": "कृत्रिम बुद्धिमत्ता (AI)",
    "AI Crop Disease Doctor": "AI पीक रोग डॉक्टर",
    "Our mobile AI vision concept helps farmers photograph a crop leaf to identify pests, fungal blights, and nutrient deficiencies early.": "मोबाईल कॅमेऱ्याने पिकाच्या पानाचा फोटो काढून किडी, बुरशीजन्य रोग आणि पोषक तत्वांची कमतरता वेळेवर ओळखण्यास मदत होते.",
    "Designed for budget Android phones": "साध्या अँड्रॉइड फोनवरही चालते",
    "Organic & practical remedy guidance": "सेंद्रिय व सोप्या उपायांचे मार्गदर्शन",
    "Covers common regional crops": "स्थानिक प्रमुख पिकांसाठी उपयुक्त",
    "Discuss on WhatsApp": "व्हॉट्सअ‍ॅपवर चर्चा करा",
    "Water Conservation": "पाणी बचत",
    "Smart Solar Drip Irrigation": "स्मार्ट सौर ठिबक सिंचन",
    "Automated valves connected to IoT moisture sensors help water crops only when soil needs it—supporting water conservation in drought-prone areas.": "IoT सेन्सरशी जोडलेले स्वयंचलित व्हॉल्व्ह मातीला गरज असेल तेव्हाच पाणी देतात — दुष्काळी भागात पाणी वाचवण्यासाठी अत्यंत उपयुक्त.",
    "Mobile ON/OFF scheduling": "मोबाईलवरून चालू/बंद नियोजन",
    "Dry-run motor protection": "मोटार सुरक्षितता संरक्षण",
    "Ideal for horticulture & vegetables": "फळबागा व भाजीपाल्यासाठी उत्तम",
    "Capacity Building": "कौशल्य विकास",
    "Village Tech Training Camps": "गावातील तंत्रज्ञान प्रशिक्षण शिबिरे",
    "Hands-on workshops where rural youth and farmers learn sensor basics, smartphone crop scanning, and weather-smart crop planning.": "ग्रामीण युवक आणि शेतकऱ्यांना सेन्सर वापर, मोबाईलवर पीक तपासणी आणि हवामानानुसार पीक नियोजनाचे प्रत्यक्ष प्रशिक्षण.",
    "Regional-language learning guides": "मराठी व स्थानिक भाषेतील मार्गदर्शिका",
    "Live field demonstrations": "शेतात प्रत्यक्ष प्रात्यक्षिके",
    "Community support network": "शेतकरी सहाय्य गट",
    "Support a Farmer": "शेतकऱ्याला सहकार्य करा",
    "Sponsorship & CSR Partnership Options": "सहकार्य आणि CSR भागीदारी",
    "Reach out to us directly on WhatsApp to learn how you can support smart farming initiatives. All details and arrangements are discussed personally.": "स्मार्ट शेती उपक्रमांना सहकार्य कसे करावे हे जाणून घेण्यासाठी थेट व्हॉट्सअ‍ॅपवर संपर्क साधा. सर्व माहिती वैयक्तिक चर्चेतून दिली जाईल.",
    "Individual Farmer Support": "वैयक्तिक शेतकरी सहकार्य",
    "Program Details": "उपक्रमाची माहिती",
    "Support smart-farming tools for a farmer": "एका शेतकऱ्यासाठी स्मार्ट शेती साधनांना सहकार्य",
    "Field setup & usage guidance": "शेतात बसवण्याचे व वापराचे मार्गदर्शन",
    "Direct discussion with our foundation team": "आमच्या संस्थेशी थेट चर्चा",
    "Village Cluster Support": "गाव समूह सहकार्य",
    "Support community smart-farming initiatives": "गावातील एकत्रित स्मार्ट शेती उपक्रमांना सहकार्य",
    "Awareness & training camp coordination": "जागृती व प्रशिक्षण शिबिराचे आयोजन",
    "Details shared directly by our team": "संपूर्ण माहिती आमच्या टीमकडून थेट मिळवा",
    "CSR Smart-Farm Partner": "CSR स्मार्ट-शेती भागीदार",
    "Custom rural agri-tech collaborations": "ग्रामीण कृषी-तंत्रज्ञानासाठी विशेष सहकार्य",
    "Smart irrigation & awareness programs": "स्मार्ट सिंचन व जागृती उपक्रम",
    "Rural youth participation": "ग्रामीण युवकांचा सहभाग",
    "Scope & details discussed directly": "सर्व तपशील थेट चर्चेद्वारे ठरवले जातील",

    // Blog Page
    "Smart Farming Blog & Resources": "स्मार्ट शेती ब्लॉग आणि मार्गदर्शन",
    "Field-tested guides on IoT sensors, AI pest detection, and sustainable water management for Indian farmers.": "भारतीय शेतकऱ्यांसाठी IoT सेन्सर, AI कीड निदान आणि शाश्वत पाणी व्यवस्थापनाचे उपयुक्त लेख.",
    "All Topics": "सर्व विषय",
    "IoT Sensors": "IoT सेन्सर",
    "AI Diagnostics": "AI रोग निदान",
    "Water & Solar": "पाणी आणि सौरऊर्जा",
    "IoT Field Guide · 5 min read": "IoT मार्गदर्शिका · ५ मिनिटे वाचन",
    "IoT SENSORS · DEC 2026": "IoT सेन्सर · डिसेंबर २०२६",
    "How Soil Moisture Sensors Prevent Over-Irrigation in Onion Crops": "कांदा पिकात जास्त पाणी देणे माती ओलावा सेन्सरमुळे कसे टाळता येते",
    "Learn how a simple root-zone moisture sensor saves electricity, prevents root rot, and improves bulb size.": "ओलावा सेन्सरमुळे वीज कशी वाचते, मूळकूज कशी टळते आणि कांद्याचा आकार कसा सुधारतो ते जाणून घ्या.",
    "Over-watering washes away nitrogen and invites fungal rot. By placing one capacitive probe at 15 cm depth, farmers irrigate only when moisture drops below 35%, saving up to 40% water per cycle.": "जास्त पाण्यामुळे नत्र वाहून जाते आणि बुरशीजन्य रोग वाढतात. १५ सेमी खोलीवर सेन्सर लावल्यास ओलावा ३५% च्या खाली गेल्यावरच पाणी दिले जाते आणि ४०% पर्यंत पाण्याची बचत होते.",
    "Read full guide →": "पूर्ण लेख वाचा →",
    "AI Vision · 4 min read": "AI तपासणी · ४ मिनिटे वाचन",
    "AI DIAGNOSTICS · NOV 2026": "AI रोग निदान · नोव्हेंबर २०२६",
    "Detecting Tomato Early Blight Using a Smartphone Camera": "स्मार्टफोन कॅमेऱ्याने टोमॅटोवरील करपा रोग कसा ओळखावा",
    "Step-by-step tips for capturing clear leaf photos so AI models can spot fungal infection before it spreads.": "रोग पसरण्यापूर्वीच AI ला बुरशीजन्य संसर्ग ओळखता यावा यासाठी पानाचा स्वच्छ फोटो कसा काढावा ते जाणून घ्या.",
    "Take photos in natural morning light against a plain background. Early detection allows targeted organic neem-oil spraying instead of expensive broad-spectrum chemical sprays.": "सकाळच्या नैसर्गिक प्रकाशात साध्या पार्श्वभूमीवर फोटो काढा. रोग लवकर कळल्यास महागड्या रासायनिक औषधांऐवजी वेळेवर सेंद्रिय कडुनिंब तेलाची फवारणी करता येते.",
    "Solar Drip · 6 min read": "सौर ठिबक · ६ मिनिटे वाचन",
    "WATER & SOLAR · OCT 2026": "पाणी व सौरऊर्जा · ऑक्टोबर २०२६",
    "Solar-Powered Automated Drip Valves for Smallholder Farms": "लहान शेतकऱ्यांसाठी सौरऊर्जेवरील स्वयंचलित ठिबक व्हॉल्व्ह",
    "Why off-grid solar valve controllers are ideal for villages facing irregular daytime electricity supply.": "दिवसा वीज नसणाऱ्या गावांमध्ये सौरऊर्जेवरील ठिबक व्हॉल्व्ह का उपयुक्त आहेत ते समजून घ्या.",
    "A 20W solar panel paired with a 12V latching solenoid valve can automate a 2-acre drip plot without grid power, ensuring crops get water right at dawn when evaporation is lowest.": "वीज नसतानाही २०W सौर पॅनेल आणि १२V व्हॉल्व्हच्या मदतीने २ एकर ठिबक शेती स्वयंचलित करता येते आणि पहाटे पिकांना योग्य पाणी मिळते.",

    // Contact Page
    "Contact & Support Us": "संपर्क आणि सहकार्य",
    "Reach out to request an IoT farm kit, volunteer for a village camp, or sponsor smart agriculture initiatives.": "IoT शेती किटची माहिती, गावातील शिबिरात स्वयंसेवक म्हणून सहभाग किंवा स्मार्ट शेतीला सहकार्य करण्यासाठी संपर्क साधा.",
    "Send Us a Message": "आम्हाला संदेश पाठवा",
    "Fill out the form below — clicking submit opens WhatsApp with your message pre-filled to our team (+91 90750 01484).": "खालील फॉर्म भरा — बटण दाबताच तुमचा संदेश थेट आमच्या व्हॉट्सअ‍ॅपवर (+91 90750 01484) उघडेल.",
    "Full Name": "पूर्ण नाव",
    "Email Address": "ईमेल पत्ता",
    "Mobile Number": "मोबाईल क्रमांक",
    "Message": "संदेश",
    "Submit Message on WhatsApp": "व्हॉट्सअ‍ॅपवर संदेश पाठवा",
    "Office & Field Details": "कार्यालय आणि संपर्क माहिती",
    "Visit our coordination center or connect with us during working hours.": "आमच्या केंद्राला भेट द्या किंवा कामाच्या वेळेत संपर्क साधा.",
    "Office Address": "कार्यालयाचा पत्ता",
    "Mane AgroSoldier Foundation, Mathargaon, Basmath (Basmathnagar), Hingoli, Maharashtra, India": "माने अ‍ॅग्रोसोल्जर फाउंडेशन, माथरगाव, बसमत (बसमतनगर), जिल्हा हिंगोली, महाराष्ट्र, भारत",
    "Phone & WhatsApp": "फोन आणि व्हॉट्सअ‍ॅप",
    "Email ID": "ईमेल आयडी",
    "Business Hours": "कामाची वेळ",
    "Monday – Saturday: 9:30 AM – 6:00 PM": "सोमवार – शनिवार: सकाळी ९:३० – संध्याकाळी ६:००",
    "Sunday: Field Training Camps": "रविवार: गाव पातळीवरील प्रशिक्षण शिबिरे",

    // Footer & Chat Widget
    "Empowering small and marginal farmers with affordable AI, IoT soil intelligence, and sustainable irrigation.": "लहान आणि अल्पभूधारक शेतकऱ्यांना परवडणारे AI, IoT माती तंत्रज्ञान आणि शाश्वत सिंचनाद्वारे सक्षम करत आहोत.",
    "Quick Links": "महत्वाच्या लिंक",
    "Our Initiatives": "आमचे उपक्रम",
    "Contact Info": "संपर्क माहिती",
    "Mathargaon, Basmath, Hingoli, Maharashtra": "माथरगाव, बसमत, हिंगोली, महाराष्ट्र",
    "Mon – Sat: 9:30 AM – 6:00 PM": "सोम – शनि: ९:३० AM – ६:०० PM",
    "© 2026 Mane Agro Soldier Foundation. All Rights Reserved.": "© २०२६ माने अ‍ॅग्रो सोल्जर फाउंडेशन. सर्व हक्क राखीव.",
    "Privacy Policy": "गोपनीयता धोरण",
    "Terms & Conditions": "अटी व शर्ती",
    "Agri-Tech Helpdesk": "कृषी-तंत्रज्ञान मदत केंद्र",
    "Typically replies in minutes": "सामान्यतः काही मिनिटांत उत्तर",
    "Namaste! Need help with IoT farm kits, volunteering, or sponsoring a village?": "नमस्कार! IoT किट, स्वयंसेवा किंवा गाव सहकार्याबद्दल काही माहिती हवी आहे का?",
    "Chat on WhatsApp →": "व्हॉट्सअ‍ॅपवर चॅट करा →",

    // Legal Pages
    "Last Updated:": "शेवटचे अद्यतन:",
    "December 2026": "डिसेंबर २०२६",
    "1. Information We Collect": "१. आम्ही कोणती माहिती गोळा करतो",
    "Mane Agro Soldier Foundation collects only the contact details (name, email, phone number, and village/farm details) voluntarily submitted through our contact, volunteer, or IoT kit request forms.": "माने अ‍ॅग्रो सोल्जर फाउंडेशन केवळ तुम्ही स्वतः संपर्क, स्वयंसेवा किंवा IoT किट माहिती फॉर्ममध्ये दिलेली माहिती (नाव, ईमेल, मोबाईल क्रमांक) वापरते.",
    "2. How We Use Information": "२. माहितीचा वापर कसा केला जातो",
    "We use your information strictly to coordinate farmer training camps, deploy IoT soil sensors, respond to inquiries, and share impact updates with donors and volunteers. We never sell or rent personal data.": "ही माहिती केवळ शेतकरी प्रशिक्षण शिबिरे, IoT सेन्सर माहिती, तुमच्या प्रश्नांना उत्तर देणे आणि सहकाऱ्यांशी समन्वय साधण्यासाठी वापरली जाते. आम्ही वैयक्तिक माहिती कधीही विकत नाही.",
    "3. IoT & Field Data": "३. IoT आणि शेतीतील माहिती",
    "Soil moisture, temperature, and crop health readings collected from demonstration plots are used for agricultural advisory and anonymized research to help rural communities.": "डेमो प्लॉटमधून गोळा केलेली ओलावा, तापमान व पीक आरोग्याची माहिती केवळ कृषी सल्ला आणि शेतकऱ्यांच्या फायद्यासाठी वापरली जाते.",
    "4. Contact for Privacy Questions": "४. गोपनीयतेसंबंधी संपर्क",
    "If you wish to update or remove your details, please email us at": "तुमची माहिती बदलायची किंवा काढायची असल्यास आम्हाला ईमेल करा:",
    "1. Acceptance of Terms": "१. अटींची स्वीकृती",
    "By accessing maneagrosoldierfoundation.in, you agree to use this website for lawful, educational, and community-support purposes related to Mane Agro Soldier Foundation.": "maneagrosoldierfoundation.in वापरून तुम्ही ही वेबसाइट केवळ कायदेशीर, शैक्षणिक आणि समाजहिताच्या उद्देशासाठी वापरण्यास संमती देता.",
    "2. Agricultural Advisory Disclaimer": "२. कृषी सल्ल्याबद्दल सूचना",
    "AI crop disease suggestions and IoT sensor alerts are provided as decision-support guidance for farmers. Local soil conditions and weather variations should also be reviewed with a qualified agronomist when needed.": "AI पीक रोग सूचना आणि IoT सेन्सर अलर्ट शेतकऱ्यांना मार्गदर्शनासाठी दिले जातात. स्थानिक माती व हवामानानुसार आवश्यकता असल्यास कृषी तज्ज्ञांचा सल्ला घ्यावा.",
    "3. Donations & Sponsorships": "३. देणगी आणि सहकार्य",
    "All contributions and kit sponsorships are utilized for deploying smart-farming hardware, conducting village workshops, and supporting marginal farmers.": "सर्व सहकार्य आणि देणग्या स्मार्ट शेती साधने, गाव पातळीवरील प्रशिक्षण आणि अल्पभूधारक शेतकऱ्यांच्या मदतीसाठी वापरल्या जातात.",
    "4. Intellectual Property": "४. बौद्धिक संपदा हक्क",
    "All educational guides, branding, and content on this site belong to Mane Agro Soldier Foundation and may be shared for non-commercial farmer awareness with proper credit.": "या वेबसाइटवरील सर्व लेख, लोगो आणि माहिती माने अ‍ॅग्रो सोल्जर फाउंडेशनच्या मालकीची असून योग्य श्रेय देऊन शेतकरी जागृतीसाठी शेअर करता येते.",
    /* Join Us / Enrollment Page */
    "Join Us": "सहभागी व्हा",
    "Section 8 Non-Profit Company • CIN: U88900MH2025NPL453772": "सेक्शन ८ नफा न कमवणारी संस्था • CIN: U88900MH2025NPL453772",
    "Join Mane Agro Soldier Foundation": "माने अ‍ॅग्रो सोल्जर फाउंडेशनमध्ये सहभागी व्हा",
    "Wanted: Volunteers, Donors, Farmer Members & Associate Members to strengthen smart agriculture and rural development across Hingoli and beyond.": "हिंगोली व ग्रामीण भागातील स्मार्ट शेती आणि ग्रामविकासासाठी स्वयंसेवक, देणगीदार, शेतकरी सभासद व सहयोगी सदस्य हवे आहेत.",
    "Fill Online Enrollment Form": "ऑनलाईन नोंदणी अर्ज भरा",
    "Download Official PDF Form": "अधिकृत PDF अर्ज डाउनलोड करा",
    "Category of Association": "सहभागाचा प्रकार",
    "How You Can Join Us": "तुम्ही कसे सहभागी होऊ शकता",
    "Choose one or more roles below to join the foundation's social, educational, and agricultural initiatives.": "फाउंडेशनच्या सामाजिक, शैक्षणिक आणि कृषी उपक्रमांमध्ये सहभागी होण्यासाठी खालीलपैकी एक किंवा अधिक भूमिका निवडा.",
    "Farmer Member / Beneficiary": "शेतकरी सभासद / लाभार्थी",
    "For organic farming guidance, animal husbandry, modern smart-agriculture training, and assured market linkage.": "सेंद्रिय शेती मार्गदर्शन, पशुसंवर्धन, आधुनिक स्मार्ट शेती प्रशिक्षण आणि हमी बाजारपेठ जोडणीसाठी.",
    "Select & Apply": "निवडा व अर्ज करा",
    "Volunteer": "स्वयंसेवक",
    "Contribute your time and skills to rural development, social awareness drives, and field training camps.": "ग्रामीण विकास, सामाजिक जनजागृती मोहीम आणि क्षेत्रीय प्रशिक्षण शिबिरांसाठी तुमचा वेळ व कौशल्य द्या.",
    "Associate Member / Supporter": "सहयोगी सदस्य / शुभचिंतक",
    "Become an active associate member supporting educational, social, and agricultural development initiatives.": "शैक्षणिक, सामाजिक आणि कृषी विकास उपक्रमांना सक्रिय सहकार्य करणारे सहयोगी सदस्य व्हा.",
    "Donor / CSR Partner": "देणगीदार / CSR भागीदार",
    "Support farmer kits, village camps, and community programs. Official payment details and receipts are confirmed directly on WhatsApp.": "शेतकरी किट्स, गाव शिबिरे व समाजोपयोगी उपक्रमांना मदत करा. अधिकृत बँक तपशील व पावती WhatsApp वर दिली जाईल.",
    "Connect as Donor": "देणगीदार म्हणून जोडा",
    "Official Enrollment Form": "अधिकृत सदस्यत्व अर्ज",
    "Associate Member / Volunteer / Beneficiary Enrollment Form": "स्वयंसेवक / शेतकरी सभासद / सहयोगी सदस्यत्व अर्ज",
    "Please fill in accurate details below. Submitting opens WhatsApp with your completed application pre-filled to our team (+91 90750 01484) and creates a printable copy.": "कृपया खालील माहिती अचूक भरा. अर्ज सबमिट केल्यावर WhatsApp मध्ये तुमचा भरलेला अर्ज (+91 90750 01484) उघडेल आणि प्रिंट करता येण्याजोगी प्रत तयार होईल.",
    "1. Personal Details": "१. वैयक्तिक माहिती",
    "Full Name *": "पूर्ण नाव *",
    "Father's / Husband's Name *": "वडिलांचे / पतीचे नाव *",
    "Date of Birth *": "जन्मतारीख *",
    "Age (Years)": "वय (वर्षे)",
    "Gender *": "लिंग *",
    "Select gender": "लिंग निवडा",
    "Male": "पुरुष",
    "Female": "स्त्री",
    "Other": "इतर",
    "Mobile Number (WhatsApp) *": "मोबाईल नंबर (WhatsApp) *",
    "Email Address (Optional)": "ईमेल (ऐच्छिक)",
    "Full Address *": "संपूर्ण पत्ता *",
    "Village / City *": "गाव / शहर *",
    "Taluka *": "तालुका *",
    "District *": "जिल्हा *",
    "PIN Code *": "पिन कोड *",
    "2. KYC Details (Privacy Notice)": "२. ओळखपत्र तपशील (गोपनीयता सूचना)",
    "For your safety:": "तुमच्या सुरक्षिततेसाठी:",
    "I have my Aadhaar photocopy ready for offline KYC verification": "ऑफलाइन KYC पडताळणीसाठी माझी आधार झेरॉक्स प्रत तयार आहे",
    "I have a PAN card available (if applicable / for donor records)": "माझ्याकडे पॅन कार्ड उपलब्ध आहे (असल्यास / देणगी नोंदीसाठी)",
    "3. Category of Association *": "३. सहभागाचा प्रकार *",
    "Tick one or more categories that apply to you.": "लागू असलेल्या एक किंवा अधिक पर्यायांवर टिक करा.",
    "4. Occupation / Farming & Skills": "४. शेती / व्यवसाय किंवा कौशल्य माहिती",
    "Current Occupation": "सध्याचा व्यवसाय",
    "Select occupation": "व्यवसाय निवडा",
    "Farming": "शेती",
    "Animal Husbandry": "पशुपालन",
    "Job / Service": "नोकरी",
    "Student": "विद्यार्थी",
    "Business / Entrepreneur": "व्यवसाय / उद्योजक",
    "If Other, specify": "इतर असल्यास नमूद करा",
    "Total Farm Area (if applicable)": "शेती असल्यास एकूण क्षेत्र",
    "Unit": "एकक",
    "Acres": "एकर",
    "Hectares": "हेक्टर",
    "Land Type": "प्रकार",
    "Select type": "प्रकार निवडा",
    "Rainfed": "जिरायत",
    "Irrigated": "बागायत",
    "Both": "दोन्ही",
    "Major Crops / Current Activities": "प्रमुख पिके / सध्याचे उपक्रम",
    "Areas of Interest in Foundation": "फाउंडेशनमधील आवडीचे क्षेत्र",
    "Organic Farming & Chemical-Free Food Production": "सेंद्रिय शेती व विषमुक्त अन्न उत्पादन",
    "Poultry / Goat Farming / Dairy": "कुक्कुटपालन / शेळीपालन / डेअरी",
    "Skill Development & Rural Training": "कौशल्य विकास व ग्रामीण प्रशिक्षण",
    "Social & Environmental Conservation": "सामाजिक व पर्यावरण संवर्धन कार्य",
    "5. Declaration": "५. घोषणापत्र",
    "All information provided above is true and accurate to the best of my personal knowledge and belief.": "मी वर दिलेली सर्व माहिती माझ्या वैयक्तिक माहिती व विश्वासाप्रमाणे पूर्णपणे खरी आणि अचूक आहे.",
    "Mane AgroSoldier Foundation is a non-profit (Section 8) social organization registered under the Companies Act (CIN: U88900MH2025NPL453772). This Associate Membership / Volunteer enrollment is solely for active participation in the Foundation's social, educational, and agricultural development initiatives.": "Mane AgroSoldier Foundation ही कंपनी कायदा अंतर्गत नोंदणीकृत एक नफा न कमवणारी (Section 8) सामाजिक संस्था आहे (CIN: U88900MH2025NPL453772). हे सहयोगी सदस्यत्व / स्वयंसेवक नोंदणी केवळ फाउंडेशनच्या सामाजिक, शैक्षणिक आणि कृषी विकास उपक्रमांमध्ये सक्रिय सहभाग घेण्यासाठी आहे.",
    "I fully understand that this membership does not grant any legal ownership, claim, or right in the company's legal management, Board of Directors, shareholding, profits, or voting rights.": "या सदस्यत्वामुळे मला कंपनीच्या कायदेशीर व्यवस्थापनात, संचालक मंडळात, भागभांडवलात, नफ्यामध्ये किंवा मतदानात कोणताही कायदेशीर मालकी हक्क अथवा दावा प्राप्त होत नाही याची मला पूर्ण कल्पना आहे.",
    "I agree to strictly follow all rules, terms, policies, and code of conduct of the Foundation and will not act against its objectives.": "मी फाउंडेशनचे सर्व नियम, अटी, धोरणे आणि आचारसंहितेचे काटेकोरपणे पालन करेन आणि संस्थेच्या ध्येय-उद्देशाविरुद्ध कोणतेही कृत्य करणार नाही.",
    "Place *": "ठिकाण *",
    "Date *": "दिनांक *",
    "I have read and agree to the Declaration above. *": "मी वरील घोषणापत्र वाचले आहे व मला ते मान्य आहे. *",
    "Submit Application on WhatsApp": "WhatsApp वर अर्ज सबमिट करा",
    "Print / Save Form Copy": "अर्जाची प्रत प्रिंट / सेव्ह करा",
    "Offline PDF Form": "ऑफलाइन PDF अर्ज",
    "Prefer to fill it by hand with a pen? Download the official two-page Marathi & English enrollment form, paste a passport photo, attach your Aadhaar photocopy, and submit it at our office.": "हाताने पेनने अर्ज भरायचा आहे का? दोन पानांचा अधिकृत मराठी-इंग्रजी PDF अर्ज डाउनलोड करा, पासपोर्ट फोटो लावा, आधार झेरॉक्स जोडा व आमच्या कार्यालयात जमा करा.",
    "Download Official PDF": "अधिकृत PDF डाउनलोड करा",
    "Official Office Details": "अधिकृत कार्यालय तपशील",
    "What Happens Next?": "पुढील प्रक्रिया काय असेल?",
    "Submit your details on WhatsApp using the form.": "फॉर्म वापरून तुमचा तपशील WhatsApp वर पाठवा.",
    "Our team reviews your application and contacts you for KYC verification.": "आमची टीम अर्जाची तपासणी करून KYC पडताळणीसाठी संपर्क साधेल.",
    "For Office Use Only": "केवळ कार्यालयीन वापरासाठी",
    "Print This Copy": "ही प्रत प्रिंट करा",
    "House No. 89, Mathargaon, Basmathnagar, Hingoli – 431512, Maharashtra": "घर क्र. ८९, माथारगाव, बसमतनगर, हिंगोली – ४३१५१२, महाराष्ट्र",
    "+91 90750 01430 / WA: +91 90750 01484": "+91 90750 01430 / WA: +91 90750 01484",
    /* Donate Page */
    "Donate": "देणगी",
    "Donate Now": "देणगी द्या",
    "Support Our Farmers": "आमच्या शेतकऱ्यांना मदत करा",
    "Scan our official Mane AgroSoldier Foundation UPI QR code below, then submit your payment details to get a printable acknowledgement receipt.": "खालील अधिकृत माने अ‍ॅग्रोसोल्जर फाउंडेशन UPI QR कोड स्कॅन करा आणि प्रिंट करण्यायोग्य पावतीसाठी तुमचा पेमेंट तपशील सबमिट करा.",
    "Step 1 • Pay via UPI": "पायरी १ • UPI द्वारे पेमेंट करा",
    "Official Foundation QR": "अधिकृत फाउंडेशन QR कोड",
    "Official UPI ID": "अधिकृत UPI आयडी",
    "Copy UPI ID": "UPI आयडी कॉपी करा",
    "Important Tax / Receipt Note:": "महत्त्वाची कर / पावती सूचना:",
    "Step 2 • Get Acknowledgement Receipt": "पायरी २ • देणगी पावती मिळवा",
    "Submit Donation Details": "देणगी तपशील सबमिट करा",
    "Donor Full Name *": "देणगीदाराचे पूर्ण नाव *",
    "City / Village & State *": "शहर / गाव व राज्य *",
    "Donation Amount (₹) *": "देणगी रक्कम (₹) *",
    "Payment Date *": "पेमेंट तारीख *",
    "UPI Transaction / UTR Number *": "UPI व्यवहार / UTR क्रमांक *",
    "Purpose of Donation": "देणगीचा उद्देश",
    "General Smart Agriculture Fund": "सामान्य स्मार्ट शेती निधी",
    "Farmer IoT & Solar Irrigation Support": "शेतकरी IoT व सौर सिंचन सहाय्य",
    "Village Training Camps": "गाव प्रशिक्षण शिबिरे",
    "Rural Education & Community Welfare": "ग्रामीण शिक्षण व समाज कल्याण",
    "Generate Receipt & Send on WhatsApp": "पावती तयार करा व WhatsApp वर पाठवा",
    "Pending Verification": "पडताळणी प्रलंबित",
    "Donation Acknowledgement Receipt": "देणगी पोचपावती",
    "Print / Save as PDF": "प्रिंट / PDF म्हणून सेव्ह करा",
    "Send Details on WhatsApp": "तपशील WhatsApp वर पाठवा"
  };

  const PLACEHOLDER_MR = {
    "Search programs, AI, IoT, blog, or contact...": "उपक्रम, AI, IoT, ब्लॉग किंवा संपर्क शोधा...",
    "Enter your full name": "तुमचे पूर्ण नाव लिहा",
    "Enter father's or husband's name": "वडिलांचे किंवा पतीचे नाव लिहा",
    "House No., Street, Landmark": "घर क्र., रस्ता, खूण",
    "Tell us how you would like to connect, volunteer, or sponsor...": "तुम्हाला कशी माहिती किंवा सहकार्य हवे आहे ते लिहा..."
  };

  const originalTextMap = new WeakMap();
  const originalPlaceholderMap = new WeakMap();

  function getTextNodes(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        const tag = parent.tagName;
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT") {
          return NodeFilter.FILTER_REJECT;
        }
        if (parent.classList.contains("lang-toggle-btn")) {
          return NodeFilter.FILTER_REJECT;
        }
        if (!node.nodeValue || !node.nodeValue.trim()) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    let current;
    while ((current = walker.nextNode())) {
      nodes.push(current);
    }
    return nodes;
  }

  function applyLanguage(lang) {
    const isMr = lang === "mr";
    document.documentElement.lang = isMr ? "mr" : "en";
    document.body.classList.toggle("lang-mr", isMr);

    const nodes = getTextNodes(document.body);
    for (const node of nodes) {
      if (!originalTextMap.has(node)) {
        originalTextMap.set(node, node.nodeValue);
      }
      const orig = originalTextMap.get(node);
      if (!isMr) {
        node.nodeValue = orig;
        continue;
      }
      const trimmed = orig.trim();
      if (MR_DICT[trimmed]) {
        const leading = orig.match(/^\s*/)[0];
        const trailing = orig.match(/\s*$/)[0];
        node.nodeValue = leading + MR_DICT[trimmed] + trailing;
      }
    }

    const inputs = document.querySelectorAll("input[placeholder], textarea[placeholder]");
    inputs.forEach((el) => {
      if (!originalPlaceholderMap.has(el)) {
        originalPlaceholderMap.set(el, el.getAttribute("placeholder"));
      }
      const orig = originalPlaceholderMap.get(el);
      if (!isMr) {
        el.setAttribute("placeholder", orig);
      } else if (PLACEHOLDER_MR[orig]) {
        el.setAttribute("placeholder", PLACEHOLDER_MR[orig]);
      }
    });

    const toggleBtn = document.getElementById("langToggleBtn");
    if (toggleBtn) {
      toggleBtn.textContent = isMr ? "EN" : "मराठी";
      toggleBtn.setAttribute(
        "aria-label",
        isMr ? "Switch language to English" : "मराठी भाषेत वाचा"
      );
      toggleBtn.setAttribute("title", isMr ? "Switch to English" : "मराठी मध्ये बदला");
      toggleBtn.classList.toggle("active", isMr);
    }

    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (_) {}
  }

  document.addEventListener("DOMContentLoaded", () => {
    const toggleBtn = document.getElementById("langToggleBtn");
    let saved = "en";
    try {
      saved = localStorage.getItem(LANG_KEY) || "en";
    } catch (_) {}

    if (saved === "mr") {
      applyLanguage("mr");
    }

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const current = document.body.classList.contains("lang-mr") ? "mr" : "en";
        applyLanguage(current === "mr" ? "en" : "mr");
      });
    }
  });
})();
