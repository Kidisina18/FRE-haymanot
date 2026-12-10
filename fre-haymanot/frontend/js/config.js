/* ==========================================================
   FRE HAYMANOT – site settings.  EDIT THIS FILE.
   Nothing secret ever goes in here (this file is public).
   ========================================================== */
window.FH_CONFIG = {
  // Phase 9: put your deployed backend address here, e.g.
  //   "https://fre-haymanot-api.onrender.com"
  // While this is empty the registration form only validates and
  // tells the visitor that the backend is not connected yet.
  API_BASE_URL: "",

  // Show small "placeholder" badges on content that still needs real
  // information. Set to false when the real content is in place.
  SHOW_PLACEHOLDER_NOTES: true,

  // "am" = Amharic (default), "en" = English
  DEFAULT_LANG: "am",

  // Contact details. Leave a value as "" until you have the real one;
  // the site will then show "To be added".
  CONTACT: {
    phone: "",
    email: "",
    address: { am: "", en: "" },
    serviceTimes: { am: "", en: "" },
    telegram: ""      // public channel/group link, e.g. "https://t.me/yourchannel"
  }
};
