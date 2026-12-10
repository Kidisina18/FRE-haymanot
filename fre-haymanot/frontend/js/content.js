/* ==========================================================
   FRE HAYMANOT – editable site content.
   Everything here is PLACEHOLDER until you replace it with real
   information.  Each text is { am: "…", en: "…" }.
   Items with  ph: true  show a small "Placeholder" badge.
   Remove  ph: true  (or set SHOW_PLACEHOLDER_NOTES to false in
   config.js) once the content is real.
   Dates use the format "YYYY-MM-DD" (Gregorian). Use null if the
   date is not known yet.
   ========================================================== */
window.FH = window.FH || {};
window.FH.content = {

  /* ----- Departments (also used in the registration form) -----
     SAMPLE LIST – replace with the real departments.            */
  departments: [
    { id: 'education', icon: 'book',  ph: true,
      name: { am: 'የትምህርት ክፍል', en: 'Education Department' },
      desc: { am: 'የክፍሉ መግለጫ እዚህ ይጻፋል።', en: 'Department description goes here.' } },
    { id: 'choir', icon: 'music', ph: true,
      name: { am: 'የመዘምራን ክፍል', en: 'Choir Department' },
      desc: { am: 'የክፍሉ መግለጫ እዚህ ይጻፋል።', en: 'Department description goes here.' } },
    { id: 'children', icon: 'smile', ph: true,
      name: { am: 'የሕፃናት ክፍል', en: "Children's Department" },
      desc: { am: 'የክፍሉ መግለጫ እዚህ ይጻፋል።', en: 'Department description goes here.' } },
    { id: 'youth', icon: 'users', ph: true,
      name: { am: 'የወጣቶች ክፍል', en: 'Youth Department' },
      desc: { am: 'የክፍሉ መግለጫ እዚህ ይጻፋል።', en: 'Department description goes here.' } },
    { id: 'charity', icon: 'heart', ph: true,
      name: { am: 'የበጎ አድራጎት ክፍል', en: 'Charity & Service Department' },
      desc: { am: 'የክፍሉ መግለጫ እዚህ ይጻፋል።', en: 'Department description goes here.' } },
    { id: 'media', icon: 'monitor', ph: true,
      name: { am: 'የሚዲያ ክፍል', en: 'Media Department' },
      desc: { am: 'የክፍሉ መግለጫ እዚህ ይጻፋል።', en: 'Department description goes here.' } }
  ],

  /* ----- Events ----- */
  events: [
    { date: null, ph: true,
      title: { am: 'የዝግጅት ርዕስ 1', en: 'Event title 1' },
      place: null,
      text: { am: 'የዝግጅቱ አጭር መግለጫ እዚህ ይጻፋል።', en: 'A short description of the event goes here.' } },
    { date: null, ph: true,
      title: { am: 'የዝግጅት ርዕስ 2', en: 'Event title 2' },
      place: null,
      text: { am: 'የዝግጅቱ አጭር መግለጫ እዚህ ይጻፋል።', en: 'A short description of the event goes here.' } },
    { date: null, ph: true,
      title: { am: 'የዝግጅት ርዕስ 3', en: 'Event title 3' },
      place: null,
      text: { am: 'የዝግጅቱ አጭር መግለጫ እዚህ ይጻፋል።', en: 'A short description of the event goes here.' } },
    { date: null, ph: true,
      title: { am: 'የዝግጅት ርዕስ 4', en: 'Event title 4' },
      place: null,
      text: { am: 'የዝግጅቱ አጭር መግለጫ እዚህ ይጻፋል።', en: 'A short description of the event goes here.' } }
  ],

  /* ----- News & announcements ----- */
  news: [
    { date: null, ph: true,
      title: { am: 'የማስታወቂያ ርዕስ 1', en: 'Announcement title 1' },
      text: { am: 'የማስታወቂያው ዝርዝር እዚህ ይጻፋል።', en: 'The announcement details go here.' } },
    { date: null, ph: true,
      title: { am: 'የማስታወቂያ ርዕስ 2', en: 'Announcement title 2' },
      text: { am: 'የማስታወቂያው ዝርዝር እዚህ ይጻፋል።', en: 'The announcement details go here.' } },
    { date: null, ph: true,
      title: { am: 'የማስታወቂያ ርዕስ 3', en: 'Announcement title 3' },
      text: { am: 'የማስታወቂያው ዝርዝር እዚህ ይጻፋል።', en: 'The announcement details go here.' } }
  ],

  /* ----- Bible lessons ----- */
  lessons: [
    { ph: true, scripture: null,
      title: { am: 'የትምህርት ርዕስ 1', en: 'Lesson title 1' },
      text: { am: 'የትምህርቱ አጭር መግለጫ እዚህ ይጻፋል።', en: 'A short summary of the lesson goes here.' } },
    { ph: true, scripture: null,
      title: { am: 'የትምህርት ርዕስ 2', en: 'Lesson title 2' },
      text: { am: 'የትምህርቱ አጭር መግለጫ እዚህ ይጻፋል።', en: 'A short summary of the lesson goes here.' } },
    { ph: true, scripture: null,
      title: { am: 'የትምህርት ርዕስ 3', en: 'Lesson title 3' },
      text: { am: 'የትምህርቱ አጭር መግለጫ እዚህ ይጻፋል።', en: 'A short summary of the lesson goes here.' } },
    { ph: true, scripture: null,
      title: { am: 'የትምህርት ርዕስ 4', en: 'Lesson title 4' },
      text: { am: 'የትምህርቱ አጭር መግለጫ እዚህ ይጻፋል።', en: 'A short summary of the lesson goes here.' } },
    { ph: true, scripture: null,
      title: { am: 'የትምህርት ርዕስ 5', en: 'Lesson title 5' },
      text: { am: 'የትምህርቱ አጭር መግለጫ እዚህ ይጻፋል።', en: 'A short summary of the lesson goes here.' } },
    { ph: true, scripture: null,
      title: { am: 'የትምህርት ርዕስ 6', en: 'Lesson title 6' },
      text: { am: 'የትምህርቱ አጭር መግለጫ እዚህ ይጻፋል።', en: 'A short summary of the lesson goes here.' } }
  ],

  /* ----- Spiritual articles ----- */
  articles: [
    { ph: true, author: null, date: null,
      title: { am: 'የጽሑፍ ርዕስ 1', en: 'Article title 1' },
      text: { am: 'የጽሑፉ አጭር መግለጫ እዚህ ይጻፋል።', en: 'A short summary of the article goes here.' } },
    { ph: true, author: null, date: null,
      title: { am: 'የጽሑፍ ርዕስ 2', en: 'Article title 2' },
      text: { am: 'የጽሑፉ አጭር መግለጫ እዚህ ይጻፋል።', en: 'A short summary of the article goes here.' } },
    { ph: true, author: null, date: null,
      title: { am: 'የጽሑፍ ርዕስ 3', en: 'Article title 3' },
      text: { am: 'የጽሑፉ አጭር መግለጫ እዚህ ይጻፋል።', en: 'A short summary of the article goes here.' } }
  ],

  /* ----- Teachers & leaders ----- */
  teachers: [
    { ph: true, name: null, role: null },
    { ph: true, name: null, role: null },
    { ph: true, name: null, role: null },
    { ph: true, name: null, role: null }
  ],

  /* ----- Photo gallery -----
     Add real photos like:
     { src: 'assets/gallery/photo1.jpg', alt: { am: '…', en: '…' } }   */
  gallery: [
    { src: null, alt: { am: 'ፎቶ 1 (ጊዜያዊ)', en: 'Photo 1 (placeholder)' } },
    { src: null, alt: { am: 'ፎቶ 2 (ጊዜያዊ)', en: 'Photo 2 (placeholder)' } },
    { src: null, alt: { am: 'ፎቶ 3 (ጊዜያዊ)', en: 'Photo 3 (placeholder)' } },
    { src: null, alt: { am: 'ፎቶ 4 (ጊዜያዊ)', en: 'Photo 4 (placeholder)' } },
    { src: null, alt: { am: 'ፎቶ 5 (ጊዜያዊ)', en: 'Photo 5 (placeholder)' } },
    { src: null, alt: { am: 'ፎቶ 6 (ጊዜያዊ)', en: 'Photo 6 (placeholder)' } }
  ],

  /* ----- Video gallery -----
     youtubeId is the part after  watch?v=  in a YouTube link.      */
  videos: [
    { youtubeId: null, title: { am: 'የቪዲዮ ርዕስ 1 (ጊዜያዊ)', en: 'Video title 1 (placeholder)' } },
    { youtubeId: null, title: { am: 'የቪዲዮ ርዕስ 2 (ጊዜያዊ)', en: 'Video title 2 (placeholder)' } },
    { youtubeId: null, title: { am: 'የቪዲዮ ርዕስ 3 (ጊዜያዊ)', en: 'Video title 3 (placeholder)' } }
  ]
};
