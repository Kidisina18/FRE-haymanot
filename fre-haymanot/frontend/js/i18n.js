/* ==========================================================
   Bilingual text (Amharic default / English).
   Every visible word on the site comes from this file or from
   js/content.js.  Edit the text here – keep the same keys in
   BOTH languages.
   ========================================================== */
(function () {
  const FH = (window.FH = window.FH || {});

  const dict = {
    am: {
      'brand.name': 'ፍሬ ሀይማኖት',
      'brand.sub': 'ሰንበት ት/ቤት',
      'brand.full': 'ፍሬ ሀይማኖት ሰንበት ት/ቤት',
      'skip': 'ወደ ዋናው ይዘት ዝለል',

      'nav.home': 'መነሻ',
      'nav.about': 'ስለ እኛ',
      'nav.history': 'ታሪካችን',
      'nav.mission': 'ተልዕኮና ራዕይ',
      'nav.teachers': 'መምህራንና አመራሮች',
      'nav.departments': 'የሰንበት ት/ቤት ክፍሎች',
      'nav.lessons': 'የመጽሐፍ ቅዱስ ትምህርቶች',
      'nav.articles': 'መንፈሳዊ ጽሑፎች',
      'nav.events': 'ዝግጅቶችና ፕሮግራሞች',
      'nav.news': 'ዜናና ማስታወቂያ',
      'nav.gallery': 'የፎቶ ማህደር',
      'nav.videos': 'የቪዲዮ ማህደር',
      'nav.register': 'አባል ይሁኑ',
      'nav.contact': 'ያግኙን',
      'nav.menu': 'ምናሌ',
      'nav.primary': 'ዋና ምናሌ',
      'nav.group.about': 'ስለ እኛ',
      'nav.group.learn': 'ትምህርት',
      'nav.group.media': 'ማህደር',
      'lang.label': 'ቋንቋ',

      'common.readMore': 'ተጨማሪ ያንብቡ',
      'common.viewAll': 'ሁሉንም ይመልከቱ',
      'common.tba': 'ቀን በኋላ ይገለጻል',
      'common.placeTba': 'ቦታ በኋላ ይገለጻል',
      'common.placeholder': 'ጊዜያዊ ይዘት',
      'common.registerNow': 'አሁን ይመዝገቡ',
      'common.contactUs': 'ያግኙን',
      'common.home': 'መነሻ',
      'common.nameTba': 'ስም ይጨመራል',
      'common.roleTba': 'ኃላፊነት ይጨመራል',
      'common.authorTba': 'ጸሐፊ ይጨመራል',
      'common.tbd': 'ይጨመራል',
      'common.noJs': 'ይህ ድረ ገጽ በትክክል እንዲሰራ JavaScript ያስፈልገዋል።',

      'home.eyebrow': 'የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን',
      'home.title': 'እንኳን ወደ ፍሬ ሀይማኖት ሰንበት ት/ቤት በደህና መጡ።',
      'home.sub': 'በእምነት የምናድግበት፣ በትምህርት የምንበረታበት፣ በአገልግሎት የምንተባበርበት መንፈሳዊ ቤተሰብ።',
      'home.cta1': 'አባል ይሁኑ',
      'home.cta2': 'ስለ እኛ ያንብቡ',
      'home.about.title': 'ስለ ፍሬ ሀይማኖት',
      'home.about.p': 'ፍሬ ሀይማኖት ሰንበት ት/ቤት የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ሰንበት ት/ቤት ነው። ልጆችን፣ ወጣቶችንና አዋቂዎችን በእምነትና በመልካም ምግባር የሚያንጽ መንፈሳዊ ቤተሰብ ለመሆን እንተጋለን።',
      'home.about.btn': 'ተጨማሪ ስለ እኛ',
      'home.pillar1.t': 'ትምህርት',
      'home.pillar1.d': 'መጽሐፍ ቅዱስንና የቤተ ክርስቲያንን ትምህርት እንማራለን።',
      'home.pillar2.t': 'ጸሎትና አምልኮ',
      'home.pillar2.d': 'በጸሎት፣ በመዝሙርና በአምልኮ እንተጋለን።',
      'home.pillar3.t': 'አገልግሎት',
      'home.pillar3.d': 'ለቤተ ክርስቲያናችንና ለማኅበረሰባችን በፍቅር እናገለግላለን።',
      'home.events.title': 'መጪ ዝግጅቶች',
      'home.events.sub': 'በሰንበት ት/ቤታችን የሚካሄዱ ፕሮግራሞችን ይከታተሉ።',
      'home.news.title': 'የቅርብ ጊዜ ማስታወቂያዎች',
      'home.news.sub': 'ዜናዎችና አስፈላጊ ማስታወቂያዎች።',
      'home.lessons.title': 'ተመራጭ የመጽሐፍ ቅዱስ ትምህርቶች',
      'home.lessons.sub': 'ለመንፈሳዊ ዕድገትዎ የሚረዱ ትምህርቶች።',
      'home.cta.title': 'የሰንበት ት/ቤታችን አባል ይሁኑ',
      'home.cta.text': 'ቅጹን ይሙሉ፤ መረጃዎ በሚስጥር ይጠበቃል፤ በይፋም አይታይም።',
      'home.contact.title': 'ያግኙን',
      'home.contact.sub': 'ጥያቄ ወይም አስተያየት ካለዎት ያነጋግሩን።',

      'about.title': 'ስለ እኛ',
      'about.lead': 'ፍሬ ሀይማኖት ሰንበት ት/ቤት የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ሰንበት ት/ቤት ነው።',
      'about.who.title': 'እኛ ማን ነን',
      'about.who.p1': 'ፍሬ ሀይማኖት ሰንበት ት/ቤት በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን አስተምህሮ መሠረት አባላቱን በእምነት የሚያንጽ የሰንበት ት/ቤት ነው።',
      'about.who.p2': 'ስለ ሰንበት ት/ቤታችን ዝርዝር መረጃ (የተመሰረተበት ዓመት፣ ደብር፣ አባላት ብዛት) በኋላ በትክክለኛ መረጃ ይሞላል።',
      'about.values.title': 'የምንመራባቸው እሴቶች',
      'about.v1.t': 'እምነት',
      'about.v1.d': 'በኦርቶዶክስ ተዋሕዶ እምነት መጽናት።',
      'about.v2.t': 'ትምህርት',
      'about.v2.d': 'የእግዚአብሔርን ቃል በቀጣይነት መማር።',
      'about.v3.t': 'አገልግሎት',
      'about.v3.d': 'ለቤተ ክርስቲያንና ለሰው ልጅ በትጋት ማገልገል።',
      'about.v4.t': 'አንድነት',
      'about.v4.d': 'በፍቅርና በመከባበር አብሮ መኖር።',

      'history.title': 'ታሪካችን',
      'history.lead': 'የሰንበት ት/ቤታችን ጉዞ።',
      'history.note': 'የሰንበት ት/ቤቱ ትክክለኛ ታሪክ እስኪሞላ ድረስ እነዚህ ጊዜያዊ ርዕሶች ናቸው። ዓመታትንና ክስተቶችን እባክዎ በትክክለኛ መረጃ ይተኩ።',
      'history.t1.y': 'ዓመት (ይጨመራል)',
      'history.t1.t': 'የሰንበት ት/ቤቱ ምሥረታ',
      'history.t1.d': 'ሰንበት ት/ቤቱ እንዴት እንደተመሰረተ እዚህ ይጻፋል።',
      'history.t2.y': 'ዓመት (ይጨመራል)',
      'history.t2.t': 'ዕድገትና አገልግሎት',
      'history.t2.d': 'ጉልህ ክንውኖችና እድገቶች እዚህ ይጻፋሉ።',
      'history.t3.y': 'ዛሬ',
      'history.t3.t': 'የአሁኑ ጉዞ',
      'history.t3.d': 'ሰንበት ት/ቤቱ ዛሬ ያለበት ሁኔታና የወደፊት ዕቅድ እዚህ ይጻፋል።',

      'mission.title': 'ተልዕኮና ራዕይ',
      'mission.lead': 'የምንሄድበትና የምንደርስበት።',
      'mission.note': 'ይህ ረቂቅ ጽሑፍ ነው፤ እባክዎ በሰንበት ት/ቤቱ ይፋዊ ተልዕኮና ራዕይ ይተኩት።',
      'mission.m.t': 'ተልዕኳችን',
      'mission.m.d': 'አባላትን በኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን አስተምህሮ ማስተማር፣ በመንፈሳዊ ሕይወት ማጽናትና ለአገልግሎት ማዘጋጀት።',
      'mission.v.t': 'ራዕያችን',
      'mission.v.d': 'በእምነት የጸኑ፣ በምግባር የተመሰገኑና ለቤተ ክርስቲያንና ለሀገር የሚጠቅሙ ትውልዶችን ማፍራት።',

      'departments.title': 'የሰንበት ት/ቤት ክፍሎች',
      'departments.lead': 'በተለያዩ ክፍሎች ተከፋፍለን እናገለግላለን።',
      'departments.note': 'ይህ ናሙና የክፍሎች ዝርዝር ነው። ትክክለኛዎቹን ክፍሎች በ js/content.js ፋይል ውስጥ ያስተካክሉ።',

      'lessons.title': 'የመጽሐፍ ቅዱስ ትምህርቶች',
      'lessons.lead': 'ለመንፈሳዊ ዕድገት የሚረዱ ትምህርቶች።',
      'lessons.scripture': 'ምንባብ',
      'lessons.note': 'ትምህርቶቹ በ js/content.js ፋይል ውስጥ ይጨመራሉ።',

      'articles.title': 'መንፈሳዊ ጽሑፎች',
      'articles.lead': 'ለማንበብና ለማሰላሰል የሚረዱ መንፈሳዊ ጽሑፎች።',
      'articles.by': 'ጸሐፊ',
      'articles.note': 'ጽሑፎቹ በ js/content.js ፋይል ውስጥ ይጨመራሉ።',

      'events.title': 'ዝግጅቶችና ፕሮግራሞች',
      'events.lead': 'መጪና ያለፉ የሰንበት ት/ቤት ዝግጅቶች።',
      'events.note': 'ዝግጅቶች በ js/content.js ፋይል ውስጥ ይጨመራሉ (በኋላ በአስተዳዳሪ ገጽ ይሆናል)።',

      'news.title': 'ዜናና ማስታወቂያ',
      'news.lead': 'የቅርብ ጊዜ ዜናዎችና ማስታወቂያዎች።',
      'news.note': 'ዜናዎች በ js/content.js ፋይል ውስጥ ይጨመራሉ (በኋላ በአስተዳዳሪ ገጽ ይሆናል)።',

      'teachers.title': 'መምህራንና አመራሮች',
      'teachers.lead': 'በትጋት የሚያገለግሉን መምህራንና አመራሮች።',
      'teachers.note': 'ትክክለኛዎቹን ስሞችና ኃላፊነቶች በ js/content.js ፋይል ውስጥ ይጨምሩ።',

      'gallery.title': 'የፎቶ ማህደር',
      'gallery.lead': 'የሰንበት ት/ቤታችን ትዝታዎች።',
      'gallery.note': 'ፎቶዎችን በ assets/gallery አቃፊ ውስጥ አስቀምጠው በ js/content.js ውስጥ ይጥቀሱ።',

      'videos.title': 'የቪዲዮ ማህደር',
      'videos.lead': 'ትምህርቶችና መዝሙሮች በቪዲዮ።',
      'videos.note': 'የዩቲዩብ ቪዲዮ መለያ ቁጥር በ js/content.js ውስጥ ይጨምሩ።',

      'register.title': 'የአባልነት ምዝገባ',
      'register.lead': 'የሰንበት ት/ቤታችን አባል ለመሆን ቅጹን ይሙሉ።',
      'register.required': 'ኮከብ (*) ያለባቸው መስኮች ግዴታ ናቸው።',
      'reg.fullName': 'ሙሉ ስም',
      'reg.phone': 'ስልክ ቁጥር',
      'reg.phone.hint': 'ለምሳሌ፡ 0911 23 45 67 ወይም +251 911 234 567',
      'reg.email': 'ኢሜይል',
      'reg.gender': 'ጾታ',
      'reg.age': 'የዕድሜ ክልል',
      'reg.church': 'ቤተ ክርስቲያን / ደብር',
      'reg.dept': 'የሚፈልጉት ክፍል',
      'reg.address': 'አድራሻ',
      'reg.reason': 'የመመዝገብ ምክንያት',
      'reg.reason.hint': 'ለምን አባል መሆን እንደፈለጉ በአጭሩ ይጻፉ (ቢያንስ 10 ፊደላት)።',
      'reg.optional': '(አማራጭ)',
      'reg.select': 'ይምረጡ',
      'reg.male': 'ወንድ',
      'reg.female': 'ሴት',
      'reg.age.child': 'ሕፃናት (ከ13 በታች)',
      'reg.age.teen': 'ታዳጊ (13–17)',
      'reg.age.youth': 'ወጣት (18–30)',
      'reg.age.adult': 'አዋቂ (31 እና ከዚያ በላይ)',
      'reg.dept.undecided': 'ገና አልወሰንኩም',
      'reg.consent': 'የሰጠሁት መረጃ ለሰንበት ት/ቤቱ አስተዳደር ብቻ እንዲያገለግል እስማማለሁ።',
      'reg.submit': 'ምዝገባውን ላክ',
      'reg.sending': 'በመላክ ላይ…',
      'reg.privacy': 'መረጃዎ በሚስጥር ይጠበቃል፤ በይፋ አይታይም።',
      'err.required': 'ይህ መስክ ግዴታ ነው።',
      'err.name': 'ሙሉ ስምዎን ያስገቡ (ቢያንስ 2 ፊደላት)።',
      'err.phone': 'ትክክለኛ ስልክ ቁጥር ያስገቡ።',
      'err.email': 'ትክክለኛ ኢሜይል ያስገቡ።',
      'err.reason': 'ምክንያትዎን ቢያንስ በ10 ፊደላት ይግለጹ።',
      'err.consent': 'ለመቀጠል መስማማት አለብዎት።',
      'msg.invalid': 'እባክዎ ከታች ያሉትን ስህተቶች ያስተካክሉና እንደገና ይሞክሩ።',
      'msg.success': 'ምዝገባዎ በተሳካ ሁኔታ ተልኳል። እናመሰግናለን! በቅርቡ እናገኝዎታለን።',
      'msg.duplicate': 'ይህ ስልክ ቁጥር ቀድሞ ተመዝግቧል።',
      'msg.already': 'ይህንን ምዝገባ ከዚህ መሣሪያ ቀድሞ ልከዋል።',
      'msg.rate': 'በጣም ብዙ ሙከራዎች ተደርገዋል። እባክዎ ጥቂት ቆይተው እንደገና ይሞክሩ።',
      'msg.network': 'ከአገልጋዩ ጋር መገናኘት አልተቻለም። ኢንተርኔትዎን ፈትሸው እንደገና ይሞክሩ።',
      'msg.server': 'ስህተት ተፈጥሯል። እባክዎ ቆይተው እንደገና ይሞክሩ።',
      'msg.notConnected': 'ቅጹ በትክክል ተሞልቷል፤ ነገር ግን የኋላ አገልጋይ (backend) ገና አልተገናኘም፤ ስለዚህ ምንም መረጃ አልተላከም።',

      'contact.title': 'ያግኙን',
      'contact.lead': 'ጥያቄ፣ አስተያየት ወይም የመተባበር ፍላጎት ካለዎት ያነጋግሩን።',
      'contact.phone': 'ስልክ',
      'contact.email': 'ኢሜይል',
      'contact.address': 'አድራሻ',
      'contact.hours': 'የአገልግሎት ሰዓት',
      'contact.telegram': 'ቴሌግራም',
      'contact.note': 'የእውቂያ መረጃዎች በ js/config.js ፋይል ውስጥ ይሞላሉ።',

      'footer.about': 'የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ሰንበት ት/ቤት።',
      'footer.links': 'ፈጣን ማገናኛዎች',
      'footer.contact': 'ያግኙን',
      'footer.privacy': 'የአባላት መረጃ በሚስጥር ይጠበቃል።',
      'footer.rights': 'መብቱ በሕግ የተጠበቀ ነው።',

      'notfound.title': 'ገጹ አልተገኘም',
      'notfound.text': 'የፈለጉት ገጽ የለም ወይም ተንቀሳቅሷል።',
      'notfound.btn': 'ወደ መነሻ ተመለስ'
    },

    en: {
      'brand.name': 'FRE HAYMANOT',
      'brand.sub': 'Sunday School',
      'brand.full': 'FRE HAYMANOT Sunday School',
      'skip': 'Skip to main content',

      'nav.home': 'Home',
      'nav.about': 'About Us',
      'nav.history': 'Our History',
      'nav.mission': 'Mission & Vision',
      'nav.teachers': 'Teachers & Leaders',
      'nav.departments': 'Departments',
      'nav.lessons': 'Bible Lessons',
      'nav.articles': 'Spiritual Articles',
      'nav.events': 'Events & Programs',
      'nav.news': 'News & Announcements',
      'nav.gallery': 'Photo Gallery',
      'nav.videos': 'Video Gallery',
      'nav.register': 'Join Us',
      'nav.contact': 'Contact',
      'nav.menu': 'Menu',
      'nav.primary': 'Main navigation',
      'nav.group.about': 'About',
      'nav.group.learn': 'Learn',
      'nav.group.media': 'Gallery',
      'lang.label': 'Language',

      'common.readMore': 'Read more',
      'common.viewAll': 'View all',
      'common.tba': 'Date to be announced',
      'common.placeTba': 'Place to be announced',
      'common.placeholder': 'Placeholder',
      'common.registerNow': 'Register now',
      'common.contactUs': 'Contact us',
      'common.home': 'Home',
      'common.nameTba': 'Name to be added',
      'common.roleTba': 'Role to be added',
      'common.authorTba': 'Author to be added',
      'common.tbd': 'To be added',
      'common.noJs': 'This website needs JavaScript to work properly.',

      'home.eyebrow': 'Ethiopian Orthodox Tewahedo Church',
      'home.title': 'Welcome to FRE HAYMANOT Sunday School.',
      'home.sub': 'A spiritual family growing in faith, strengthened by learning and united in service.',
      'home.cta1': 'Join us',
      'home.cta2': 'Learn about us',
      'home.about.title': 'About FRE HAYMANOT',
      'home.about.p': 'FRE HAYMANOT is a Sunday school of the Ethiopian Orthodox Tewahedo Church. We strive to be a spiritual family that builds up children, youth and adults in faith and good works.',
      'home.about.btn': 'More about us',
      'home.pillar1.t': 'Learning',
      'home.pillar1.d': 'We study the Bible and the teachings of the Church.',
      'home.pillar2.t': 'Prayer & Worship',
      'home.pillar2.d': 'We devote ourselves to prayer, hymns and worship.',
      'home.pillar3.t': 'Service',
      'home.pillar3.d': 'We serve our Church and our community with love.',
      'home.events.title': 'Upcoming Events',
      'home.events.sub': 'Follow the programs held at our Sunday School.',
      'home.news.title': 'Latest Announcements',
      'home.news.sub': 'News and important notices.',
      'home.lessons.title': 'Featured Bible Lessons',
      'home.lessons.sub': 'Lessons to help you grow spiritually.',
      'home.cta.title': 'Become a member of our Sunday School',
      'home.cta.text': 'Fill in the form. Your information is kept private and is never shown publicly.',
      'home.contact.title': 'Get in touch',
      'home.contact.sub': 'Questions or comments? We would love to hear from you.',

      'about.title': 'About Us',
      'about.lead': 'FRE HAYMANOT is a Sunday school of the Ethiopian Orthodox Tewahedo Church.',
      'about.who.title': 'Who we are',
      'about.who.p1': 'FRE HAYMANOT Sunday School nurtures its members in faith according to the teachings of the Ethiopian Orthodox Tewahedo Church.',
      'about.who.p2': 'Detailed information about our Sunday School (founding year, parish, number of members) will be added later with accurate facts.',
      'about.values.title': 'The values that guide us',
      'about.v1.t': 'Faith',
      'about.v1.d': 'Standing firm in the Orthodox Tewahedo faith.',
      'about.v2.t': 'Learning',
      'about.v2.d': 'Continually studying the Word of God.',
      'about.v3.t': 'Service',
      'about.v3.d': 'Serving the Church and others with dedication.',
      'about.v4.t': 'Unity',
      'about.v4.d': 'Living together in love and respect.',

      'history.title': 'Our History',
      'history.lead': 'The journey of our Sunday School.',
      'history.note': 'These are placeholder headings until the real history is supplied. Please replace the years and events with accurate information.',
      'history.t1.y': 'Year (to be added)',
      'history.t1.t': 'Founding of the Sunday School',
      'history.t1.d': 'How the Sunday School was founded will be written here.',
      'history.t2.y': 'Year (to be added)',
      'history.t2.t': 'Growth and service',
      'history.t2.d': 'Key milestones and developments will be written here.',
      'history.t3.y': 'Today',
      'history.t3.t': 'The journey continues',
      'history.t3.d': 'Where the Sunday School stands today and its plans for the future will be written here.',

      'mission.title': 'Our Mission & Vision',
      'mission.lead': 'Where we are heading and what we hope to become.',
      'mission.note': 'This is draft text. Please replace it with the official mission and vision of the Sunday School.',
      'mission.m.t': 'Our Mission',
      'mission.m.d': 'To teach members according to the doctrine of the Ethiopian Orthodox Tewahedo Church, strengthen them in spiritual life and prepare them for service.',
      'mission.v.t': 'Our Vision',
      'mission.v.d': 'To raise generations firm in faith, admired for good conduct and useful to the Church and the nation.',

      'departments.title': 'Sunday School Departments',
      'departments.lead': 'We serve through different departments.',
      'departments.note': 'This is a sample list of departments. Edit the real ones in js/content.js.',

      'lessons.title': 'Bible Lessons',
      'lessons.lead': 'Lessons that help you grow spiritually.',
      'lessons.scripture': 'Scripture',
      'lessons.note': 'Lessons are added in js/content.js.',

      'articles.title': 'Spiritual Articles',
      'articles.lead': 'Spiritual writings for reading and reflection.',
      'articles.by': 'Author',
      'articles.note': 'Articles are added in js/content.js.',

      'events.title': 'Events & Programs',
      'events.lead': 'Upcoming and past events of our Sunday School.',
      'events.note': 'Events are added in js/content.js (later via the admin dashboard).',

      'news.title': 'News & Announcements',
      'news.lead': 'The latest news and announcements.',
      'news.note': 'News items are added in js/content.js (later via the admin dashboard).',

      'teachers.title': 'Teachers & Leaders',
      'teachers.lead': 'The teachers and leaders who serve us faithfully.',
      'teachers.note': 'Add the real names and roles in js/content.js.',

      'gallery.title': 'Photo Gallery',
      'gallery.lead': 'Memories from our Sunday School.',
      'gallery.note': 'Put photos in the assets/gallery folder and reference them in js/content.js.',

      'videos.title': 'Video Gallery',
      'videos.lead': 'Lessons and hymns on video.',
      'videos.note': 'Add the YouTube video ID in js/content.js.',

      'register.title': 'Member Registration',
      'register.lead': 'Fill in the form to become a member of our Sunday School.',
      'register.required': 'Fields marked with * are required.',
      'reg.fullName': 'Full name',
      'reg.phone': 'Phone number',
      'reg.phone.hint': 'e.g. 0911 23 45 67 or +251 911 234 567',
      'reg.email': 'Email',
      'reg.gender': 'Gender',
      'reg.age': 'Age group',
      'reg.church': 'Church / Parish',
      'reg.dept': 'Department you are interested in',
      'reg.address': 'Address',
      'reg.reason': 'Reason for registering',
      'reg.reason.hint': 'Briefly tell us why you want to join (at least 10 characters).',
      'reg.optional': '(optional)',
      'reg.select': 'Select',
      'reg.male': 'Male',
      'reg.female': 'Female',
      'reg.age.child': 'Child (under 13)',
      'reg.age.teen': 'Teen (13–17)',
      'reg.age.youth': 'Youth (18–30)',
      'reg.age.adult': 'Adult (31 and over)',
      'reg.dept.undecided': 'Not decided yet',
      'reg.consent': 'I agree that the information I provide will be used only by the Sunday School administration.',
      'reg.submit': 'Submit registration',
      'reg.sending': 'Sending…',
      'reg.privacy': 'Your information is kept private and never shown publicly.',
      'err.required': 'This field is required.',
      'err.name': 'Enter your full name (at least 2 letters).',
      'err.phone': 'Enter a valid phone number.',
      'err.email': 'Enter a valid email address.',
      'err.reason': 'Please describe your reason in at least 10 characters.',
      'err.consent': 'You must agree to continue.',
      'msg.invalid': 'Please fix the errors below and try again.',
      'msg.success': 'Your registration was sent successfully. Thank you! We will contact you soon.',
      'msg.duplicate': 'This phone number is already registered.',
      'msg.already': 'You have already sent this registration from this device.',
      'msg.rate': 'Too many attempts. Please wait a little and try again.',
      'msg.network': 'Could not reach the server. Check your internet connection and try again.',
      'msg.server': 'Something went wrong. Please try again later.',
      'msg.notConnected': 'The form is filled in correctly, but the backend is not connected yet, so nothing was sent.',

      'contact.title': 'Contact Us',
      'contact.lead': 'Questions, comments or want to help? Get in touch.',
      'contact.phone': 'Phone',
      'contact.email': 'Email',
      'contact.address': 'Address',
      'contact.hours': 'Service times',
      'contact.telegram': 'Telegram',
      'contact.note': 'Contact details are filled in js/config.js.',

      'footer.about': 'A Sunday school of the Ethiopian Orthodox Tewahedo Church.',
      'footer.links': 'Quick links',
      'footer.contact': 'Contact',
      'footer.privacy': 'Member information is kept private.',
      'footer.rights': 'All rights reserved.',

      'notfound.title': 'Page not found',
      'notfound.text': 'The page you are looking for does not exist or has moved.',
      'notfound.btn': 'Back to home'
    }
  };

  const KEY = 'fh_lang';
  let lang = 'am';
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'am' || saved === 'en') lang = saved;
    else lang = (window.FH_CONFIG && window.FH_CONFIG.DEFAULT_LANG) || 'am';
  } catch (e) { /* storage blocked: keep default */ }

  function t(key) {
    return (dict[lang] && dict[lang][key]) || dict.en[key] || key;
  }

  /** Pick the right language from a {am, en} object. */
  function L(obj) {
    if (obj == null) return '';
    if (typeof obj === 'string') return obj;
    return obj[lang] || obj.en || obj.am || '';
  }

  function apply(root) {
    root = root || document;
    document.documentElement.lang = lang;
    root.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    root.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) { el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder)); });
    root.querySelectorAll('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    const page = document.body.dataset.page;
    if (page) {
      document.title = page === 'home' ? t('brand.full') : t('nav.' + page) + ' · ' + t('brand.full');
    }
    if (page === 'notfound') document.title = t('notfound.title') + ' · ' + t('brand.full');
  }

  function setLang(next) {
    if (next !== 'am' && next !== 'en') return;
    lang = next;
    try { localStorage.setItem(KEY, lang); } catch (e) { /* ignore */ }
    apply();
    document.dispatchEvent(new CustomEvent('fh:langchange', { detail: { lang: lang } }));
  }

  FH.i18n = { dict: dict, t: t, L: L, apply: apply, setLang: setLang, get lang() { return lang; } };
})();
