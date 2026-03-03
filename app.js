const { useState, useRef, useEffect } = React;

/* ═══════════════════════════════════
   ICONS
═══════════════════════════════════ */
const P = {
  home:"M3 9.5L12 3l9 6.5V20h-5.5v-5.5h-7V20H3z",
  apply:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01m-.01 4h.01",
  connect:"M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0",
  post:"M12 5v14M5 12h14",
  board:"M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7",
  user:"M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 7a4 4 0 100 8 4 4 0 000-8z",
  bell:"M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0",
  search:"M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z",
  close:"M18 6L6 18M6 6l12 12",
  lock:"M19 11H5v11h14zM7 11V7a5 5 0 0110 0v4",
  key:"M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-3a1 1 0 01.293-.707l6.95-6.95A6 6 0 1121 9z",
  clock:"M12 22a10 10 0 100-20 10 10 0 000 20zM12 6v6l4 2",
  pin:"M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z",
  money:"M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6",
  people:"M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 7a4 4 0 100 8 4 4 0 000-8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.74",
  chat:"M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z",
  send:"M22 2L11 13M22 2l-7 19-4-8-8-4 19-7z",
  check:"M20 6L9 17l-5-5",
  star:"M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z",
  warn:"M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4M12 17h.01",
  logout:"M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9",
  sun:"M12 17a5 5 0 100-10 5 5 0 000 10zM12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42",
  moon:"M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z",
  back:"M19 12H5M12 5l-7 7 7 7",
  menu:"M3 12h18M3 6h18M3 18h18",
  eye:"M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 9a3 3 0 100 6 3 3 0 000-6z",
  tool:"M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z",
  bolt:"M13 2L3 14h9l-1 8 10-12h-9l1-8z",
  truck:"M1 3h15v13H1zM16 8h4l3 3v5h-7V8zM5.5 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM18.5 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3z",
  brush:"M18 3a3 3 0 00-3 3 16 16 0 01-3 7 16 16 0 01-7 3 3 3 0 103 3 16 16 0 017-3 16 16 0 003-7 3 3 0 003-3V3z",
  bag:"M20 7H4a2 2 0 00-2 2v11a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2zM16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2",
  camera:"M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2zM12 17a4 4 0 100-8 4 4 0 000 8z",
  settings:"M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z",
  bookmark:"M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z",
  shield:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  trending:"M23 6l-9.5 9.5-5-5L1 18M17 6h6v6",
  chevron:"M9 18l6-6-6-6",
  info:"M12 22a10 10 0 100-20 10 10 0 000 20zM12 8h.01M11 12h1v4h1",
  filter:"M22 3H2l8 9.46V19l4 2V12.46z",
  sliders:"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
  profile:"M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 3a4 4 0 100 8 4 4 0 000-8z",
  edit:"M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z",
  phone:"M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z",
  mic:"M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3zM19 10v2a7 7 0 01-14 0v-2M12 19v4M8 23h8",
  locate:"M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z",
  gps:"M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
  image:"M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zM8.5 10a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM21 15l-5-5L5 21",
};

function I({ n, s=20, c="currentColor", w=1.75, style={} }) {
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" style={{ display:"block", flexShrink:0, ...style }}>
      <path d={P[n]||P.bag}/>
    </svg>
  );
}

/* ═══════════════════════════════════
   COLORS
   Light: Pure white bg, indigo accents
   Dark: Deep navy-indigo glass
   Filter/Apply sections: Always dark-style in BOTH themes
═══════════════════════════════════ */
const ACC  = "#6366F1";
const ACC2 = "#4F46E5";
const ACC3 = "#818CF8";
const GRN  = "#10B981";
const RED  = "#EF4444";
const ORG  = "#F59E0B";

const TH = {
  light: {
    bg:       "#FFFFFF",
    bgPage:   "#F5F5FF",
    card:     "#FFFFFF",
    cardBdr:  "rgba(99,102,241,0.14)",
    sub:      "#F0F0FF",
    hdr:      `linear-gradient(135deg, #3730A3 0%, #4F46E5 55%, ${ACC} 100%)`,
    navBg:    "#FFFFFF",
    navBdr:   "rgba(99,102,241,0.12)",
    navOff:   "#9CA3AF",
    navOn:    ACC,
    t1:       "#111827",
    t2:       "#374151",
    tm:       "#9CA3AF",
    acc:      ACC,
    acd:      ACC2,
    acl:      "#EDEDFF",
    act:      ACC2,
    bdr:      "rgba(99,102,241,0.15)",
    bdrl:     "rgba(99,102,241,0.08)",
    ok:       GRN,  okBg:   "#ECFDF5",
    err:      RED,  errBg:  "#FEF2F2",
    warn:     ORG,  warnBg: "#FFFBEB",
    modal:    "#FFFFFF",
    sh:       "rgba(99,102,241,0.09)",
    drawer:   "#FFFFFF",
    inp:      "#FFFFFF",
    blur:     "blur(0px)",
    isDark:   false,
    // These stay dark in BOTH themes — intentional dark-on-light contrast sections
    filterBg:   "#1E1B4B",
    filterCard: "rgba(255,255,255,0.08)",
    filterBdr:  "rgba(255,255,255,0.14)",
    filterText: "#FFFFFF",
    filterSub:  "rgba(255,255,255,0.55)",
    applyBg:    "#0F0E28",
    applyCard:  "rgba(255,255,255,0.06)",
    applyBdr:   "rgba(255,255,255,0.12)",
    applyText:  "#FFFFFF",
    applyMuted: "rgba(255,255,255,0.50)",
  },
  dark: {
    bg:       "#08071A",
    bgPage:   "#08071A",
    card:     "rgba(255,255,255,0.055)",
    cardBdr:  "rgba(255,255,255,0.10)",
    sub:      "rgba(255,255,255,0.04)",
    hdr:      `linear-gradient(135deg, #1E1B4B 0%, #3730A3 55%, ${ACC} 100%)`,
    navBg:    "rgba(8,7,26,0.96)",
    navBdr:   "rgba(99,102,241,0.22)",
    navOff:   "rgba(156,163,175,0.50)",
    navOn:    ACC3,
    t1:       "#F0EEFF",
    t2:       "#C4B5FD",
    tm:       "rgba(196,181,253,0.55)",
    acc:      ACC3,
    acd:      ACC,
    acl:      "rgba(129,140,248,0.15)",
    act:      "#C4B5FD",
    bdr:      "rgba(255,255,255,0.10)",
    bdrl:     "rgba(255,255,255,0.06)",
    ok:       "#34D399", okBg:   "rgba(52,211,153,0.12)",
    err:      "#F87171", errBg:  "rgba(248,113,113,0.12)",
    warn:     "#FCD34D", warnBg: "rgba(252,211,77,0.10)",
    modal:    "rgba(10,9,30,0.97)",
    sh:       "rgba(0,0,0,0.35)",
    drawer:   "rgba(8,7,26,0.98)",
    inp:      "rgba(255,255,255,0.06)",
    blur:     "blur(20px)",
    isDark:   true,
    filterBg:   "#1E1B4B",
    filterCard: "rgba(255,255,255,0.08)",
    filterBdr:  "rgba(255,255,255,0.14)",
    filterText: "#FFFFFF",
    filterSub:  "rgba(255,255,255,0.55)",
    applyBg:    "#0F0E28",
    applyCard:  "rgba(255,255,255,0.06)",
    applyBdr:   "rgba(255,255,255,0.12)",
    applyText:  "#FFFFFF",
    applyMuted: "rgba(255,255,255,0.50)",
  },
};

/* ═══════════════════════════════════
   CATEGORIES
═══════════════════════════════════ */
const CATS = [
  { id:"all",          label:"All",          labelHi:"सभी",       icon:"bag" },
  { id:"construction", label:"Construction", labelHi:"निर्माण",   icon:"tool" },
  { id:"plumbing",     label:"Plumbing",     labelHi:"प्लंबिंग",  icon:"tool" },
  { id:"electrical",   label:"Electrical",   labelHi:"बिजली",     icon:"bolt" },
  { id:"painting",     label:"Painting",     labelHi:"पेंटिंग",   icon:"brush" },
  { id:"driving",      label:"Driving",      labelHi:"ड्राइविंग", icon:"truck" },
  { id:"carpentry",    label:"Carpentry",    labelHi:"बढ़ईगिरी",  icon:"tool" },
  { id:"cleaning",     label:"Cleaning",     labelHi:"सफाई",      icon:"tool" },
  { id:"security",     label:"Security",     labelHi:"सुरक्षा",   icon:"shield" },
  { id:"welding",      label:"Welding",      labelHi:"वेल्डिंग",  icon:"bolt" },
  { id:"gardening",    label:"Gardening",    labelHi:"बागबानी",   icon:"tool" },
];
const CAT_MAP = Object.fromEntries(CATS.map(c=>[c.id,c]));

const FILTER_DEFS = [
  { key:"wage",    label:"Wage Range",    icon:"money",   options:["Under ₹600","₹600–₹750","₹750–₹900","Above ₹900"] },
  { key:"time",    label:"Timing",        icon:"clock",   options:["Today","Tomorrow","Day After","Morning","Evening"] },
  { key:"dist",    label:"Distance",      icon:"pin",     options:["Under 2 km","2–5 km","5–10 km","Any Distance"] },
  { key:"slots",   label:"Slots Left",    icon:"people",  options:["1 Worker","2 Workers","3+ Workers"] },
  { key:"rating",  label:"Contractor",    icon:"star",    options:["4.8+ Rating","4.5+ Rating","4.0+ Rating"] },
  { key:"urgent",  label:"Urgent Only",   icon:"bolt",    options:["Urgent Jobs"] },
  { key:"exp",     label:"Experience",    icon:"bag",     options:["Fresher OK","1+ Year","3+ Years","5+ Years"] },
  { key:"tools",   label:"Tools Provided",icon:"tool",    options:["Tools Provided","Own Tools","Both"] },
];

/* ═══════════════════════════════════
   TRANSLATIONS
═══════════════════════════════════ */
const TR = {
  en: {
    app:"Helpoo", tag:"Find Work. Hire Right.",
    login:"Login", signup:"Sign Up", phone:"Phone Number", pass:"Password", name:"Full Name",
    role:"Select Role", laborer:"Laborer", contractor:"Contractor",
    cont:"Continue", hasAcc:"Already have an account?", noAcc:"New here?",
    home:"Home", apply:"Apply", connect:"Connect", post:"Post", dashboard:"Dashboard",
    feed:"Find Work", myApps:"My Applications", noJobs:"No jobs available nearby",
    search:"Search jobs, skills, location...",
    urgent:"URGENT", perDay:"/day",
    warnTitle:"Before You Apply",
    warnText:"Only apply if you can arrive on time. Missing a job = no-show. 5 no-shows = permanent ban.",
    warnOk:"I Understand — Apply Now", warnNo:"Cancel",
    otpLocked:"OTP available 2 hours before reporting time",
    otpAt:"Available from", otpDesc:"Show this code to contractor on arrival",
    otpEnter:"Enter 6-digit OTP", otpVerify:"Verify Arrival",
    otpOk:"Worker verified and marked present", otpFail:"Incorrect OTP. Try again.",
    noshows:"No-shows", banned:"Account suspended.",
    out:"Sign Out", applied:"Applied", accepted:"Accepted", rejected:"Declined", verified:"Verified",
    accept:"Accept", decline:"Decline", applicants:"Applicants",
    noApps:"No applications yet", posted:"Job posted!",
    jTitle:"Job Title", jDesc:"Description", jLoc:"Location",
    jDate:"Reporting Date & Time", jWage:"Daily Wage (₹)", jSlots:"Workers Needed",
    jPost:"Post Job",
    rate:"Rate Worker", rateTitle:"Rate this Worker", rateSubmit:"Submit Rating",
    msg:"Message", msgPh:"Type your message...", back:"Back", viewDetail:"View Details",
    connectTitle:"Connect", connectDesc:"Contractors invite you to join their jobs",
    noConnect:"No invites yet", inviteFrom:"Invite from",
    drawerProfile:"My Profile", drawerEdit:"Edit Profile", drawerPhoto:"Update Photo",
    drawerSaved:"Saved Jobs", drawerDisplay:"Display Preferences", drawerHelp:"Help & Support",
    drawerSettings:"Settings", drawerVersion:"Version", drawerLogout:"Sign Out",
    notif:"Notifications", myJobs:"My Jobs", seeAll:"See all",
    savedJobs:"Saved Jobs", noSaved:"No saved jobs yet",
  },
  hi:{
    app:"हेल्पू", tag:"काम ढूंढें। सही मजदूर रखें।",
    login:"लॉगिन", signup:"साइन अप", phone:"फोन नंबर", pass:"पासवर्ड", name:"पूरा नाम",
    role:"भूमिका चुनें", laborer:"मजदूर", contractor:"ठेकेदार",
    cont:"जारी रखें", hasAcc:"खाता है?", noAcc:"नए हैं?",
    home:"होम", apply:"मेरे काम", connect:"कनेक्ट", post:"पोस्ट", dashboard:"डैशबोर्ड",
    feed:"काम ढूंढें", myApps:"मेरे आवेदन", noJobs:"पास में काम नहीं",
    search:"काम, स्किल, स्थान खोजें...",
    urgent:"जरूरी", perDay:"/दिन",
    warnTitle:"आवेदन से पहले",
    warnText:"केवल तभी आवेदन करें जब समय पर पहुंच सकें। 5 अनुपस्थिति = खाता बंद।",
    warnOk:"समझ गया — आवेदन करें", warnNo:"रद्द करें",
    otpLocked:"OTP रिपोर्टिंग से 2 घंटे पहले दिखेगा",
    otpAt:"उपलब्ध होगा", otpDesc:"पहुंचने पर यह कोड दिखाएं",
    otpEnter:"6 अंकों का OTP दर्ज करें", otpVerify:"पुष्टि करें",
    otpOk:"मजदूर सत्यापित हो गया", otpFail:"गलत OTP।",
    noshows:"अनुपस्थिति", banned:"खाता निलंबित।",
    out:"साइन आउट", applied:"आवेदित", accepted:"स्वीकृत", rejected:"अस्वीकृत", verified:"सत्यापित",
    accept:"स्वीकार", decline:"अस्वीकार", applicants:"आवेदक",
    noApps:"कोई आवेदन नहीं", posted:"काम पोस्ट हो गया!",
    jTitle:"काम का नाम", jDesc:"विवरण", jLoc:"स्थान",
    jDate:"रिपोर्टिंग समय", jWage:"मजदूरी (₹)", jSlots:"मजदूर",
    jPost:"पोस्ट करें",
    rate:"रेटिंग", rateTitle:"रेटिंग दें", rateSubmit:"सबमिट",
    msg:"संदेश", msgPh:"संदेश लिखें...", back:"वापस", viewDetail:"विवरण देखें",
    connectTitle:"कनेक्ट", connectDesc:"ठेकेदार आपको काम पर बुला रहे हैं",
    noConnect:"कोई निमंत्रण नहीं", inviteFrom:"निमंत्रण",
    drawerProfile:"मेरी प्रोफाइल", drawerEdit:"प्रोफाइल संपादित करें", drawerPhoto:"फोटो अपडेट",
    drawerSaved:"सेव्ड काम", drawerDisplay:"डिस्प्ले सेटिंग", drawerHelp:"सहायता",
    drawerSettings:"सेटिंग", drawerVersion:"वर्शन", drawerLogout:"साइन आउट",
    notif:"सूचनाएं", myJobs:"मेरे काम", seeAll:"सभी देखें",
    savedJobs:"सेव्ड काम", noSaved:"कोई सेव्ड काम नहीं",
  },
};

function otpStatus(dateStr) {
  if (!dateStr) return { unlocked:false, unlockAt:"" };
  const now = new Date();
  const m = dateStr.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!m) return { unlocked:false, unlockAt:"" };
  let h=parseInt(m[1]), mn=parseInt(m[2]);
  if (m[3].toUpperCase()==="PM"&&h!==12) h+=12;
  if (m[3].toUpperCase()==="AM"&&h===12) h=0;
  const report=new Date(now);
  if (dateStr.toLowerCase().includes("tomorrow")) report.setDate(report.getDate()+1);
  else if (dateStr.toLowerCase().includes("day after")) report.setDate(report.getDate()+2);
  report.setHours(h,mn,0,0);
  const unlock=new Date(report.getTime()-2*3600000);
  const uh=unlock.getHours(), um=unlock.getMinutes().toString().padStart(2,"0");
  const uap=uh>=12?"PM":"AM";
  const pfx=dateStr.toLowerCase().includes("tomorrow")?"Tomorrow ":dateStr.toLowerCase().includes("day after")?"Day after ":"Today ";
  return { unlocked:now>=unlock, unlockAt:`${pfx}${uh%12||12}:${um} ${uap}` };
}
const genOTP = ()=>Math.floor(100000+Math.random()*900000).toString();

const LOCS=["Andheri West","Bandra","Powai","Thane","BKC","Kurla","Malad","Goregaon","Kandivali","Borivali","Dadar","Chembur","Mulund","Vikhroli","Ghatkopar","Santacruz","Jogeshwari","Khar","Vile Parle","Sion"];
const CNAMES=["Ramesh Builders","HomeFix Co.","City Construct","Metro Works","Urban Infra","Buildfast Pvt","RapidFix","SkyBuild","Foundation Co.","QuickWork"];
const TIMES=["Today, 6:00 AM","Today, 7:00 AM","Today, 8:00 AM","Today, 9:00 AM","Tomorrow, 6:00 AM","Tomorrow, 7:00 AM","Tomorrow, 8:00 AM","Tomorrow, 9:00 AM","Tomorrow, 10:00 AM","Day after, 7:00 AM"];
const WAGES={construction:[600,650,700,750,800],plumbing:[750,800,850,900],electrical:[800,850,900,950],painting:[650,700,750],driving:[700,750,800,850],carpentry:[700,750,800],cleaning:[500,550,600],security:[600,650,700],welding:[800,850,900],gardening:[500,550,600]};
const JOB_TITLES={
  construction:["Site Supervisor","Mason","Formwork Carpenter","Bar Bender","Concrete Worker"],
  plumbing:["Senior Plumber","Pipe Fitter","Drainage Worker","Sanitary Fitter","Water Line Technician"],
  electrical:["Electrician","Wiring Technician","Panel Installer","Lighting Fitter","Cable Layer"],
  painting:["Interior Painter","Exterior Painter","Spray Painter","Texture Artist","Wall Finisher"],
  driving:["Truck Driver","Tractor Operator","Transit Driver","Loader Driver","Forklift Operator"],
  carpentry:["Senior Carpenter","Furniture Maker","Door Frame Fitter","Wood Polisher","Cabinet Maker"],
  cleaning:["Site Cleaner","Housekeeping Staff","Industrial Cleaner","Pest Control Worker","Deep Cleaner"],
  security:["Security Guard","Night Watchman","Access Control","CCTV Operator","Gate Keeper"],
  welding:["MIG Welder","ARC Welder","TIG Welder","Structural Welder","Pipeline Welder"],
  gardening:["Landscape Worker","Gardener","Tree Trimmer","Garden Maintenance","Horticulture Helper"],
};
const JOB_DESCS={
  construction:"Structural construction work at residential/commercial site. Safety gear provided. Must have prior experience.",
  plumbing:"Plumbing work at residential/commercial site. Tools available. Must have prior experience.",
  electrical:"Electrical installation and maintenance. Valid licence required for senior roles.",
  painting:"Interior or exterior painting assignment. Materials provided. Punctual workers needed.",
  driving:"Vehicle operation for transport. Valid licence mandatory. Experience required.",
  carpentry:"Furniture and woodwork installation. Hand tools and power tools experience needed.",
  cleaning:"Cleaning and housekeeping duties. Reliable, hygienic work practices required.",
  security:"Guard duty at residential or commercial premises. Uniform provided. Night shifts available.",
  welding:"Fabrication at industrial site. Experience with MIG/ARC welding preferred.",
  gardening:"Garden maintenance and landscaping. Physical fitness and outdoor work tolerance needed.",
};

function makeJobs() {
  const catIds=CATS.filter(c=>c.id!=="all").map(c=>c.id);
  return Array.from({length:100},(_,i)=>{
    const cat=catIds[i%catIds.length];
    const wageArr=WAGES[cat]||[600];
    return {
      id:i+1, title:JOB_TITLES[cat][i%JOB_TITLES[cat].length],
      desc:JOB_DESCS[cat],
      location:LOCS[i%LOCS.length], wage:wageArr[i%wageArr.length],
      workers:(i%3)+1, date:TIMES[i%TIMES.length], category:cat,
      urgent:i%7===0, cId:`c${(i%3)+1}`,
      cName:CNAMES[i%CNAMES.length], cRating:parseFloat((4.0+(i%10)*0.1).toFixed(1)),
      applications:[], slots:(i%3)+1, dist:parseFloat((0.5+(i%20)*0.4).toFixed(1)),
    };
  });
}

const MOCK_INVITES=[
  /* ── Pending ── */
  {id:"inv1",cName:"Ramesh Builders",cRating:4.8,jobTitle:"Senior Mason",location:"Andheri West, Mumbai",wage:750,date:"Tomorrow, 7:00 AM",category:"construction",status:"pending",otp:genOTP(),slots:3,msg:"We need 3 experienced masons for a residential project. Long-term work available for the right candidate."},
  {id:"inv2",cName:"Metro Electricals",cRating:4.5,jobTitle:"Certified Electrician",location:"Bandra East, Mumbai",wage:950,date:"Today, 8:00 AM",category:"electrical",status:"pending",otp:genOTP(),slots:1,msg:"Urgent requirement for a commercial complex. 1-day work, cash payment same day."},
  {id:"inv3",cName:"HomeFix Co.",cRating:4.6,jobTitle:"Interior Painter",location:"Powai, Mumbai",wage:700,date:"Tomorrow, 9:00 AM",category:"painting",status:"pending",otp:genOTP(),slots:2,msg:"Full 3BHK apartment repaint. 2-3 day job, full payment at end of each day."},
  {id:"inv6",cName:"SkyHigh Constructions",cRating:4.7,jobTitle:"Steel Fixer",location:"Malad West, Mumbai",wage:850,date:"Day after tomorrow, 6:30 AM",category:"construction",status:"pending",otp:genOTP(),slots:4,msg:"High-rise project ongoing. Need skilled steel fixers for slab work. Long-term contract for good workers."},
  {id:"inv7",cName:"AquaPlumb Services",cRating:4.3,jobTitle:"Plumber",location:"Thane West",wage:800,date:"Tomorrow, 8:00 AM",category:"plumbing",status:"pending",otp:genOTP(),slots:2,msg:"New society water line fitting. Tools and materials provided. Lunch included."},
  {id:"inv8",cName:"GreenScape Pvt.",cRating:4.4,jobTitle:"Landscaping Helper",location:"Navi Mumbai",wage:550,date:"This Saturday, 7:00 AM",category:"general",status:"pending",otp:genOTP(),slots:6,msg:"Garden landscaping for a large residential complex. Weekend work, overtime pay available."},
  /* ── Accepted ── */
  {id:"inv4",cName:"BuildRight Pvt.",cRating:4.9,jobTitle:"Plumbing Helper",location:"Goregaon West",wage:600,date:"Today, 10:00 AM",category:"plumbing",status:"accepted",otp:genOTP(),slots:2,msg:"Bathroom renovation project. Bring your own tools if possible."},
  /* ── Declined ── */
  {id:"inv5",cName:"QuickFix Services",cRating:3.9,jobTitle:"General Helper",location:"Dharavi, Mumbai",wage:450,date:"Yesterday, 6:00 AM",category:"general",status:"declined",otp:genOTP(),slots:5,msg:"Daily helper needed for warehouse packing."},
];

const NOTIFS=[
  {en:"New construction job posted near Andheri",hi:"अंधेरी में नया निर्माण काम",time:"2 min ago",unread:true},
  {en:"Your application was accepted by Metro Works",hi:"आवेदन स्वीकृत हुआ",time:"1 hr ago",unread:true},
  {en:"You received a 5-star rating from Ramesh Builders",hi:"5 स्टार मिले",time:"Yesterday",unread:false},
  {en:"HomeFix Co. posted 3 new jobs near you",hi:"3 नए काम पोस्ट हुए",time:"2 days ago",unread:false},
];

function mkCSS(th) {
  return {
    inp: {width:"100%",padding:"13px 16px",border:`1.5px solid ${th.bdr}`,borderRadius:14,fontSize:15,color:th.t1,background:th.inp,fontFamily:"inherit",outline:"none",boxSizing:"border-box"},
    lbl: {display:"block",fontSize:12,fontWeight:700,color:th.tm,marginBottom:7,textTransform:"uppercase",letterSpacing:0.6},
    btn: {width:"100%",padding:"15px",background:`linear-gradient(135deg,${ACC2},${ACC})`,color:"#fff",border:"none",borderRadius:16,fontSize:15,fontWeight:700,cursor:"pointer",fontFamily:"inherit",boxShadow:`0 6px 24px rgba(99,102,241,0.35)`},
  };
}

/* ══════════════════════════════════════════
   ROOT APP
══════════════════════════════════════════ */
/* ══════════════════════════════════════════
   SUPABASE BACKEND CLIENT
   Replace SUPABASE_URL + SUPABASE_ANON_KEY with your project values from
   https://app.supabase.com → Project Settings → API
   SQL to run in Supabase SQL editor is in README at bottom of this file.
══════════════════════════════════════════ */
const SUPABASE_URL  = "https://your-project.supabase.co";
const SUPABASE_ANON = "your-anon-key-here";

/* Minimal Supabase REST wrapper — no npm package needed */
const sb = {
  _h: (tok) => ({
    "Content-Type": "application/json",
    "apikey": SUPABASE_ANON,
    "Authorization": `Bearer ${tok || SUPABASE_ANON}`,
    "Prefer": "return=representation",
  }),

  /* ── Auth ── */
  async signUp(email, pass) {
    const r = await fetch(`${SUPABASE_URL}/auth/v1/signup`, {
      method:"POST", headers:{"Content-Type":"application/json","apikey":SUPABASE_ANON},
      body: JSON.stringify({email, password:pass}),
    });
    return r.json();
  },
  async signIn(email, pass) {
    const r = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
      method:"POST", headers:{"Content-Type":"application/json","apikey":SUPABASE_ANON},
      body: JSON.stringify({email, password:pass}),
    });
    return r.json();
  },
  async signOut(tok) {
    await fetch(`${SUPABASE_URL}/auth/v1/logout`, {
      method:"POST", headers:this._h(tok),
    });
  },

  /* ── Table CRUD ── */
  async get(table, query="", tok) {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${query}`, {
      headers: this._h(tok),
    });
    return r.json();
  },
  async insert(table, body, tok) {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
      method:"POST", headers:this._h(tok),
      body: JSON.stringify(body),
    });
    return r.json();
  },
  async update(table, query, body, tok) {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${query}`, {
      method:"PATCH", headers:{...this._h(tok), "Prefer":"return=representation"},
      body: JSON.stringify(body),
    });
    return r.json();
  },
  async del(table, query, tok) {
    await fetch(`${SUPABASE_URL}/rest/v1/${table}?${query}`, {
      method:"DELETE", headers:this._h(tok),
    });
  },
  async rpc(fn, body, tok) {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fn}`, {
      method:"POST", headers:this._h(tok),
      body: JSON.stringify(body),
    });
    return r.json();
  },
};

/* ── Detect if we have a real Supabase config ── */
const HAS_BACKEND = SUPABASE_URL !== "https://your-project.supabase.co";

/* ── LocalStorage persistence layer (works offline + as demo) ── */
const LS = {
  get: (k, def) => { try { const v=localStorage.getItem(k); return v?JSON.parse(v):def; } catch { return def; } },
  set: (k, v)  => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  del: (k)     => { try { localStorage.removeItem(k); } catch {} },
};

/* ── Persistent app state keys ── */
const LS_USER     = "helpoo_user";
const LS_DARK     = "helpoo_dark";
const LS_LANG     = "helpoo_lang";
const LS_JOBS     = "helpoo_jobs";
const LS_INVITES  = "helpoo_invites_v3";  // bump version to bust stale cache
const LS_SAVED    = "helpoo_saved";
const LS_LOCATION = "helpoo_location";
const LS_NOTIFS   = "helpoo_notifs";

function App() {
  /* ── Restore persisted state ── */
  const [scr,setScr]   = useState(()=>{
    const u=LS.get(LS_USER,null);
    if(u){ return u.locationSet?"main":"location"; }
    return "splash";
  });
  const [lang,setLangS]  = useState(()=>LS.get(LS_LANG,"en"));
  const [dark,setDarkS]  = useState(()=>LS.get(LS_DARK,false));
  const [user,setUserS]  = useState(()=>LS.get(LS_USER,null));
  const [userLocation,setUserLocationS] = useState(()=>LS.get(LS_LOCATION,null));
  const [jobs,setJobsS]  = useState(()=>LS.get(LS_JOBS,null)||makeJobs());
  const [invites,setInvitesS] = useState(()=>LS.get(LS_INVITES,null)||MOCK_INVITES);
  const [savedJobs,setSavedJobsS] = useState(()=>LS.get(LS_SAVED,[]));
  const [notifN,setNotifN] = useState(()=>LS.get(LS_NOTIFS,2));

  const [modal,setModal]   = useState(null);
  const [toast,setToast]   = useState(null);
  const [tab,setTab]       = useState("home");
  const [sub,setSub]       = useState(null);
  const [hist,setHist]     = useState([]);
  const [drawer,setDrawer] = useState(false);
  const [loading,setLoading] = useState(false);
  const [token,setToken]   = useState(()=>LS.get("helpoo_tok",null));

  /* ── Persisted setters ── */
  const setLang  = v => { setLangS(v);  LS.set(LS_LANG,v); };
  const setDark  = v => { setDarkS(typeof v==="function"?v(dark):v); LS.set(LS_DARK,typeof v==="function"?v(dark):v); };
  const setUser  = v => {
    const next = typeof v==="function"?v(user):v;
    setUserS(next);
    if(next) LS.set(LS_USER,next); else LS.del(LS_USER);
  };
  const setUserLocation = v => { setUserLocationS(v); LS.set(LS_LOCATION,v); };
  const setJobs  = v => { setJobsS(p=>{ const next=typeof v==="function"?v(p):v; LS.set(LS_JOBS,next); return next; }); };
  const setInvites = v => { setInvitesS(p=>{ const next=typeof v==="function"?v(p):v; LS.set(LS_INVITES,next); return next; }); };
  const setSavedJobs = v => { setSavedJobsS(p=>{ const next=typeof v==="function"?v(p):v; LS.set(LS_SAVED,next); return next; }); };

  const th = TH[dark?"dark":"light"];
  const t  = TR[lang];

  /* ── Toast helper ── */
  const showToast = (msg,err) => { setToast({msg,err}); setTimeout(()=>setToast(null),2800); };

  /* ── Navigation ── */
  const push   = (ns,nt,nsub) => { setHist(h=>[...h,{scr,tab,sub}]); if(ns!==undefined)setScr(ns); if(nt!==undefined)setTab(nt); setSub(nsub!==undefined?nsub:null); };
  const goBack = () => { if(!hist.length)return; const p=hist[hist.length-1]; setHist(h=>h.slice(0,-1)); setScr(p.scr); setTab(p.tab||"home"); setSub(p.sub||null); };
  const goTab  = nt => { setHist(h=>[...h,{scr,tab,sub}]); setTab(nt); setSub(null); };

  /* ══════════════════════════════════════════
     AUTH — tries Supabase, falls back to local
  ══════════════════════════════════════════ */
  const doLogin = async (phone, pass) => {
    setLoading(true);
    try {
      if (HAS_BACKEND) {
        /* Supabase auth: use phone as email prefix */
        const email = `${phone}@helpoo.app`;
        const res = await sb.signIn(email, pass);
        if (res.error) { showToast(res.error.message||"Login failed",true); setLoading(false); return false; }
        const tok = res.access_token;
        setToken(tok); LS.set("helpoo_tok",tok);
        /* Fetch profile */
        const profiles = await sb.get("profiles","select=*&phone=eq."+phone,tok);
        const profile  = Array.isArray(profiles)?profiles[0]:null;
        if (!profile) { showToast("Profile not found",true); setLoading(false); return false; }
        /* Fetch user's applications */
        const apps = await sb.get("applications","select=*&user_id=eq."+profile.id,tok);
        const u = { ...profile, id:profile.id, applications: Array.isArray(apps)?apps:[], locationSet:false };
        setUser(u); setLoading(false); return true;
      } else {
        await new Promise(r=>setTimeout(r,700));
        // Check registered accounts first
        const accounts = LS.get("helpoo_accounts",{});
        if(accounts[phone]) {
          if(accounts[phone].pass !== pass){ showToast("Incorrect password. Try again.",true); setLoading(false); return false; }
          const saved = LS.get(LS_USER,null);
          const u = {...accounts[phone].profile, applications: saved?.phone===phone?(saved.applications||[]):[], locationSet:!!LS.get(LS_LOCATION,null)};
          setUser(u); setLoading(false); return true;
        }
        // Demo accounts: 9999999999 = contractor, anything else = laborer, password must be 1234
        if(pass !== "1234"){ showToast("Wrong password. Demo password: 1234",true); setLoading(false); return false; }
        const isContractor = phone==="9999999999";
        const saved = LS.get(LS_USER,null);
        const u = {
          id:"u_"+phone, name:isContractor?"Ramesh Contractor":"Suresh Worker",
          phone, email:phone+"@helpoo.app",
          role:isContractor?"contractor":"laborer",
          lang, penalties:0, banned:false, bio:"", city:"Mumbai", area:"Andheri West",
          avatar:null, skills:isContractor?["Site Management","Project Planning"]:["Mason","Cement Work"],
          rating:isContractor?4.9:4.7,
          applications: saved?.phone===phone?(saved.applications||[]):[],
          locationSet:!!LS.get(LS_LOCATION,null),
          joinedAt:"2024-01-15T08:00:00.000Z",
        };
        setUser(u); setLoading(false); return true;
      }
    } catch(e) {
      showToast("Offline mode active",false);
      const accounts = LS.get("helpoo_accounts",{});
      if(accounts[phone]) {
        if(accounts[phone].pass !== pass){ showToast("Incorrect password.",true); setLoading(false); return false; }
        const u = {...accounts[phone].profile, applicationss:[], locationSet:false};
        setUser(u); setLoading(false); return true;
      }
      if(pass !== "1234"){ showToast("Wrong password. Demo password: 1234",true); setLoading(false); return false; }
      const isContractor = phone==="9999999999";
      const u = { id:"u_"+phone, name:isContractor?"Ramesh Contractor":"Suresh Worker", phone, role:isContractor?"contractor":"laborer", lang, penalties:0, banned:false, bio:"", city:"Mumbai", area:"", avatar:null, skills:[], rating:4.8, applications:[], locationSet:false, joinedAt:new Date().toISOString() };
      setUser(u); setLoading(false); return true;
    }
  };

  const doSignup = async (name, phone, pass, role) => {
    setLoading(true);
    try {
      if (HAS_BACKEND) {
        const email = `${phone}@helpoo.app`;
        const res = await sb.signUp(email, pass);
        if (res.error) { showToast(res.error.message||"Sign up failed",true); setLoading(false); return false; }
        const tok = res.access_token||res.session?.access_token;
        if (tok) { setToken(tok); LS.set("helpoo_tok",tok); }
        /* Insert profile row */
        await sb.insert("profiles",{ id:res.user?.id||("u_"+Date.now()), name, phone, role, email, penalties:0, banned:false, avatar_url:null, skills:[], rating:5, joined_at:new Date().toISOString() }, tok);
        const u = { id:res.user?.id||("u_"+Date.now()), name, phone, role, email, penalties:0, banned:false, avatar:null, skills:[], rating:5, applications:[], locationSet:false, joinedAt:new Date().toISOString() };
        setUser(u); setLoading(false); return true;
      } else {
        await new Promise(r=>setTimeout(r,700));
        const accounts = LS.get("helpoo_accounts",{});
        if(accounts[phone]){ showToast("Phone already registered. Please login.",true); setLoading(false); return false; }
        const u = { id:"u_"+Date.now(), name, phone, role, email:phone+"@helpoo.app", penalties:0, banned:false, bio:"", city:"Mumbai", area:"", avatar:null, skills:[], rating:5, applications:[], locationSet:false, joinedAt:new Date().toISOString() };
        accounts[phone] = { pass, profile:u };
        LS.set("helpoo_accounts", accounts);
        setUser(u); setLoading(false); return true;
      }
    } catch(e) {
      const u = { id:"u_"+Date.now(), name, phone, role, email:phone+"@helpoo.app", penalties:0, banned:false, bio:"", city:"Mumbai", area:"", avatar:null, skills:[], rating:5, applications:[], locationSet:false, joinedAt:new Date().toISOString() };
      setUser(u); setLoading(false); return true;
    }
  };

  const doLogout = async () => {
    if (HAS_BACKEND && token) { try { await sb.signOut(token); } catch {} }
    setToken(null); LS.del("helpoo_tok");
    setUser(null); setHist([]); setScr("splash"); setDrawer(false);
    setTab("home"); setSub(null);
  };

  /* ══════════════════════════════════════════
     JOBS — apply, save, post
  ══════════════════════════════════════════ */
  const doApply = j => {
    if (user?.banned) { showToast(t.banned,true); return; }
    if (myApp(j)) { showToast("Already applied!",true); return; }
    setModal({type:"warn",job:j});
  };

  const confirmApply = async j => {
    const otp = genOTP();
    const appRecord = {
      jobId:j.id, userId:user.id, userName:user.name,
      status:"applied", otp, appliedAt:Date.now(),
    };
    /* Optimistic local update */
    setJobs(p=>p.map(x=>x.id===j.id?{...x,applications:[...x.applications,appRecord],slots:Math.max(0,x.slots-1)}:x));
    setUser(p=>({...p,applications:[...(p.applications||[]),appRecord]}));
    setModal(null); showToast("Applied! ✓");
    /* Sync to backend */
    if (HAS_BACKEND && token) {
      try {
        await sb.insert("applications",{ job_id:j.id, user_id:user.id, user_name:user.name, status:"applied", otp, applied_at:new Date().toISOString() },token);
        await sb.update("jobs","id=eq."+j.id,{slots:Math.max(0,j.slots-1)},token);
      } catch {}
    }
  };

  /* ── Filter: applied job IDs for this user ── */
  const appliedJobIds = new Set((user?.applications||[]).map(a=>a.jobId));

  /* ── Filter: accepted invite IDs ── */
  const acceptedInviteIds = new Set((invites||[]).filter(i=>i.status==="accepted").map(i=>i.id));

  /* ── Accepted invites show in Apply section as pseudo-applications ── */
  const acceptedInvitesAsApps = (invites||[]).filter(i=>i.status==="accepted").map(i=>({
    jobId: i.id,
    userId: user?.id,
    userName: user?.name,
    status: "accepted",
    otp: i.otp,
    appliedAt: Date.now(),
    isInvite: true,
    job: { id:i.id, title:i.jobTitle, cName:i.cName, cRating:i.cRating, location:i.location, wage:i.wage, date:i.date, category:i.category||"construction", slots:1, applications:[], urgent:false, dist:0, desc:"" },
  }));

  const toggleSave = j => {
    setSavedJobs(p=>{
      const exists=p.find(s=>s.id===j.id);
      if(exists){ showToast("Removed from saved"); return p.filter(s=>s.id!==j.id); }
      showToast("Saved! ★"); return [...p,j];
    });
  };
  const isSaved = j => savedJobs.some(s=>s.id===j.id);

  /* ── Accept / decline invite ── */
  const acceptInvite = async inv => {
    setInvites(p=>p.map(x=>x.id===inv.id?{...x,status:"accepted"}:x));
    showToast("Invite accepted! ✓");
    if (HAS_BACKEND && token) {
      try { await sb.update("invites","id=eq."+inv.id,{status:"accepted"},token); } catch {}
    }
  };
  const declineInvite = async inv => {
    setInvites(p=>p.map(x=>x.id===inv.id?{...x,status:"declined"}:x));
    showToast("Invite declined.");
    if (HAS_BACKEND && token) {
      try { await sb.update("invites","id=eq."+inv.id,{status:"declined"},token); } catch {}
    }
  };

  /* ── Contractor actions ── */
  const doAccept = (j,app) => { setJobs(p=>p.map(x=>x.id===j.id?{...x,applications:x.applications.map(a=>a.userId===app.userId?{...a,status:"accepted"}:a)}:x)); showToast("Accepted ✓"); };
  const doReject = (j,app) => { setJobs(p=>p.map(x=>x.id===j.id?{...x,applications:x.applications.map(a=>a.userId===app.userId?{...a,status:"rejected"}:a)}:x)); };
  const doVerify = (j,entered) => {
    const app=j.applications.find(a=>["applied","accepted"].includes(a.status));
    if(app?.otp===entered){ setJobs(p=>p.map(x=>x.id===j.id?{...x,applications:x.applications.map(a=>a.userId===app.userId?{...a,status:"verified"}:a)}:x)); setModal({type:"otpOk",job:j,app}); }
    else setModal({type:"otpFail"});
  };
  const doRate = (j,app,stars) => { setJobs(p=>p.map(x=>x.id===j.id?{...x,applications:x.applications.map(a=>a.userId===app.userId?{...a,rating:stars}:a)}:x)); setModal(null); showToast("Rating saved ★"); };

  const doPost = async data => {
    const j = { ...data, id:Date.now(), cId:user.id, cId2:"u_"+user.phone, cName:user.name, cRating:user.rating||5, applications:[], slots:parseInt(data.workers)||1, dist:0, urgent:false, desc:data.jDesc||"" };
    setJobs(p=>[j,...p]); showToast(t.posted); goTab("home");
    if (HAS_BACKEND && token) {
      try { await sb.insert("jobs",{ title:j.title, location:j.location, wage:j.wage, date:j.date, category:j.category, description:j.desc, slots:j.slots, contractor_id:user.id, contractor_name:user.name, contractor_rating:user.rating||5, urgent:false },token); } catch {}
    }
  };

  /* ── Profile update ── */
  const doUpdateProfile = async (updates) => {
    setUser(p=>({...p,...updates}));
    showToast("Profile updated ✓");
    if (HAS_BACKEND && token) {
      try { await sb.update("profiles","id=eq."+user.id, updates, token); } catch {}
    }
  };

  /* ── Helper: get this user's application for a job ── */
  const myApp = j => {
    const mine=(user?.applications||[]).find(a=>a.jobId===j.id);
    return mine?(j.applications.find(a=>a.userId===user.id)||mine):null;
  };

  const pendingInvites = (invites||[]).filter(inv=>inv.status==="pending").length;
  const css = mkCSS(th);

  if(scr==="splash") return <Splash th={th} t={t} lang={lang} setLang={setLang} dark={dark} setDark={setDark} onLogin={()=>push("login")} onSignup={()=>push("signup")}/>;
  if(scr==="login"||scr==="signup") return <Auth th={th} css={css} mode={scr} lang={lang} setLang={setLang} dark={dark} setDark={setDark} canBack={hist.length>0} onBack={goBack} t={t} loading={loading}
    onAuth={async(name,phone,pass,role)=>{
      let ok;
      if(scr==="login") ok=await doLogin(phone,pass);
      else ok=await doSignup(name,phone,pass,role);
      if(ok){setHist([]);setScr("location");}
    }}
    onSwitch={()=>{setHist([]);setScr(scr==="login"?"signup":"login");}}/>;

  if(scr==="location"&&user) return <LocationSelect th={th} t={t} lang={lang} user={user} dark={dark} onDone={(loc)=>{setUserLocation(loc);setUser(p=>({...p,locationSet:true}));setScr("main");setTab("home");setSub(null);}}/>;

  if(scr==="main"&&user){
    const myJobs=jobs.filter(j=>j.cId===user.id||j.cId===("u_"+user.phone)||j.cId2===user.id||j.cId2===("u_"+user.phone));
    const isContractor=user.role==="contractor";
    const titleMap={home:isContractor?t.dashboard:t.feed,apply:t.myApps,connect:t.connectTitle,post:t.post};
    const pageTitle=sub?.type==="detail"?sub.job.title:sub?.type==="chat"?t.msg:sub?.type==="saved"?t.savedJobs:titleMap[tab]||t.app;

    /* ── Jobs visible on Home: exclude jobs user already applied to ── */
    const homeJobs = jobs.filter(j => !appliedJobIds.has(j.id));

    return (
      <div style={{height:"100dvh",display:"flex",flexDirection:"column",background:th.bgPage,maxWidth:480,margin:"0 auto",fontFamily:"'DM Sans','Segoe UI',system-ui,sans-serif",overflow:"hidden",position:"relative"}}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800&family=DM+Serif+Display&display=swap');
          *{box-sizing:border-box;}
          ::-webkit-scrollbar{display:none;}
          input::placeholder,textarea::placeholder{color:${th.tm};opacity:1;}
          button{-webkit-tap-highlight-color:transparent;outline:none;}
          *, *::before, *::after {
            transition-property: background-color, background, border-color, color, box-shadow, fill, stroke, opacity;
            transition-duration: 0.32s;
            transition-timing-function: cubic-bezier(0.4,0,0.2,1);
          }
          button:active { transition-duration: 0.08s !important; }
          @keyframes fadeSlideOut {
            0%   { opacity:1; transform:translateY(0) scale(1); filter:blur(0px); }
            60%  { opacity:0.4; transform:translateY(-6px) scale(0.97); filter:blur(1px); }
            100% { opacity:0; transform:translateY(-18px) scale(0.94); filter:blur(3px); }
          }
          @keyframes fadeSlideReject {
            0%   { opacity:1; transform:translateX(0) scale(1); }
            50%  { opacity:0.5; transform:translateX(18px) scale(0.97); }
            100% { opacity:0; transform:translateX(40px) scale(0.94); }
          }
          @keyframes cardPop { from{opacity:0;transform:scale(0.85)} to{opacity:1;transform:scale(1)} }
          @keyframes glow { 0%,100%{box-shadow:0 14px 40px rgba(99,102,241,0.28)} 50%{box-shadow:0 14px 60px rgba(99,102,241,0.55)} }
          @keyframes pendulum { 0%{transform:rotate(0deg)} 18%{transform:rotate(18deg)} 50%{transform:rotate(-18deg)} 82%{transform:rotate(12deg)} 92%{transform:rotate(-4deg)} 100%{transform:rotate(0deg)} }
          @keyframes bagSquash { 0%,100%{transform:scaleX(1) scaleY(1)} 20%{transform:scaleX(0.92) scaleY(1.08)} 50%{transform:scaleX(1.06) scaleY(0.94)} }
          @keyframes micPulse { 0%,100%{opacity:1} 50%{opacity:0.6} }
          @keyframes spin { to{transform:rotate(360deg)} }
          @keyframes locFade { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
          @keyframes slideUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        `}</style>

        {/* ── HEADER ── */}
        <div style={{background:th.hdr,flexShrink:0,position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(ellipse at 75% -10%,rgba(255,255,255,0.18) 0%,transparent 55%)",pointerEvents:"none"}}/>
          <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(rgba(255,255,255,0.04) 1px,transparent 1px)",backgroundSize:"20px 20px",pointerEvents:"none"}}/>
          <div style={{position:"relative",display:"flex",alignItems:"center",padding:"13px 16px",gap:10,paddingTop:`calc(13px + env(safe-area-inset-top,0px))`}}>
            {hist.length>0&&sub
              ? <HBtn onClick={goBack}><I n="back" s={18} c="#fff" w={2.2}/></HBtn>
              : <HBtn onClick={()=>setDrawer(true)}><I n="menu" s={18} c="#fff" w={2.2}/></HBtn>
            }
            <div style={{flex:1}}>
              <h1 style={{margin:0,fontSize:17,fontWeight:700,color:"#fff",letterSpacing:-0.3}}>{pageTitle}</h1>
              {!sub&&tab==="home"&&!isContractor&&<p style={{margin:0,fontSize:11,color:"rgba(255,255,255,0.60)",marginTop:1}}>{userLocation||"Mumbai"} · {homeJobs.length} jobs near you</p>}
            </div>
            <div style={{position:"relative"}}>
              <HBtn onClick={()=>{setModal({type:"notif"});setNotifN(0);}}>
                <I n="bell" s={18} c="#fff" w={2}/>
              </HBtn>
              {notifN>0&&<span style={{position:"absolute",top:5,right:5,width:9,height:9,borderRadius:"50%",background:"#FF4444",border:"2px solid transparent"}}/>}
            </div>
          </div>
        </div>

        {/* ── CONTENT ── */}
        <div style={{flex:1,overflowY:"auto",WebkitOverflowScrolling:"touch"}}>
          {!isContractor&&tab==="home"&&!sub&&<HomeFeed jobs={homeJobs} th={th} css={css} t={t} lang={lang} myApp={myApp} onApply={doApply} onView={j=>push(undefined,undefined,{type:"detail",job:j})} onSave={toggleSave} isSaved={isSaved} onNavigateMyJobs={()=>goTab("apply")} userLocation={userLocation}/>}
          {!isContractor&&tab==="home"&&sub?.type==="detail"&&<Detail job={sub.job} th={th} css={css} t={t} lang={lang} myApp={myApp(sub.job)} onApply={doApply} onSave={toggleSave} isSaved={isSaved}/>}
          {!isContractor&&tab==="apply"&&!sub&&<MyApps jobs={jobs} th={th} css={css} t={t} lang={lang} user={user} acceptedInvitesAsApps={acceptedInvitesAsApps} onView={j=>push(undefined,undefined,{type:"detail",job:j})} onChat={j=>push(undefined,undefined,{type:"chat",job:j})}/>}
          {!isContractor&&tab==="apply"&&sub?.type==="detail"&&<Detail job={sub.job} th={th} css={css} t={t} lang={lang} myApp={myApp(sub.job)} onApply={doApply} onSave={toggleSave} isSaved={isSaved}/>}
          {tab==="apply"&&sub?.type==="chat"&&<Chat th={th} css={css} t={t} lang={lang} job={sub.job}/>}
          {!isContractor&&tab==="apply"&&sub?.type==="saved"&&<SavedJobsTab savedJobs={savedJobs} th={th} css={css} t={t} lang={lang} myApp={myApp} onApply={doApply} onView={j=>push(undefined,undefined,{type:"detail",job:j})} onSave={toggleSave}/>}
          {!isContractor&&tab==="connect"&&<ConnectTab invites={invites||[]} th={th} css={css} t={t} lang={lang} onAccept={acceptInvite} onDecline={declineInvite}/>}
          {isContractor&&tab==="home"&&<Board jobs={myJobs} th={th} css={css} t={t} lang={lang} onAccept={doAccept} onReject={doReject} onOTP={j=>setModal({type:"otp",job:j})} onRate={(j,a)=>setModal({type:"rate",job:j,app:a})}/>}
          {isContractor&&tab==="post"&&<PostJob th={th} css={css} t={t} lang={lang} onPost={doPost}/>}
          {isContractor&&tab==="connect"&&<ContractorConnect th={th} css={css} t={t} jobs={myJobs}/>}
        </div>

        <BottomNav th={th} t={t} role={user.role} active={tab} onChange={goTab} connectBadge={pendingInvites}/>

        {drawer&&<ProfileDrawer th={th} css={css} t={t} user={user} dark={dark} setDark={setDark} lang={lang} setLang={setLang} onClose={()=>setDrawer(false)} onLogout={doLogout} savedCount={savedJobs.length} onSaved={()=>{setDrawer(false);goTab("apply");setSub({type:"saved"});}} onUpdateProfile={doUpdateProfile}/>}

        {modal?.type==="warn"   &&<WarnModal th={th} css={css} t={t} job={modal.job} user={user} onOk={confirmApply} onNo={()=>setModal(null)}/>}
        {modal?.type==="otp"    &&<OTPModal th={th} css={css} t={t} job={modal.job} onVerify={doVerify} onNo={()=>setModal(null)}/>}
        {modal?.type==="otpOk"  &&<ResultModal th={th} css={css} t={t} ok onNo={()=>setModal(null)} onRate={()=>setModal({type:"rate",job:modal.job,app:modal.app})}/>}
        {modal?.type==="otpFail"&&<ResultModal th={th} css={css} t={t} onNo={()=>setModal(null)}/>}
        {modal?.type==="rate"   &&<RateModal th={th} css={css} t={t} app={modal.app} job={modal.job} onSubmit={doRate} onNo={()=>setModal(null)}/>}
        {modal?.type==="notif"  &&<NotifModal th={th} css={css} t={t} lang={lang} onNo={()=>setModal(null)}/>}

        {toast&&(
          <div style={{position:"fixed",bottom:80,left:"50%",transform:"translateX(-50%)",background:toast.err?"rgba(239,68,68,0.95)":"rgba(17,24,39,0.92)",backdropFilter:"blur(16px)",color:"#fff",padding:"11px 22px",borderRadius:14,fontSize:13,fontWeight:600,zIndex:400,whiteSpace:"nowrap",boxShadow:"0 8px 30px rgba(0,0,0,0.22)",border:"1px solid rgba(255,255,255,0.12)",animation:"slideUp 0.25s ease"}}>
            {toast.msg}
          </div>
        )}
      </div>
    );
  }
  return null;
}

/* ─── Header button ─── */
function HBtn({onClick,children}){
  return(
    <button onClick={onClick} style={{width:38,height:38,display:"flex",alignItems:"center",justifyContent:"center",background:"rgba(255,255,255,0.18)",backdropFilter:"blur(12px)",border:"1px solid rgba(255,255,255,0.25)",borderRadius:12,cursor:"pointer",flexShrink:0}}>
      {children}
    </button>
  );
}

function Card({th,children,style={},onClick}){
  return(
    <div onClick={onClick} style={{background:th.card,borderRadius:18,border:`1px solid ${th.cardBdr}`,boxShadow:`0 2px 16px ${th.sh}`,...style,cursor:onClick?"pointer":"default"}}>
      {children}
    </div>
  );
}

/* ══════════════════════════════════════════
   SPLASH — clean, no hand, bag wiggle only
══════════════════════════════════════════ */
function Splash({th,t,lang,setLang,dark,setDark,onLogin,onSignup}){

  const bg      = dark
    ?"linear-gradient(155deg,#04031A 0%,#0C0A2E 38%,#1B1870 70%,#3730A3 100%)"
    :"linear-gradient(155deg,#1E1B4B 0%,#312E81 35%,#4338CA 65%,#6366F1 100%)";
  const loginBg = dark?"rgba(255,255,255,0.84)":"rgba(255,255,255,0.96)";
  const loginC  = dark?"#1E1B6B":"#3730A3";

  /* Keyframes:
     bagWiggle — subtle left/right sway, plays once on load
     fu        — fade + slide up for text/chips/buttons        */
  const KF=`
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600;700;800&family=DM+Serif+Display&display=swap');

    /* True pendulum: rotates from top pivot (handle).
       Swing 1: thrown left → swings right → dampens
       Pause at rest
       Swing 2: thrown right → swings left → dampens
       Pause → repeat                                  */
    @keyframes pendulum{
      /* ── rest ── */
      0%   { transform: rotate(0deg);   }

      /* ── swing 1: L → R → L → settle ── */
      6%   { transform: rotate(-28deg); }   /* peak left  */
      18%  { transform: rotate(24deg);  }   /* peak right */
      28%  { transform: rotate(-16deg); }   /* L rebound  */
      37%  { transform: rotate(12deg);  }   /* R rebound  */
      44%  { transform: rotate(-6deg);  }   /* L dampen   */
      49%  { transform: rotate(3deg);   }   /* R dampen   */
      53%  { transform: rotate(-1deg);  }
      56%  { transform: rotate(0deg);   }   /* ── settled ── */

      /* ── pause ── */
      56%  { transform: rotate(0deg);   }
      68%  { transform: rotate(0deg);   }

      /* ── swing 2: R → L → R → settle ── */
      74%  { transform: rotate(26deg);  }   /* peak right */
      84%  { transform: rotate(-20deg); }   /* peak left  */
      91%  { transform: rotate(13deg);  }   /* R rebound  */
      95%  { transform: rotate(-5deg);  }   /* L dampen   */
      98%  { transform: rotate(2deg);   }
      100% { transform: rotate(0deg);   }   /* ── settled ── */
    }

    /* Bag body squash — wider at swing bottom, taller at peak.
       Synced with pendulum but applied to inner icon only.    */
    @keyframes bagSquash{
      0%   { transform: scaleX(1.00) scaleY(1.00); }
      6%   { transform: scaleX(0.94) scaleY(1.06); }  /* peak: stretch tall */
      12%  { transform: scaleX(1.06) scaleY(0.95); }  /* bottom: squash wide */
      18%  { transform: scaleX(0.96) scaleY(1.04); }
      25%  { transform: scaleX(1.04) scaleY(0.97); }
      33%  { transform: scaleX(0.98) scaleY(1.02); }
      42%  { transform: scaleX(1.01) scaleY(0.99); }
      56%  { transform: scaleX(1.00) scaleY(1.00); }
      68%  { transform: scaleX(1.00) scaleY(1.00); }
      74%  { transform: scaleX(0.94) scaleY(1.06); }
      80%  { transform: scaleX(1.05) scaleY(0.95); }
      87%  { transform: scaleX(0.97) scaleY(1.03); }
      93%  { transform: scaleX(1.02) scaleY(0.98); }
      100% { transform: scaleX(1.00) scaleY(1.00); }
    }

    @keyframes cardPop{
      0%  { transform:scale(0.72); opacity:0; }
      65% { transform:scale(1.05); opacity:1; }
      100%{ transform:scale(1.00); opacity:1; }
    }
    @keyframes fu{
      from{ opacity:0; transform:translateY(16px); }
      to  { opacity:1; transform:translateY(0);    }
    }
    @keyframes ci{
      from{ opacity:0; transform:scale(0.80) translateY(10px); }
      to  { opacity:1; transform:scale(1)    translateY(0);    }
    }
    @keyframes glow{
      0%,100%{ box-shadow: 0 14px 40px rgba(0,0,0,0.28); }
      50%    { box-shadow: 0 14px 40px rgba(0,0,0,0.28), 0 0 0 12px rgba(129,140,248,0.20); }
    }
  `;

  return(
    <div style={{
      height:"100dvh",display:"flex",flexDirection:"column",
      background:bg,fontFamily:"'DM Sans',system-ui,sans-serif",
      position:"relative",overflow:"hidden",
    }}>
      <style>{KF}</style>

      {/* ambient glow blobs */}
      <div style={{position:"absolute",width:360,height:360,borderRadius:"50%",
        background:dark?"rgba(55,48,163,0.30)":"rgba(129,140,248,0.18)",
        top:-100,right:-80,filter:"blur(80px)",pointerEvents:"none"}}/>
      <div style={{position:"absolute",width:260,height:260,borderRadius:"50%",
        background:dark?"rgba(15,12,55,0.65)":"rgba(99,102,241,0.22)",
        bottom:100,left:-60,filter:"blur(65px)",pointerEvents:"none"}}/>
      <div style={{position:"absolute",inset:0,
        backgroundImage:"radial-gradient(rgba(255,255,255,0.04) 1px,transparent 1px)",
        backgroundSize:"22px 22px",pointerEvents:"none"}}/>

      {/* ── TOP BAR ── */}
      <div style={{
        position:"relative",display:"flex",justifyContent:"space-between",
        alignItems:"center",padding:"52px 22px 0",
        animation:"fu 0.5s ease 0.05s both",
      }}>
        <div style={{display:"flex",gap:8}}>
          {["en","hi"].map(l=>(
            <button key={l} onClick={()=>setLang(l)} style={{
              padding:"6px 14px",borderRadius:8,cursor:"pointer",fontFamily:"inherit",
              border:`1.5px solid ${lang===l?"rgba(255,255,255,0.90)":"rgba(255,255,255,0.28)"}`,
              background:lang===l?"rgba(255,255,255,0.95)":"rgba(255,255,255,0.10)",
              color:lang===l?"#3730A3":"rgba(255,255,255,0.85)",fontWeight:700,fontSize:12,
            }}>{l==="en"?"EN":"हि"}</button>
          ))}
        </div>

        {/* Theme pill toggle */}
        <div onClick={()=>setDark(d=>!d)} style={{
          width:72,height:34,borderRadius:30,padding:4,position:"relative",cursor:"pointer",
          background:dark?"#EEEEFF":"rgba(0,0,0,0.30)",
          border:dark?"2px solid rgba(99,102,241,0.55)":"2px solid rgba(255,255,255,0.25)",
          boxShadow:dark?"0 0 14px rgba(99,102,241,0.35)":"none",
          transition:"background 0.32s ease,border-color 0.32s ease,box-shadow 0.32s ease",
        }}>
          <div style={{
            position:"absolute",top:3,
            left:dark?"38px":"3px",
            width:24,height:24,borderRadius:"50%",
            background:dark?"#4F46E5":"rgba(255,255,255,0.96)",
            display:"flex",alignItems:"center",justifyContent:"center",
            boxShadow:"0 2px 8px rgba(0,0,0,0.25)",
            transition:"left 0.30s cubic-bezier(0.34,1.08,0.64,1)",
          }}>
            <I n={dark?"sun":"moon"} s={12} c={dark?"#fff":"#4F46E5"} w={2.2}/>
          </div>
          <span style={{
            position:"absolute",top:"50%",transform:"translateY(-50%)",
            left:dark?"7px":"34px",fontSize:10,fontWeight:800,userSelect:"none",
            color:dark?"#4F46E5":"rgba(255,255,255,0.68)",
            transition:"left 0.30s ease",
          }}>{dark?"☀":"☾"}</span>
        </div>
      </div>

      {/* ── CENTRE ── */}
      <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",
        justifyContent:"center",padding:"0 28px",textAlign:"center",position:"relative"}}>

        {/* Card — static, pops in and glows */}
        <div style={{
          width:96,height:96,borderRadius:28,
          background:"rgba(255,255,255,0.13)",
          backdropFilter:"blur(20px)",
          border:"1.5px solid rgba(255,255,255,0.28)",
          display:"flex",alignItems:"center",justifyContent:"center",
          marginBottom:28,
          boxShadow:"0 20px 60px rgba(0,0,0,0.35)",
          animation:"cardPop 0.55s cubic-bezier(0.34,1.10,0.64,1) 0.10s both, glow 3s ease 1.2s infinite",
          overflow:"visible",
          position:"relative",
        }}>
          {/* ── BRIEFCASE pendulum — pivot at handle top ── */}
          <div style={{
            width:56,height:64,
            transformOrigin:"50% 0px",
            animation:"pendulum 3.2s cubic-bezier(0.37,0,0.63,1) 0.8s infinite",
            display:"flex",flexDirection:"column",alignItems:"center",
          }}>
            <svg width="56" height="64" viewBox="0 0 56 64" fill="none"
              style={{animation:"bagSquash 3.2s cubic-bezier(0.37,0,0.63,1) 0.8s infinite", filter:"drop-shadow(0 6px 14px rgba(0,0,0,0.28))"}}>
              {/* === HANDLE ARC — pivot point at top === */}
              <path d="M20 18 L20 10 Q20 3 28 3 Q36 3 36 10 L36 18"
                stroke="rgba(255,255,255,0.95)" strokeWidth="3"
                strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              {/* === BODY === */}
              <rect x="2" y="18" width="52" height="40" rx="8"
                fill="rgba(255,255,255,0.13)" stroke="rgba(255,255,255,0.95)" strokeWidth="2.5"/>
              {/* === LATCH PLATE === */}
              <rect x="21" y="14" width="14" height="9" rx="3"
                fill="rgba(255,255,255,0.20)" stroke="rgba(255,255,255,0.90)" strokeWidth="2"/>
              {/* === LATCH BUTTON === */}
              <rect x="25" y="17" width="6" height="4" rx="1.5"
                fill="rgba(255,255,255,0.60)"/>
              {/* === HORIZONTAL DIVIDER === */}
              <line x1="2" y1="37" x2="54" y2="37"
                stroke="rgba(255,255,255,0.35)" strokeWidth="1.8" strokeDasharray="3 3"/>
              {/* === LEFT POCKET === */}
              <rect x="7" y="41" width="16" height="12" rx="4"
                fill="none" stroke="rgba(255,255,255,0.50)" strokeWidth="1.6"/>
              {/* === RIGHT POCKET === */}
              <rect x="33" y="41" width="16" height="12" rx="4"
                fill="none" stroke="rgba(255,255,255,0.50)" strokeWidth="1.6"/>
              {/* === LEFT POCKET ICON (pen) === */}
              <line x1="13" y1="44" x2="13" y2="50" stroke="rgba(255,255,255,0.70)" strokeWidth="1.4" strokeLinecap="round"/>
              {/* === RIGHT POCKET ICON (doc) === */}
              <rect x="37" y="44" width="8" height="6" rx="1.5"
                fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="1.2"/>
              <line x1="39" y1="46.5" x2="43" y2="46.5" stroke="rgba(255,255,255,0.55)" strokeWidth="0.9"/>
              <line x1="39" y1="48.5" x2="43" y2="48.5" stroke="rgba(255,255,255,0.55)" strokeWidth="0.9"/>
              {/* === SHINE highlight === */}
              <path d="M7 22 Q14 20 20 23" stroke="rgba(255,255,255,0.30)" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
            </svg>
          </div>
        </div>

        {/* Logo */}
        <h1 style={{
          color:"#fff",fontSize:44,fontWeight:800,margin:"0 0 6px",
          letterSpacing:-1.5,fontFamily:"'DM Serif Display',serif",
          animation:"fu 0.60s ease 0.22s both",
        }}>Helpoo</h1>

        {/* Tagline */}
        <p style={{
          color:"rgba(255,255,255,0.65)",fontSize:15,margin:"0 0 32px",fontWeight:500,
          animation:"fu 0.60s ease 0.34s both",
        }}>{t.tag}</p>

        {/* Stat chips */}
        <div style={{display:"flex",gap:8,justifyContent:"center",flexWrap:"wrap"}}>
          {[["trending","10K+ Workers","0.46s"],["star","4.8 Rated","0.56s"],["shield","Verified","0.66s"]].map(([ic,lb,dl])=>(
            <span key={lb} style={{
              display:"flex",alignItems:"center",gap:5,
              background:"rgba(255,255,255,0.12)",backdropFilter:"blur(8px)",
              border:"1px solid rgba(255,255,255,0.20)",color:"rgba(255,255,255,0.88)",
              fontSize:12,padding:"6px 14px",borderRadius:20,fontWeight:600,
              animation:`ci 0.50s ease ${dl} both`,
            }}>
              <I n={ic} s={11} c="rgba(255,255,255,0.88)" w={2.2}/>{lb}
            </span>
          ))}
        </div>
      </div>

      {/* ── BOTTOM BUTTONS ── */}
      <div style={{padding:"0 22px 50px",position:"relative",animation:"fu 0.60s ease 0.54s both"}}>
        <button onClick={onLogin} style={{
          width:"100%",padding:"16px",
          background:loginBg,color:loginC,
          border:"none",borderRadius:16,fontSize:16,fontWeight:700,
          cursor:"pointer",marginBottom:12,fontFamily:"inherit",
          boxShadow:"0 8px 30px rgba(0,0,0,0.22)",
          transition:"background 0.30s ease,color 0.30s ease",
        }}>{t.login}</button>
        <button onClick={onSignup} style={{
          width:"100%",padding:"15px",
          background:dark?"rgba(255,255,255,0.08)":"rgba(255,255,255,0.13)",
          backdropFilter:"blur(8px)",color:"#fff",
          border:`1.5px solid ${dark?"rgba(255,255,255,0.20)":"rgba(255,255,255,0.32)"}`,
          borderRadius:16,fontSize:16,fontWeight:700,
          cursor:"pointer",fontFamily:"inherit",
          transition:"background 0.30s ease",
        }}>{t.signup}</button>
        <p style={{textAlign:"center",color:"rgba(255,255,255,0.35)",fontSize:11,marginTop:16,marginBottom:0}}>
          Secure · Verified · Trusted by 10,000+ workers
        </p>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   AUTH
══════════════════════════════════════════ */
function Auth({th,css,mode,lang,setLang,dark,setDark,canBack,onBack,t,loading,onAuth,onSwitch}){
  const [f,setF]=useState({name:"",phone:"",pass:"",role:"laborer"});
  const [err,setErr]=useState({msg:"",field:""});
  const set=e=>setF(p=>({...p,[e.target.name]:e.target.value}));
  const isL=mode==="login";
  const hasErr=(field)=>err.field===field||err.field==="all";
  const submit=()=>{
    const ph=f.phone.replace(/\D/g,"");
    if(!ph||ph.length!==10){setErr({msg:"Enter a valid 10-digit mobile number.",field:"phone"});return;}
    if(!f.pass||f.pass.length<4){setErr({msg:"Password must be at least 4 characters.",field:"pass"});return;}
    if(!isL&&!f.name.trim()){setErr({msg:"Please enter your full name.",field:"name"});return;}
    setErr({msg:"",field:""});
    onAuth(f.name,ph,f.pass,f.role);
  };
  return(
    <div style={{height:"100dvh",display:"flex",flexDirection:"column",overflow:"hidden",background:th.bgPage,fontFamily:"'DM Sans',system-ui,sans-serif",transition:"background 0.40s cubic-bezier(0.4,0,0.2,1)"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600;700;800&family=DM+Serif+Display&display=swap');
        *, *::before, *::after {
          transition-property: background-color, background, border-color, color, box-shadow, fill, stroke, opacity;
          transition-duration: 0.32s;
          transition-timing-function: cubic-bezier(0.4,0,0.2,1);
        }
        button:active { transition-duration: 0.08s !important; }
      `}</style>
      <div style={{background:th.hdr,padding:"52px 22px 44px",position:"relative",overflow:"hidden",flexShrink:0,transition:"background 0.40s ease"}}>
        <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(ellipse at 80% -10%,rgba(255,255,255,0.16) 0%,transparent 55%)",pointerEvents:"none"}}/>
        <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(rgba(255,255,255,0.04) 1px,transparent 1px)",backgroundSize:"20px 20px",pointerEvents:"none"}}/>
        {canBack&&(
          <button onClick={onBack} style={{background:"rgba(255,255,255,0.15)",backdropFilter:"blur(8px)",border:"1px solid rgba(255,255,255,0.22)",color:"#fff",borderRadius:10,padding:"8px 14px",fontSize:13,fontWeight:600,cursor:"pointer",marginBottom:20,display:"flex",alignItems:"center",gap:6,fontFamily:"inherit",position:"relative"}}>
            <I n="back" s={14} c="#fff" w={2.2}/>{t.back}
          </button>
        )}
        <div style={{width:46,height:46,borderRadius:14,background:"rgba(255,255,255,0.18)",border:"1px solid rgba(255,255,255,0.28)",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:14,position:"relative"}}>
          <I n="bag" s={22} c="#fff" w={1.6}/>
        </div>
        <h2 style={{color:"#fff",fontSize:28,fontWeight:800,margin:"0 0 5px",letterSpacing:-0.8,fontFamily:"'DM Serif Display',serif",position:"relative"}}>{isL?t.login:t.signup}</h2>
        <p style={{color:"rgba(255,255,255,0.60)",fontSize:13,margin:0,position:"relative"}}>Helpoo — {t.tag}</p>

        {/* Theme toggle — clearly visible pill switch matching Splash */}
        <div onClick={()=>setDark(d=>!d)} style={{
          position:"absolute",top:52,right:22,
          display:"flex",alignItems:"center",gap:0,cursor:"pointer",
          background:dark?"#F0EEFF":"rgba(0,0,0,0.30)",
          borderRadius:30,padding:"4px",
          border:dark?"2px solid rgba(99,102,241,0.50)":"2px solid rgba(255,255,255,0.25)",
          width:72,height:34,
          boxShadow:dark?"0 2px 12px rgba(99,102,241,0.40)":"0 2px 10px rgba(0,0,0,0.30)",
          transition:"background 0.35s ease, border-color 0.35s ease",
        }}>
          <div style={{
            position:"absolute",top:3,
            left:dark?"38px":"3px",
            width:24,height:24,borderRadius:"50%",
            background:dark?"#4F46E5":"rgba(255,255,255,0.95)",
            display:"flex",alignItems:"center",justifyContent:"center",
            boxShadow:"0 2px 8px rgba(0,0,0,0.25)",
            transition:"left 0.32s cubic-bezier(0.34,1.08,0.64,1)",
          }}>
            <I n={dark?"sun":"moon"} s={12} c={dark?"#fff":"#4F46E5"} w={2.2}/>
          </div>
          <span style={{
            position:"absolute",left:dark?"6px":"32px",fontSize:10,fontWeight:800,
            color:dark?"#4F46E5":"rgba(255,255,255,0.75)",letterSpacing:0.3,
            transition:"left 0.32s ease",userSelect:"none",
          }}>{dark?"☀":"☾"}</span>
        </div>
      </div>
      <div style={{flex:1,overflowY:"auto",padding:"24px 22px"}}>
        {!isL&&(
          <div style={{marginBottom:16}}>
            <label style={css.lbl}>{t.name}</label>
            <input name="name" value={f.name} onChange={e=>{setErr({msg:"",field:""});set(e);}} placeholder="Your full name" style={{...css.inp,borderColor:hasErr("name")?"#EF4444":undefined}}/>
          </div>
        )}
        <div style={{marginBottom:16}}>
          <label style={css.lbl}>{t.phone}</label>
          <input name="phone" value={f.phone} onChange={e=>{setErr({msg:"",field:""});set(e);}} placeholder="10-digit mobile number" type="tel" maxLength={10} style={{...css.inp,borderColor:hasErr("phone")?"#EF4444":undefined}}/>
          {isL&&<p style={{fontSize:11,color:th.tm,marginTop:5}}>Demo: 9999999999 = Contractor · password: 1234</p>}
        </div>
        <div style={{marginBottom:20}}>
          <label style={css.lbl}>{t.pass}</label>
          <input name="pass" value={f.pass} onChange={e=>{setErr({msg:"",field:""});set(e);}} placeholder="Min 4 characters" type="password" style={{...css.inp,borderColor:hasErr("pass")?"#EF4444":undefined}}/>
        </div>
        {!isL&&(
          <div style={{marginBottom:24}}>
            <label style={css.lbl}>{t.role}</label>
            <div style={{display:"flex",gap:10}}>
              {[["laborer",t.laborer,"bag"],["contractor",t.contractor,"people"]].map(([rv,lb,ic])=>(
                <button key={rv} onClick={()=>setF(p=>({...p,role:rv}))} style={{flex:1,padding:"14px 8px",borderRadius:14,border:`2px solid ${f.role===rv?th.acc:th.bdr}`,background:f.role===rv?th.acl:th.card,cursor:"pointer",fontFamily:"inherit",display:"flex",flexDirection:"column",alignItems:"center",gap:7}}>
                  <div style={{width:38,height:38,borderRadius:10,background:f.role===rv?th.acc:"rgba(99,102,241,0.08)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                    <I n={ic} s={18} c={f.role===rv?"#fff":th.tm} w={2}/>
                  </div>
                  <span style={{fontSize:13,fontWeight:700,color:f.role===rv?th.act:th.t2}}>{lb}</span>
                </button>
              ))}
            </div>
          </div>
        )}
        <button onClick={submit} disabled={loading} style={{...css.btn,opacity:loading?0.7:1,display:"flex",alignItems:"center",justifyContent:"center",gap:10}}>
          {loading&&<div style={{width:16,height:16,borderRadius:"50%",border:"2.5px solid rgba(255,255,255,0.35)",borderTop:"2.5px solid #fff",animation:"spin 0.8s linear infinite"}}/>}
          {loading?"Please wait…":t.cont}
        </button>
        {err.msg&&(
          <div style={{marginTop:10,padding:"11px 14px",background:"rgba(239,68,68,0.10)",border:"1.5px solid rgba(239,68,68,0.35)",borderRadius:11,display:"flex",alignItems:"center",gap:9}}>
            <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth={2.5} strokeLinecap="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            <span style={{color:"#EF4444",fontSize:13,fontWeight:600,flex:1}}>{err.msg}</span>
          </div>
        )}
        {isL&&<p style={{fontSize:11,color:th.tm,marginTop:8,textAlign:"center",lineHeight:1.5}}>Demo: phone <strong style={{color:th.acc}}>9999999999</strong> = Contractor · password <strong style={{color:th.acc}}>1234</strong></p>}
        <p style={{textAlign:"center",fontSize:13,color:th.tm,marginTop:20}}>
          {isL?t.noAcc:t.hasAcc}{" "}
          <button onClick={onSwitch} style={{background:"none",border:"none",color:th.acc,fontWeight:700,cursor:"pointer",fontSize:13,fontFamily:"inherit"}}>{isL?t.signup:t.login}</button>
        </p>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   LOCATION SELECT — shown after login
══════════════════════════════════════════ */
const CITIES=[
  {id:"mumbai",name:"Mumbai",sub:"Maharashtra",icon:"🏙️"},
  {id:"delhi",name:"Delhi",sub:"Delhi NCR",icon:"🏛️"},
  {id:"bangalore",name:"Bangalore",sub:"Karnataka",icon:"🌿"},
  {id:"hyderabad",name:"Hyderabad",sub:"Telangana",icon:"💎"},
  {id:"pune",name:"Pune",sub:"Maharashtra",icon:"🎓"},
  {id:"chennai",name:"Chennai",sub:"Tamil Nadu",icon:"🌊"},
  {id:"ahmedabad",name:"Ahmedabad",sub:"Gujarat",icon:"🏺"},
  {id:"kolkata",name:"Kolkata",sub:"West Bengal",icon:"🌸"},
];
const MUMBAI_AREAS=["Andheri West","Andheri East","Bandra","Powai","Thane","BKC","Kurla","Malad","Goregaon","Kandivali","Borivali","Dadar","Chembur","Mulund","Vikhroli","Ghatkopar","Santacruz","Jogeshwari","Khar","Vile Parle","Sion","Worli","Lower Parel","Matunga"];
const DELHI_AREAS=["Connaught Place","Dwarka","Rohini","Saket","Lajpat Nagar","Karol Bagh","Rajouri Garden","Janakpuri","Noida","Gurgaon","Faridabad","Greater Noida","Pitampura","Vasant Kunj","Mayur Vihar"];
const BANGALORE_AREAS=["Koramangala","Indiranagar","Whitefield","Electronic City","Marathahalli","JP Nagar","Jayanagar","Rajajinagar","Hebbal","Yelahanka","BTM Layout","HSR Layout","Bannerghatta","Bellandur"];
const AREA_MAP={mumbai:MUMBAI_AREAS,delhi:DELHI_AREAS,bangalore:BANGALORE_AREAS};

function LocationSelect({th,t,lang,user,dark,onDone}){
  const [step,setStep]=useState("city");
  const [city,setCity]=useState(null);
  const [area,setArea]=useState(null);
  const [radius,setRadius]=useState("5 km");
  const [locating,setLocating]=useState(false);
  const [q,setQ]=useState("");

  const areas=AREA_MAP[city?.id]||MUMBAI_AREAS;
  const filteredAreas=q?areas.filter(a=>a.toLowerCase().includes(q.toLowerCase())):areas;

  const useGPS=()=>{
    setLocating(true);
    if("geolocation" in navigator){
      navigator.geolocation.getCurrentPosition(
        ()=>{setLocating(false);onDone("Andheri West, Mumbai");},
        ()=>{setLocating(false);onDone("Mumbai");}
      );
    } else setTimeout(()=>{setLocating(false);onDone("Mumbai");},1200);
  };

  const bg=dark
    ?"linear-gradient(160deg,#04031A 0%,#0C0A2E 40%,#1B1870 75%,#3730A3 100%)"
    :"linear-gradient(160deg,#1E1B4B 0%,#312E81 38%,#4338CA 68%,#6366F1 100%)";

  return(
    <div style={{height:"100dvh",display:"flex",flexDirection:"column",background:bg,fontFamily:"'DM Sans',system-ui,sans-serif",position:"relative",overflow:"hidden"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600;700;800&family=DM+Serif+Display&display=swap');
        @keyframes locSpin{to{transform:rotate(360deg)}}
        @keyframes locFade{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
      `}</style>
      {/* bg blobs */}
      <div style={{position:"absolute",width:340,height:340,borderRadius:"50%",background:"rgba(99,102,241,0.20)",top:-100,right:-80,filter:"blur(80px)",pointerEvents:"none"}}/>
      <div style={{position:"absolute",width:260,height:260,borderRadius:"50%",background:"rgba(30,27,75,0.50)",bottom:60,left:-60,filter:"blur(65px)",pointerEvents:"none"}}/>
      <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(rgba(255,255,255,0.04) 1px,transparent 1px)",backgroundSize:"22px 22px",pointerEvents:"none"}}/>

      {/* Header */}
      <div style={{padding:"52px 22px 0",position:"relative",animation:"locFade 0.5s ease 0.05s both"}}>
        <div style={{width:48,height:48,borderRadius:14,background:"rgba(255,255,255,0.15)",border:"1px solid rgba(255,255,255,0.25)",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:16}}>
          <I n="pin" s={22} c="#fff" w={1.8}/>
        </div>
        <h2 style={{color:"#fff",fontSize:26,fontWeight:800,margin:"0 0 5px",letterSpacing:-0.8,fontFamily:"'DM Serif Display',serif"}}>
          {step==="city"?"Where are you based?":step==="area"?`Areas in ${city?.name}`:"Confirm your location"}
        </h2>
        <p style={{color:"rgba(255,255,255,0.55)",fontSize:13,margin:0}}>
          {step==="city"?"We'll show the right jobs near you":step==="area"?"Pick your neighbourhood":"Jobs within reach will be shown first"}
        </p>
      </div>

      {/* GPS Button */}
      <div style={{padding:"16px 22px 0",position:"relative"}}>
        <button onClick={useGPS} disabled={locating} style={{
          width:"100%",padding:"13px 16px",
          background:"rgba(255,255,255,0.11)",backdropFilter:"blur(16px)",
          border:"1.5px solid rgba(255,255,255,0.25)",borderRadius:16,cursor:"pointer",
          fontFamily:"inherit",display:"flex",alignItems:"center",gap:12,
          boxShadow:"0 4px 20px rgba(0,0,0,0.18)",
        }}>
          <div style={{width:36,height:36,borderRadius:10,background:"rgba(99,102,241,0.40)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
            {locating
              ?<div style={{width:16,height:16,borderRadius:"50%",border:"2.5px solid rgba(255,255,255,0.25)",borderTop:"2.5px solid #fff",animation:"locSpin 0.8s linear infinite"}}/>
              :<I n="locate" s={18} c="#fff" w={2}/>
            }
          </div>
          <div style={{flex:1,textAlign:"left"}}>
            <div style={{fontSize:14,fontWeight:700,color:"#fff"}}>{locating?"Detecting…":"Use my current location"}</div>
            <div style={{fontSize:11,color:"rgba(255,255,255,0.50)"}}>GPS auto-detect</div>
          </div>
          {!locating&&<I n="chevron" s={14} c="rgba(255,255,255,0.45)" w={2}/>}
        </button>
      </div>

      <div style={{display:"flex",alignItems:"center",gap:12,padding:"14px 22px 0",position:"relative"}}>
        <div style={{flex:1,height:1,background:"rgba(255,255,255,0.12)"}}/>
        <span style={{fontSize:11,color:"rgba(255,255,255,0.35)",fontWeight:600,letterSpacing:0.3}}>OR CHOOSE MANUALLY</span>
        <div style={{flex:1,height:1,background:"rgba(255,255,255,0.12)"}}/>
      </div>

      {/* Content scrollable */}
      <div style={{flex:1,overflowY:"auto",padding:"12px 22px 16px",position:"relative"}}>

        {step==="city"&&(
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,animation:"locFade 0.4s ease 0.1s both"}}>
            {CITIES.map(c=>(
              <button key={c.id} onClick={()=>{setCity(c);setStep("area");setQ("");}} style={{
                padding:"16px 14px",borderRadius:18,cursor:"pointer",fontFamily:"inherit",textAlign:"left",
                background:"rgba(255,255,255,0.09)",backdropFilter:"blur(12px)",
                border:"1.5px solid rgba(255,255,255,0.15)",
                display:"flex",flexDirection:"column",gap:5,
              }}>
                <span style={{fontSize:22}}>{c.icon}</span>
                <span style={{fontSize:14,fontWeight:800,color:"#fff",letterSpacing:-0.3}}>{c.name}</span>
                <span style={{fontSize:11,color:"rgba(255,255,255,0.45)"}}>{c.sub}</span>
              </button>
            ))}
          </div>
        )}

        {step==="area"&&(
          <div style={{animation:"locFade 0.4s ease 0.05s both"}}>
            <button onClick={()=>{setStep("city");setQ("");}} style={{
              display:"inline-flex",alignItems:"center",gap:7,
              background:"rgba(255,255,255,0.09)",border:"1px solid rgba(255,255,255,0.15)",
              borderRadius:10,padding:"7px 12px",cursor:"pointer",marginBottom:12,
              fontFamily:"inherit",color:"rgba(255,255,255,0.70)",fontSize:12,fontWeight:600,
            }}>
              <I n="back" s={12} c="rgba(255,255,255,0.70)" w={2.2}/>{city?.name} ·  Change
            </button>
            <div style={{
              display:"flex",alignItems:"center",
              background:"rgba(255,255,255,0.10)",backdropFilter:"blur(12px)",
              border:"1.5px solid rgba(255,255,255,0.18)",borderRadius:14,
              overflow:"hidden",marginBottom:12,
            }}>
              <div style={{padding:"0 12px 0 14px"}}><I n="search" s={14} c="rgba(255,255,255,0.45)" w={2}/></div>
              <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search area..."
                style={{flex:1,border:"none",outline:"none",fontSize:14,padding:"11px 0",background:"transparent",color:"#fff",fontFamily:"inherit"}}/>
              {q&&<button onClick={()=>setQ("")} style={{background:"none",border:"none",cursor:"pointer",padding:"0 12px"}}><I n="close" s={12} c="rgba(255,255,255,0.45)" w={2.5}/></button>}
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:7}}>
              {filteredAreas.map(a=>{
                const sel=area===a;
                return(
                  <button key={a} onClick={()=>{setArea(a);setStep("confirm");}} style={{
                    padding:"12px 15px",borderRadius:13,cursor:"pointer",fontFamily:"inherit",textAlign:"left",
                    background:sel?"rgba(99,102,241,0.32)":"rgba(255,255,255,0.07)",
                    border:`1.5px solid ${sel?"rgba(99,102,241,0.65)":"rgba(255,255,255,0.12)"}`,
                    display:"flex",alignItems:"center",gap:10,
                  }}>
                    <I n="pin" s={13} c={sel?"rgba(255,255,255,0.90)":"rgba(255,255,255,0.35)"} w={2}/>
                    <span style={{fontSize:14,fontWeight:600,color:"#fff",flex:1}}>{a}</span>
                    {sel&&<I n="check" s={13} c="#fff" w={2.5}/>}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step==="confirm"&&(
          <div style={{display:"flex",flexDirection:"column",gap:12,animation:"locFade 0.4s ease 0.05s both"}}>
            {/* Selected location card */}
            <div style={{background:"rgba(99,102,241,0.20)",backdropFilter:"blur(12px)",border:"1.5px solid rgba(99,102,241,0.45)",borderRadius:18,padding:"18px 16px"}}>
              <div style={{display:"flex",alignItems:"center",gap:12}}>
                <div style={{width:44,height:44,borderRadius:12,background:"rgba(99,102,241,0.50)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <I n="pin" s={20} c="#fff" w={2}/>
                </div>
                <div>
                  <p style={{margin:0,fontSize:11,color:"rgba(255,255,255,0.50)",fontWeight:700,textTransform:"uppercase",letterSpacing:0.5}}>Your location</p>
                  <h3 style={{margin:"2px 0 0",fontSize:18,fontWeight:800,color:"#fff",letterSpacing:-0.4}}>{area}</h3>
                  <p style={{margin:"1px 0 0",fontSize:12,color:"rgba(255,255,255,0.50)"}}>{city?.name} · {city?.sub}</p>
                </div>
              </div>
            </div>
            {/* Radius */}
            <div>
              <p style={{margin:"0 0 10px",fontSize:11,fontWeight:700,color:"rgba(255,255,255,0.50)",textTransform:"uppercase",letterSpacing:0.5}}>Search radius</p>
              <div style={{display:"flex",gap:8}}>
                {["2 km","5 km","10 km","Any"].map(r=>{
                  const on=radius===r;
                  return(
                    <button key={r} onClick={()=>setRadius(r)} style={{
                      flex:1,padding:"10px 4px",borderRadius:12,fontFamily:"inherit",
                      background:on?"rgba(99,102,241,0.40)":"rgba(255,255,255,0.08)",
                      border:`1.5px solid ${on?"rgba(99,102,241,0.70)":"rgba(255,255,255,0.14)"}`,
                      color:on?"#fff":"rgba(255,255,255,0.55)",fontSize:12,fontWeight:on?700:500,cursor:"pointer",
                    }}>{r}</button>
                  );
                })}
              </div>
            </div>
            <button onClick={()=>setStep("area")} style={{
              padding:"11px",background:"rgba(255,255,255,0.08)",border:"1px solid rgba(255,255,255,0.14)",
              borderRadius:13,color:"rgba(255,255,255,0.60)",fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:"inherit",
              display:"flex",alignItems:"center",justifyContent:"center",gap:6,
            }}>
              <I n="back" s={13} c="rgba(255,255,255,0.60)" w={2}/> Change area
            </button>
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <div style={{padding:"0 22px 48px",position:"relative"}}>
        {step==="confirm"&&(
          <button onClick={()=>onDone(area+", "+city?.name)} style={{
            width:"100%",padding:"16px",background:"rgba(255,255,255,0.96)",color:"#3730A3",
            border:"none",borderRadius:16,fontSize:16,fontWeight:800,cursor:"pointer",
            fontFamily:"inherit",boxShadow:"0 8px 30px rgba(0,0,0,0.22)",marginBottom:10,
          }}>
            Confirm — {area}, {city?.name}
          </button>
        )}
        <button onClick={()=>onDone("Mumbai")} style={{
          width:"100%",padding:"13px",background:"rgba(255,255,255,0.08)",backdropFilter:"blur(8px)",
          color:"rgba(255,255,255,0.55)",border:"1px solid rgba(255,255,255,0.14)",
          borderRadius:14,fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:"inherit",
        }}>
          Skip for now
        </button>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   BOTTOM NAV — always sticky
══════════════════════════════════════════ */
function BottomNav({th,t,role,active,onChange,connectBadge}){
  const lTabs=[{id:"home",ic:"home",lb:t.home},{id:"apply",ic:"apply",lb:t.apply},{id:"connect",ic:"connect",lb:t.connect,badge:connectBadge}];
  const cTabs=[{id:"home",ic:"board",lb:t.dashboard},{id:"post",ic:"post",lb:t.post},{id:"connect",ic:"connect",lb:t.connect}];
  const tabs=role==="contractor"?cTabs:lTabs;
  return(
    <div style={{background:th.navBg,backdropFilter:"blur(20px)",WebkitBackdropFilter:"blur(20px)",borderTop:`1px solid ${th.navBdr}`,display:"flex",flexShrink:0,paddingBottom:"env(safe-area-inset-bottom,0)",boxShadow:`0 -2px 20px ${th.sh}`}}>
      {tabs.map(tab=>{
        const on=active===tab.id;
        return(
          <button key={tab.id} onClick={()=>onChange(tab.id)} style={{flex:1,background:"none",border:"none",color:on?th.navOn:th.navOff,padding:"10px 4px 11px",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:3,position:"relative",fontFamily:"inherit"}}>
            {on&&<div style={{position:"absolute",top:0,left:"50%",transform:"translateX(-50%)",width:32,height:3,borderRadius:"0 0 4px 4px",background:th.navOn}}/>}
            <div style={{position:"relative",width:36,height:36,display:"flex",alignItems:"center",justifyContent:"center",borderRadius:12,background:on?th.acl:"transparent"}}>
              <I n={tab.ic} s={21} c={on?th.navOn:th.navOff} w={on?2.2:1.7}/>
              {tab.badge>0&&<span style={{position:"absolute",top:2,right:2,background:RED,color:"#fff",borderRadius:"50%",width:15,height:15,fontSize:8,fontWeight:800,display:"flex",alignItems:"center",justifyContent:"center",border:`2px solid ${th.navBg}`}}>{tab.badge}</span>}
            </div>
            <span style={{fontSize:10,fontWeight:on?700:500}}>{tab.lb}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ══════════════════════════════════════════
   SETTINGS NOTIFICATION ROW — top-level so useState is legal
══════════════════════════════════════════ */
function SettingsNRow({ic,title,sub,th,ACC,ACC2,GRN}){
  const [on,setOn]=useState(true);
  return(
    <div style={{padding:"13px 18px",borderBottom:`1px solid ${th.bdrl}`,display:"flex",alignItems:"center",gap:13}}>
      <div style={{width:36,height:36,borderRadius:10,background:th.acl,border:`1px solid ${th.bdr}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><I n={ic} s={15} c={th.acc} w={2}/></div>
      <div style={{flex:1}}><div style={{fontSize:14,fontWeight:600,color:th.t1}}>{title}</div><div style={{fontSize:12,color:th.tm}}>{sub}</div></div>
      <div onClick={()=>setOn(v=>!v)} style={{width:50,height:27,borderRadius:14,background:on?GRN:"rgba(200,200,220,0.45)",border:`1.5px solid ${on?"#059669":th.bdr}`,position:"relative",cursor:"pointer",flexShrink:0,transition:"background 0.28s"}}>
        <div style={{position:"absolute",top:2,left:on?"25px":"2px",width:19,height:19,borderRadius:"50%",background:"#fff",transition:"left 0.28s cubic-bezier(0.34,1.06,0.64,1)"}}/>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   FAQ ITEM — top-level so useState is legal
══════════════════════════════════════════ */
function HelpFaqItem({q,a,th}){
  const [open,setOpen]=useState(false);
  return(
    <div style={{marginBottom:8,borderRadius:13,border:`1px solid ${th.bdr}`,overflow:"hidden",boxShadow:`0 2px 8px ${th.sh}`}}>
      <button onClick={()=>setOpen(v=>!v)} style={{width:"100%",padding:"13px 15px",background:th.card,border:"none",cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,textAlign:"left"}}>
        <span style={{fontSize:13,fontWeight:700,color:th.t1,flex:1,lineHeight:1.4}}>{q}</span>
        <I n="chevron" s={13} c={th.tm} w={2} style={{transform:open?"rotate(90deg)":"rotate(0deg)",transition:"transform 0.22s",flexShrink:0}}/>
      </button>
      {open&&(
        <div style={{padding:"0 15px 14px",background:th.sub,borderTop:`1px solid ${th.bdrl}`}}>
          <p style={{margin:"10px 0 0",fontSize:13,color:th.t2,lineHeight:1.65}}>{a}</p>
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════
   PROFILE DRAWER — full working version
══════════════════════════════════════════ */
function ProfileDrawer({th,css,t,user,dark,setDark,lang,setLang,onClose,onLogout,savedCount,onSaved,onUpdateProfile}){
  const [subView,setSubView]=useState(null);
  // Photo upload state (hoisted to top so hooks are always called)
  const fileInputRef = useRef(null);
  const [photoPreview, setPhotoPreview] = useState(user?.avatarImg||null);
  const [photoUploading, setPhotoUploading] = useState(false);
  const [pickedColor, setPickedColor] = useState(user?.avatarColor||ACC);
  const [editF,setEditF]=useState({
    name:user?.name||"",
    email:user?.email||"",
    bio:user?.bio||"",
    city:user?.city||"Mumbai",
    area:user?.area||"",
    skills:(user?.skills||[]).join(", "),
  });
  const [savingEdit,setSavingEdit]=useState(false);
  const [editDone,setEditDone]=useState(false);
  const [avatarColor,setAvatarColor]=useState(user?.avatarColor||ACC);

  const initials=(user?.name||"?").split(" ").map(w=>w[0]).join("").toUpperCase().slice(0,2);
  const PALETTE=[ACC,"#8B5CF6","#EC4899","#F59E0B","#10B981","#3B82F6","#EF4444","#0EA5E9","#14B8A6","#F97316"];

  const saveEdit=()=>{
    setSavingEdit(true);
    const skillArr=editF.skills.split(",").map(s=>s.trim()).filter(Boolean);
    onUpdateProfile&&onUpdateProfile({
      name:editF.name.trim()||user.name,
      email:editF.email.trim(),
      bio:editF.bio.trim(),
      city:editF.city.trim(),
      area:editF.area.trim(),
      skills:skillArr,
      avatarColor,
    });
    setTimeout(()=>{setSavingEdit(false);setEditDone(true);setTimeout(()=>{setEditDone(false);setSubView(null);},900);},700);
  };

  /* Shared back-header for sub-screens */
  const SubHdr=({title})=>(
    <div style={{display:"flex",alignItems:"center",gap:12,padding:"16px 18px 13px",borderBottom:`1px solid ${th.bdrl}`,flexShrink:0,background:th.drawer}}>
      <button onClick={()=>setSubView(null)} style={{width:34,height:34,borderRadius:10,background:th.acl,border:`1px solid ${th.bdr}`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>
        <I n="back" s={14} c={th.acc} w={2.2}/>
      </button>
      <h3 style={{margin:0,fontSize:16,fontWeight:800,color:th.t1,letterSpacing:-0.3}}>{title}</h3>
    </div>
  );

  const Panel=({children})=>(
    <div style={{position:"fixed",inset:0,zIndex:350,display:"flex"}}>
      <div onClick={onClose} style={{flex:1,background:"rgba(0,0,0,0.55)",backdropFilter:"blur(4px)"}}/>
      <div style={{width:"88%",maxWidth:360,background:th.drawer,height:"100%",display:"flex",flexDirection:"column",overflowY:"auto",boxShadow:"5px 0 40px rgba(0,0,0,0.35)",borderRight:`1px solid ${th.bdr}`,order:-1}}>
        {children}
      </div>
    </div>
  );

  /* ── MY PROFILE ── */
  if(subView==="profile") return(
    <Panel>
      <SubHdr title="My Profile"/>
      <div style={{padding:"20px 18px 40px"}}>
        {/* Avatar */}
        <div style={{display:"flex",justifyContent:"center",marginBottom:22}}>
          <div onClick={()=>setSubView("photo")} style={{position:"relative",cursor:"pointer"}}>
            <div style={{width:86,height:86,borderRadius:"50%",background:`linear-gradient(135deg,${avatarColor},${avatarColor}bb)`,border:`3px solid ${th.bdr}`,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:`0 8px 28px ${avatarColor}44`}}>
              <span style={{fontSize:30,fontWeight:900,color:"#fff"}}>{initials}</span>
            </div>
            <div style={{position:"absolute",bottom:2,right:2,width:24,height:24,borderRadius:"50%",background:ACC,display:"flex",alignItems:"center",justifyContent:"center",border:"2px solid #fff"}}>
              <I n="camera" s={11} c="#fff" w={2.5}/>
            </div>
          </div>
        </div>
        {/* Info rows */}
        {[
          ["profile","Name",user?.name||"—"],
          ["phone","Phone",user?.phone||"—"],
          ["send","Email",user?.email||"Not set"],
          ["people","Role",(user?.role||"laborer").charAt(0).toUpperCase()+(user?.role||"laborer").slice(1)],
          ["pin","City",user?.city||"Not set"],
          ["locate","Area",user?.area||"Not set"],
          ["star","Rating",`${user?.rating||5} ★`],
          ["clock","Member since",user?.joinedAt?new Date(user.joinedAt).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}):"—"],
        ].map(([ic,lb,val])=>(
          <div key={lb} style={{display:"flex",alignItems:"center",gap:12,padding:"11px 0",borderBottom:`1px solid ${th.bdrl}`}}>
            <div style={{width:34,height:34,borderRadius:9,background:th.acl,border:`1px solid ${th.bdr}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
              <I n={ic} s={14} c={th.acc} w={2}/>
            </div>
            <div style={{flex:1}}>
              <p style={{margin:0,fontSize:10,color:th.tm,fontWeight:700,textTransform:"uppercase",letterSpacing:0.4}}>{lb}</p>
              <p style={{margin:"2px 0 0",fontSize:14,fontWeight:600,color:th.t1}}>{val}</p>
            </div>
          </div>
        ))}
        {/* Bio */}
        {user?.bio?(
          <div style={{marginTop:14,padding:"13px 14px",background:th.sub,borderRadius:13,border:`1px solid ${th.bdr}`}}>
            <p style={{margin:"0 0 4px",fontSize:10,color:th.tm,fontWeight:700,textTransform:"uppercase",letterSpacing:0.4}}>About</p>
            <p style={{margin:0,fontSize:13,color:th.t2,lineHeight:1.65}}>{user.bio}</p>
          </div>
        ):null}
        {/* Skills */}
        {(user?.skills||[]).length>0?(
          <div style={{marginTop:14}}>
            <p style={{margin:"0 0 8px",fontSize:10,color:th.tm,fontWeight:700,textTransform:"uppercase",letterSpacing:0.4}}>Skills</p>
            <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
              {user.skills.map((sk,i)=>(
                <span key={i} style={{padding:"5px 13px",background:th.acl,border:`1px solid ${th.bdr}`,borderRadius:20,fontSize:12,fontWeight:600,color:th.act}}>{sk}</span>
              ))}
            </div>
          </div>
        ):null}
        {/* Penalty warning */}
        {(user?.penalties||0)>0?(
          <div style={{marginTop:14,padding:"11px 14px",background:th.warnBg,borderRadius:12,border:`1px solid ${th.warn}44`,display:"flex",alignItems:"center",gap:10}}>
            <I n="warn" s={16} c={th.warn} w={2}/>
            <p style={{margin:0,fontSize:13,color:th.warn,fontWeight:600}}>{user.penalties} no-show penalt{user.penalties===1?"y":"ies"} recorded</p>
          </div>
        ):null}
        <button onClick={()=>setSubView("edit")} style={{width:"100%",marginTop:20,padding:"14px",background:`linear-gradient(135deg,${ACC2},${ACC})`,border:"none",borderRadius:14,color:"#fff",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",justifyContent:"center",gap:8,boxShadow:`0 6px 22px rgba(99,102,241,0.38)`}}>
          <I n="edit" s={15} c="#fff" w={2}/>Edit Profile
        </button>
      </div>
    </Panel>
  );

  /* ── EDIT PROFILE ── */
  if(subView==="edit") return(
    <Panel>
      <SubHdr title="Edit Profile"/>
      <div style={{padding:"16px 18px 48px",display:"flex",flexDirection:"column",gap:16,overflowY:"auto"}}>
        {/* Avatar preview + color */}
        <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:10}}>
          <div style={{width:72,height:72,borderRadius:"50%",background:`linear-gradient(135deg,${avatarColor},${avatarColor}bb)`,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:`0 6px 22px ${avatarColor}44`,border:`3px solid ${th.bdr}`}}>
            <span style={{fontSize:26,fontWeight:900,color:"#fff"}}>{(editF.name||user?.name||"?").split(" ").map(w=>w[0]).join("").toUpperCase().slice(0,2)}</span>
          </div>
          <p style={{margin:0,fontSize:11,color:th.tm}}>Choose avatar colour</p>
          <div style={{display:"flex",gap:8,flexWrap:"wrap",justifyContent:"center"}}>
            {PALETTE.map(c=>(
              <button key={c} onClick={()=>setAvatarColor(c)} style={{width:30,height:30,borderRadius:"50%",background:c,border:avatarColor===c?`3px solid ${th.t1}`:"3px solid transparent",cursor:"pointer",boxShadow:avatarColor===c?`0 0 0 2px ${th.bgPage},0 0 0 5px ${c}55`:"none",transition:"all 0.15s"}}/>
            ))}
          </div>
        </div>

        {/* Editable fields */}
        {[
          {key:"name",label:"Full Name",ph:"Your full name",type:"text",ic:"profile"},
          {key:"email",label:"Email Address",ph:"you@example.com",type:"email",ic:"send"},
          {key:"city",label:"City",ph:"Mumbai, Delhi…",type:"text",ic:"pin"},
          {key:"area",label:"Area / Locality",ph:"Andheri West, Bandra…",type:"text",ic:"locate"},
        ].map(({key,label,ph,type,ic})=>(
          <div key={key}>
            <p style={{margin:"0 0 6px",fontSize:10,fontWeight:700,color:th.tm,textTransform:"uppercase",letterSpacing:0.5}}>{label}</p>
            <div style={{display:"flex",alignItems:"center",gap:10,background:th.card,border:`1.5px solid ${th.bdr}`,borderRadius:13,padding:"12px 14px",boxShadow:`0 2px 8px ${th.sh}`}}
              onFocus={e=>e.currentTarget.style.borderColor=ACC}
              onBlur={e=>e.currentTarget.style.borderColor=th.bdr}>
              <I n={ic} s={15} c={th.acc} w={2}/>
              <input
                value={editF[key]}
                onChange={e=>setEditF(p=>({...p,[key]:e.target.value}))}
                placeholder={ph} type={type}
                style={{flex:1,border:"none",outline:"none",fontSize:14,color:th.t1,background:"transparent",fontFamily:"inherit"}}
              />
            </div>
          </div>
        ))}

        {/* Bio */}
        <div>
          <p style={{margin:"0 0 6px",fontSize:10,fontWeight:700,color:th.tm,textTransform:"uppercase",letterSpacing:0.5}}>Bio / About Me</p>
          <textarea
            value={editF.bio}
            onChange={e=>setEditF(p=>({...p,bio:e.target.value}))}
            placeholder="Tell contractors a bit about yourself, your experience…"
            rows={3}
            style={{width:"100%",padding:"12px 14px",background:th.card,border:`1.5px solid ${th.bdr}`,borderRadius:13,fontSize:14,color:th.t1,fontFamily:"inherit",outline:"none",resize:"none",boxSizing:"border-box",lineHeight:1.65}}
            onFocus={e=>{e.target.style.borderColor=ACC;e.target.style.boxShadow=`0 0 0 3px rgba(99,102,241,0.12)`;}}
            onBlur={e=>{e.target.style.borderColor=th.bdr;e.target.style.boxShadow="none";}}
          />
        </div>

        {/* Skills */}
        <div>
          <p style={{margin:"0 0 6px",fontSize:10,fontWeight:700,color:th.tm,textTransform:"uppercase",letterSpacing:0.5}}>Skills (comma-separated)</p>
          <div style={{display:"flex",alignItems:"center",gap:10,background:th.card,border:`1.5px solid ${th.bdr}`,borderRadius:13,padding:"12px 14px"}}>
            <I n="tool" s={15} c={th.acc} w={2}/>
            <input
              value={editF.skills}
              onChange={e=>setEditF(p=>({...p,skills:e.target.value}))}
              placeholder="Mason, Plumbing, Electrical…"
              style={{flex:1,border:"none",outline:"none",fontSize:14,color:th.t1,background:"transparent",fontFamily:"inherit"}}
              onFocus={e=>e.target.closest("div").style.borderColor=ACC}
              onBlur={e=>e.target.closest("div").style.borderColor=th.bdr}
            />
          </div>
          {/* Skill tags preview */}
          {editF.skills&&(
            <div style={{display:"flex",flexWrap:"wrap",gap:5,marginTop:8}}>
              {editF.skills.split(",").map(s=>s.trim()).filter(Boolean).map((sk,i)=>(
                <span key={i} style={{padding:"3px 11px",background:th.acl,border:`1px solid ${th.bdr}`,borderRadius:20,fontSize:12,fontWeight:600,color:th.act}}>{sk}</span>
              ))}
            </div>
          )}
        </div>

        {/* Language */}
        <div>
          <p style={{margin:"0 0 8px",fontSize:10,fontWeight:700,color:th.tm,textTransform:"uppercase",letterSpacing:0.5}}>App Language</p>
          <div style={{display:"flex",gap:8}}>
            {[["en","English 🇬🇧"],["hi","हिंदी 🇮🇳"]].map(([lv,ll])=>(
              <button key={lv} onClick={()=>setLang(lv)} style={{flex:1,padding:"11px",borderRadius:12,cursor:"pointer",fontFamily:"inherit",background:lang===lv?`linear-gradient(135deg,${ACC2},${ACC})`:th.card,border:`1.5px solid ${lang===lv?ACC:th.bdr}`,color:lang===lv?"#fff":th.t2,fontSize:13,fontWeight:700,boxShadow:lang===lv?`0 4px 14px rgba(99,102,241,0.35)`:"none"}}>{ll}</button>
            ))}
          </div>
        </div>

        {/* Save */}
        <button onClick={saveEdit} disabled={savingEdit} style={{width:"100%",padding:"15px",background:editDone?GRN:savingEdit?"rgba(99,102,241,0.6)":`linear-gradient(135deg,${ACC2},${ACC})`,border:"none",borderRadius:14,color:"#fff",fontSize:15,fontWeight:700,cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",justifyContent:"center",gap:9,boxShadow:`0 6px 22px rgba(99,102,241,0.35)`,transition:"background 0.3s"}}>
          {editDone?(<><I n="check" s={16} c="#fff" w={2.5}/>Saved!</>):savingEdit?(<><div style={{width:16,height:16,borderRadius:"50%",border:"2.5px solid rgba(255,255,255,0.35)",borderTop:"2.5px solid #fff",animation:"spin 0.8s linear infinite"}}/>Saving…</>):(<><I n="check" s={16} c="#fff" w={2}/>Save Changes</>)}
        </button>
      </div>
    </Panel>
  );

  /* ── PHOTO — real upload from device + colour picker ── */
  if(subView==="photo"){
    // All state/refs hoisted above — just define handlers here
    const handleFile = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      if (file.size > 5 * 1024 * 1024) { alert("Image must be under 5MB"); return; }
      setPhotoUploading(true);
      const reader = new FileReader();
      reader.onload = (ev) => { setPhotoPreview(ev.target.result); setPhotoUploading(false); };
      reader.onerror = () => setPhotoUploading(false);
      reader.readAsDataURL(file);
    };

    const applyPhoto = () => {
      onUpdateProfile && onUpdateProfile({ avatarImg: photoPreview, avatarColor: pickedColor });
      setAvatarColor(pickedColor);
      setSubView(null);
    };

    return(
      <Panel>
        <SubHdr title="Profile Photo"/>
        <div style={{padding:"24px 18px 40px",display:"flex",flexDirection:"column",alignItems:"center",gap:18}}>
          {/* Avatar preview */}
          <div style={{position:"relative",cursor:"pointer"}} onClick={()=>fileInputRef.current?.click()}>
            <div style={{width:110,height:110,borderRadius:"50%",overflow:"hidden",background:`linear-gradient(135deg,${pickedColor},${pickedColor}bb)`,border:`3px solid ${th.bdr}`,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:`0 10px 36px ${pickedColor}55`}}>
              {photoPreview
                ? <img src={photoPreview} style={{width:"100%",height:"100%",objectFit:"cover"}} alt="avatar"/>
                : <span style={{fontSize:38,fontWeight:900,color:"#fff"}}>{initials}</span>
              }
            </div>
            <div style={{position:"absolute",bottom:4,right:4,width:30,height:30,borderRadius:"50%",background:`linear-gradient(135deg,${ACC2},${ACC})`,display:"flex",alignItems:"center",justifyContent:"center",border:"2.5px solid #fff",boxShadow:"0 2px 10px rgba(99,102,241,0.45)"}}>
              {photoUploading
                ? <div style={{width:14,height:14,borderRadius:"50%",border:"2px solid rgba(255,255,255,0.4)",borderTop:"2px solid #fff",animation:"spin 0.8s linear infinite"}}/>
                : <I n="camera" s={13} c="#fff" w={2.5}/>
              }
            </div>
          </div>

          {/* Hidden file input */}
          <input ref={fileInputRef} type="file" accept="image/*" capture="user"
            style={{display:"none"}} onChange={handleFile}/>

          {/* Upload buttons */}
          <div style={{display:"flex",gap:10,width:"100%"}}>
            <button onClick={()=>{
                if(!fileInputRef.current) return;
                fileInputRef.current.setAttribute("capture","environment");
                fileInputRef.current.value="";
                fileInputRef.current.click();
              }}
              style={{flex:1,padding:"12px 8px",borderRadius:13,border:`1.5px solid ${th.bdr}`,background:th.card,color:th.t1,fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",justifyContent:"center",gap:7}}>
              <I n="camera" s={15} c={th.acc} w={2}/>Camera
            </button>
            <button onClick={()=>{
                if(!fileInputRef.current) return;
                fileInputRef.current.removeAttribute("capture");
                fileInputRef.current.value="";
                fileInputRef.current.click();
              }}
              style={{flex:1,padding:"12px 8px",borderRadius:13,border:`1.5px solid ${th.bdr}`,background:th.card,color:th.t1,fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",justifyContent:"center",gap:7}}>
              <I n="image" s={15} c={th.acc} w={2}/>Gallery / File
            </button>
          </div>

          {photoPreview&&(
            <button onClick={()=>setPhotoPreview(null)} style={{width:"100%",padding:"10px",borderRadius:12,border:`1.5px solid ${th.err}44`,background:th.errBg,color:th.err,fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",justifyContent:"center",gap:7}}>
              <I n="close" s={13} c={th.err} w={2.5}/>Remove Photo
            </button>
          )}

          {/* Colour picker fallback */}
          <div style={{width:"100%"}}>
            <p style={{margin:"0 0 10px",fontSize:11,fontWeight:700,color:th.tm,textTransform:"uppercase",letterSpacing:0.5}}>Or choose avatar colour</p>
            <div style={{display:"flex",gap:9,flexWrap:"wrap",justifyContent:"center"}}>
              {PALETTE.map(c=>(
                <button key={c} onClick={()=>setPickedColor(c)} style={{width:40,height:40,borderRadius:"50%",background:c,border:pickedColor===c?`4px solid ${th.t1}`:"4px solid transparent",cursor:"pointer",boxShadow:pickedColor===c?`0 0 0 3px ${th.bgPage},0 0 0 6px ${c}66`:"none",transition:"all 0.16s"}}/>
              ))}
            </div>
          </div>

          <button onClick={applyPhoto} style={{width:"100%",padding:"14px",background:`linear-gradient(135deg,${ACC2},${ACC})`,border:"none",borderRadius:14,color:"#fff",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit",boxShadow:`0 6px 22px rgba(99,102,241,0.38)`,display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
            <I n="check" s={15} c="#fff" w={2}/>Save Photo
          </button>
        </div>
      </Panel>
    );
  }

  /* ── SETTINGS ── */
  if(subView==="settings") return(
    <Panel>
      <SubHdr title="Settings"/>
      <div style={{paddingBottom:40}}>
        {/* Theme */}
        <div style={{padding:"14px 18px",borderBottom:`1px solid ${th.bdrl}`,display:"flex",alignItems:"center",gap:13}}>
          <div style={{width:36,height:36,borderRadius:10,background:th.acl,border:`1px solid ${th.bdr}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><I n={dark?"sun":"moon"} s={16} c={th.acc} w={2}/></div>
          <div style={{flex:1}}><div style={{fontSize:14,fontWeight:600,color:th.t1}}>Dark Mode</div><div style={{fontSize:12,color:th.tm}}>{dark?"Active — deep navy bg":"Inactive — bright white"}</div></div>
          <div onClick={()=>setDark(d=>!d)} style={{width:50,height:27,borderRadius:14,background:dark?ACC:"rgba(200,200,220,0.45)",border:`1.5px solid ${dark?ACC2:th.bdr}`,position:"relative",cursor:"pointer",flexShrink:0,transition:"background 0.28s",boxShadow:dark?`0 0 14px rgba(99,102,241,0.42)`:"none"}}>
            <div style={{position:"absolute",top:2,left:dark?"25px":"2px",width:19,height:19,borderRadius:"50%",background:"#fff",boxShadow:"0 2px 6px rgba(0,0,0,0.22)",transition:"left 0.28s cubic-bezier(0.34,1.06,0.64,1)"}}/>
          </div>
        </div>
        {/* Language */}
        <div style={{padding:"14px 18px",borderBottom:`1px solid ${th.bdrl}`}}>
          <p style={{margin:"0 0 10px",fontSize:10,fontWeight:700,color:th.tm,textTransform:"uppercase",letterSpacing:0.5}}>Language</p>
          <div style={{display:"flex",gap:8}}>
            {[["en","English"],["hi","हिंदी"]].map(([lv,ll])=>(
              <button key={lv} onClick={()=>setLang(lv)} style={{flex:1,padding:"10px",borderRadius:11,cursor:"pointer",fontFamily:"inherit",background:lang===lv?`linear-gradient(135deg,${ACC2},${ACC})`:th.sub,border:`1.5px solid ${lang===lv?ACC:th.bdr}`,color:lang===lv?"#fff":th.t2,fontSize:13,fontWeight:700}}>{ll}</button>
            ))}
          </div>
        </div>
        {/* Notifications */}
        <SettingsNRow ic="bell"   title="Job Notifications"   sub="New jobs near you"        th={th} ACC={ACC} ACC2={ACC2} GRN={GRN}/>
        <SettingsNRow ic="send"   title="Application Updates"  sub="Accept / reject alerts"  th={th} ACC={ACC} ACC2={ACC2} GRN={GRN}/>
        <SettingsNRow ic="warn"   title="Penalty Alerts"      sub="No-show reminders"        th={th} ACC={ACC} ACC2={ACC2} GRN={GRN}/>
        <SettingsNRow ic="people" title="Contractor Invites"   sub="Direct invite alerts"    th={th} ACC={ACC} ACC2={ACC2} GRN={GRN}/>
        {/* Privacy */}
        <div style={{padding:"16px 18px"}}>
          <p style={{margin:"0 0 10px",fontSize:10,fontWeight:700,color:th.tm,textTransform:"uppercase",letterSpacing:0.5}}>Account</p>
          <button style={{width:"100%",padding:"13px",background:th.errBg,border:`1px solid ${th.err}33`,borderRadius:13,color:th.err,fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
            <I n="lock" s={14} c={th.err} w={2}/>Delete My Account
          </button>
        </div>
      </div>
    </Panel>
  );

  /* ── HELP & SUPPORT ── */
  if(subView==="help") return(
    <Panel>
      <SubHdr title="Help & Support"/>
      <div style={{padding:"16px 18px 40px"}}>
        {/* FAQ */}
        {[
          {q:"How does OTP attendance work?",a:"2 hours before reporting time, your 6-digit OTP unlocks automatically. Show this code to the contractor when you arrive to mark yourself present."},
          {q:"What happens if I miss a job?",a:"A no-show penalty is added to your profile. 5 no-shows trigger a permanent account suspension. Always notify the contractor in advance if you cannot attend."},
          {q:"How is payment handled?",a:"Payment is arranged directly between you and the contractor. The wage shown in each listing is the agreed daily rate. Helpoo records this for reference."},
          {q:"How are ratings calculated?",a:"After a job is verified via OTP, contractors can rate workers 1–5 stars. Your profile rating is the average across all completed jobs."},
          {q:"Can I apply to multiple jobs?",a:"Yes. Once applied, the job moves to your Applications tab and disappears from the home feed so you are not double-booked."},
          {q:"How do contractor invites work?",a:"Contractors can directly invite you to jobs. Invites appear in the Connect tab. Accept to add the job to your Applications with OTP access ready."},
          {q:"Can I cancel an application?",a:"Contact the contractor via the message button on your application card as early as possible if you can no longer attend."},
          {q:"Is my phone number safe?",a:"Your phone number is only visible to contractors whose jobs you applied to. It is never shared publicly or sold to third parties."},
        ].map((f,i)=><HelpFaqItem key={i} q={f.q} a={f.a} th={th}/>)}
        {/* Contact box */}
        <div style={{marginTop:18,padding:"16px",background:th.acl,borderRadius:14,border:`1px solid ${th.bdr}`}}>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
            <div style={{width:36,height:36,borderRadius:10,background:`linear-gradient(135deg,${ACC2},${ACC})`,display:"flex",alignItems:"center",justifyContent:"center"}}>
              <I n="chat" s={15} c="#fff" w={2}/>
            </div>
            <div>
              <p style={{margin:0,fontSize:13,fontWeight:700,color:th.t1}}>Still need help?</p>
              <p style={{margin:0,fontSize:11,color:th.tm}}>Mon–Sat · 9am–7pm IST</p>
            </div>
          </div>
          <button style={{width:"100%",padding:"12px",background:`linear-gradient(135deg,${ACC2},${ACC})`,border:"none",borderRadius:12,color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",justifyContent:"center",gap:7,boxShadow:`0 4px 16px rgba(99,102,241,0.36)`}}>
            <I n="chat" s={13} c="#fff" w={2}/>Chat with Support
          </button>
        </div>
      </div>
    </Panel>
  );

  /* ── ABOUT / VERSION ── */
  if(subView==="version") return(
    <Panel>
      <SubHdr title="About Helpoo"/>
      <div style={{padding:"28px 18px 40px",display:"flex",flexDirection:"column",alignItems:"center",gap:18}}>
        {/* Logo */}
        <div style={{width:84,height:84,borderRadius:24,background:`linear-gradient(135deg,${ACC2},${ACC})`,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:`0 14px 36px rgba(99,102,241,0.44)`,border:"3px solid rgba(255,255,255,0.18)"}}>
          <svg width="46" height="52" viewBox="0 0 56 64" fill="none">
            <path d="M20 18 L20 10 Q20 3 28 3 Q36 3 36 10 L36 18" stroke="rgba(255,255,255,0.95)" strokeWidth="3" strokeLinecap="round" fill="none"/>
            <rect x="2" y="18" width="52" height="40" rx="8" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.95)" strokeWidth="2.5"/>
            <rect x="21" y="14" width="14" height="9" rx="3" fill="none" stroke="rgba(255,255,255,0.90)" strokeWidth="2"/>
            <line x1="2" y1="37" x2="54" y2="37" stroke="rgba(255,255,255,0.35)" strokeWidth="1.8"/>
          </svg>
        </div>
        <div style={{textAlign:"center"}}>
          <h2 style={{margin:"0 0 4px",fontSize:26,fontWeight:900,color:th.t1,letterSpacing:-0.6}}>Helpoo</h2>
          <p style={{margin:"0 0 2px",fontSize:13,color:th.acc,fontWeight:700}}>Version 1.0.0 · Build 100</p>
          <p style={{margin:0,fontSize:12,color:th.tm}}>Find Work. Hire Right.</p>
        </div>
        <div style={{width:"100%"}}>
          {[
            ["bolt","Stack","React 18 + Capacitor PWA"],
            ["shield","Security","OTP-based attendance"],
            ["locate","Region","India — major cities"],
            ["people","Users","Laborers & Contractors"],
            ["star","Backend","Supabase + localStorage"],
          ].map(([ic,lb,val])=>(
            <div key={lb} style={{display:"flex",alignItems:"center",gap:12,padding:"11px 0",borderBottom:`1px solid ${th.bdrl}`}}>
              <div style={{width:34,height:34,borderRadius:9,background:th.acl,border:`1px solid ${th.bdr}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><I n={ic} s={14} c={th.acc} w={2}/></div>
              <div>
                <p style={{margin:0,fontSize:10,color:th.tm,fontWeight:700,textTransform:"uppercase",letterSpacing:0.4}}>{lb}</p>
                <p style={{margin:"1px 0 0",fontSize:13,fontWeight:600,color:th.t1}}>{val}</p>
              </div>
            </div>
          ))}
        </div>
        <p style={{fontSize:11,color:th.tm,textAlign:"center",lineHeight:1.7,marginTop:4}}>
          © 2025 Helpoo Technologies Pvt. Ltd.<br/>
          All rights reserved. Made with ♥ in India.
        </p>
      </div>
    </Panel>
  );

  /* ─────────────────────────────────────────
     MAIN DRAWER (default view)
  ───────────────────────────────────────── */
  const menuItems=[
    {ic:"profile",  label:"My Profile",                  action:()=>setSubView("profile")},
    {ic:"edit",     label:"Edit Profile",                action:()=>setSubView("edit")},
    {ic:"camera",   label:"Profile Photo",               action:()=>setSubView("photo")},
    {ic:"bookmark", label:`Saved Jobs (${savedCount})`,  action:()=>{onClose();onSaved();}},
    {ic:"settings", label:"Settings",                    action:()=>setSubView("settings")},
    {ic:"chat",     label:"Help & Support",              action:()=>setSubView("help")},
    {ic:"info",     label:"About Helpoo",                action:()=>setSubView("version")},
  ];
  return(
    <div style={{position:"fixed",inset:0,zIndex:300,display:"flex"}}>
      <div onClick={onClose} style={{flex:1,background:"rgba(0,0,0,0.52)",backdropFilter:"blur(4px)"}}/>
      <div style={{width:"78%",maxWidth:310,background:th.drawer,height:"100%",overflowY:"auto",boxShadow:"5px 0 40px rgba(0,0,0,0.32)",display:"flex",flexDirection:"column",borderRight:`1px solid ${th.bdr}`,order:-1}}>
        {/* Header */}
        <div style={{background:th.hdr,padding:"52px 18px 20px",position:"relative",overflow:"hidden",flexShrink:0}}>
          <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(rgba(255,255,255,0.05) 1px,transparent 1px)",backgroundSize:"18px 18px",pointerEvents:"none"}}/>
          <button onClick={onClose} style={{position:"absolute",top:14,right:14,width:32,height:32,borderRadius:9,background:"rgba(255,255,255,0.15)",border:"1px solid rgba(255,255,255,0.22)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>
            <I n="close" s={14} c="#fff" w={2.2}/>
          </button>
          {/* Avatar — tap to change */}
          <div onClick={()=>setSubView("photo")} style={{position:"relative",width:58,height:58,marginBottom:12,cursor:"pointer"}}>
            <div style={{width:58,height:58,borderRadius:"50%",background:`linear-gradient(135deg,${avatarColor},${avatarColor}bb)`,border:"2.5px solid rgba(255,255,255,0.40)",display:"flex",alignItems:"center",justifyContent:"center"}}>
              <span style={{fontSize:21,fontWeight:900,color:"#fff"}}>{initials}</span>
            </div>
            <div style={{position:"absolute",bottom:0,right:0,width:20,height:20,borderRadius:"50%",background:ACC,display:"flex",alignItems:"center",justifyContent:"center",border:"2px solid rgba(255,255,255,0.8)"}}>
              <I n="camera" s={9} c="#fff" w={2.5}/>
            </div>
          </div>
          <h3 style={{margin:"0 0 2px",color:"#fff",fontSize:17,fontWeight:800,letterSpacing:-0.3}}>{user?.name}</h3>
          <p style={{margin:"0 0 10px",color:"rgba(255,255,255,0.60)",fontSize:12,textTransform:"capitalize"}}>{user?.role} · {user?.phone}</p>
          {/* Rating chip */}
          <div style={{display:"inline-flex",alignItems:"center",gap:5,background:"rgba(255,255,255,0.15)",border:"1px solid rgba(255,255,255,0.26)",borderRadius:10,padding:"4px 11px"}}>
            <svg width={12} height={12} viewBox="0 0 24 24" fill={ORG}><path d={P.star}/></svg>
            <span style={{fontSize:12,fontWeight:700,color:"#fff"}}>{user?.rating||5}</span>
            {(user?.penalties||0)>0&&<span style={{fontSize:10,color:"#FCD34D",marginLeft:4}}>· {user.penalties} penalty</span>}
          </div>
        </div>

        {/* Theme row */}
        <div style={{padding:"11px 18px",borderBottom:`1px solid ${th.bdrl}`,display:"flex",alignItems:"center",gap:12}}>
          <div style={{width:34,height:34,borderRadius:9,background:th.acl,border:`1px solid ${th.bdr}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><I n={dark?"sun":"moon"} s={15} c={th.acc} w={2}/></div>
          <div style={{flex:1}}><div style={{fontSize:13,fontWeight:600,color:th.t1}}>Dark Mode</div><div style={{fontSize:11,color:th.tm}}>{dark?"On":"Off"}</div></div>
          <div onClick={()=>setDark(d=>!d)} style={{width:48,height:26,borderRadius:13,background:dark?ACC:"rgba(200,200,220,0.42)",border:`1.5px solid ${dark?ACC2:th.bdr}`,position:"relative",cursor:"pointer",flexShrink:0,transition:"background 0.28s"}}>
            <div style={{position:"absolute",top:2,left:dark?"24px":"2px",width:18,height:18,borderRadius:"50%",background:"#fff",boxShadow:"0 2px 6px rgba(0,0,0,0.22)",transition:"left 0.28s cubic-bezier(0.34,1.06,0.64,1)"}}/>
          </div>
        </div>

        {/* Menu */}
        <div style={{flex:1,padding:"4px 0"}}>
          {menuItems.map((item,i)=>(
            <button key={i} onClick={item.action} style={{width:"100%",display:"flex",alignItems:"center",gap:13,padding:"13px 18px",background:"none",border:"none",cursor:"pointer",fontFamily:"inherit",borderBottom:i<menuItems.length-1?`1px solid ${th.bdrl}`:"none",textAlign:"left"}}>
              <div style={{width:34,height:34,borderRadius:9,background:th.acl,border:`1px solid ${th.bdr}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <I n={item.ic} s={15} c={th.acc} w={2}/>
              </div>
              <span style={{fontSize:14,fontWeight:600,color:th.t1,flex:1}}>{item.label}</span>
              <I n="chevron" s={13} c={th.tm} w={2}/>
            </button>
          ))}
        </div>

        {/* Sign out */}
        <div style={{padding:"12px 16px",paddingBottom:"calc(12px + env(safe-area-inset-bottom,0px))",flexShrink:0}}>
          <button onClick={onLogout} style={{width:"100%",padding:"13px",background:th.errBg,border:`1px solid ${th.err}33`,borderRadius:13,color:th.err,fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
            <I n="logout" s={15} c={th.err} w={2}/>{t.out}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   ADVANCED FILTER MODAL — always dark style
══════════════════════════════════════════ */
function FilterModal({th,onClose,onApply,activeFilters}){
  const [sel,setSel]=useState({...activeFilters});
  const toggle=(key,opt)=>{
    setSel(p=>{
      const cur=p[key]||[];
      const exists=cur.includes(opt);
      return {...p,[key]:exists?cur.filter(x=>x!==opt):[...cur,opt]};
    });
  };
  const totalActive=Object.values(sel).flat().length;
  const clear=()=>setSel({});

  return(
    <div onClick={e=>{if(e.target===e.currentTarget)onClose();}} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.60)",display:"flex",alignItems:"flex-end",zIndex:200,backdropFilter:"blur(6px)"}}>
      <div style={{background:"#1E1B4B",borderRadius:"24px 24px 0 0",width:"100%",maxWidth:480,margin:"0 auto",maxHeight:"86vh",overflowY:"auto",boxShadow:"0 -8px 50px rgba(0,0,0,0.45)",border:"1px solid rgba(255,255,255,0.12)",borderBottom:"none"}}>
        <div style={{width:36,height:4,borderRadius:4,background:"rgba(255,255,255,0.20)",margin:"16px auto 0"}}/>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 20px 12px"}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:36,height:36,borderRadius:10,background:"rgba(255,255,255,0.12)",display:"flex",alignItems:"center",justifyContent:"center"}}>
              <I n="sliders" s={17} c="#fff" w={2}/>
            </div>
            <div>
              <h3 style={{margin:0,color:"#fff",fontSize:17,fontWeight:800,letterSpacing:-0.3}}>Smart Filters</h3>
              <p style={{margin:0,color:"rgba(255,255,255,0.50)",fontSize:11}}>{totalActive} selected</p>
            </div>
          </div>
          <button onClick={clear} style={{background:"rgba(255,255,255,0.10)",border:"1px solid rgba(255,255,255,0.15)",color:"rgba(255,255,255,0.75)",borderRadius:8,padding:"6px 12px",fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>Clear All</button>
        </div>
        <div style={{padding:"0 16px 16px"}}>
          {FILTER_DEFS.map(fd=>(
            <div key={fd.key} style={{marginBottom:20}}>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
                <I n={fd.icon} s={14} c="rgba(255,255,255,0.60)" w={2}/>
                <span style={{fontSize:11,fontWeight:700,color:"rgba(255,255,255,0.60)",textTransform:"uppercase",letterSpacing:0.7}}>{fd.label}</span>
              </div>
              <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
                {fd.options.map(opt=>{
                  const on=(sel[fd.key]||[]).includes(opt);
                  return(
                    <button key={opt} onClick={()=>toggle(fd.key,opt)} style={{padding:"8px 14px",borderRadius:20,fontFamily:"inherit",border:`1.5px solid ${on?"rgba(255,255,255,0.90)":"rgba(255,255,255,0.18)"}`,background:on?"rgba(99,102,241,0.40)":"rgba(255,255,255,0.06)",color:on?"#fff":"rgba(255,255,255,0.65)",fontSize:13,fontWeight:on?700:400,cursor:"pointer",display:"flex",alignItems:"center",gap:6}}>
                      {on&&<I n="check" s={11} c="#fff" w={2.5}/>}
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <div style={{padding:"12px 16px 36px",borderTop:"1px solid rgba(255,255,255,0.10)",display:"flex",gap:10}}>
          <button onClick={onClose} style={{flex:1,padding:"13px",background:"rgba(255,255,255,0.08)",border:"1px solid rgba(255,255,255,0.15)",color:"rgba(255,255,255,0.80)",borderRadius:14,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>Cancel</button>
          <button onClick={()=>onApply(sel)} style={{flex:2,padding:"13px",background:`linear-gradient(135deg,${ACC2},${ACC})`,color:"#fff",border:"none",borderRadius:14,fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit",boxShadow:`0 4px 16px rgba(99,102,241,0.45)`}}>Apply Filters {totalActive>0?`(${totalActive})`:""}</button>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   HOME FEED
══════════════════════════════════════════ */
function HomeFeed({jobs,th,css,t,lang,myApp,onApply,onView,onSave,isSaved,userLocation,onNavigateMyJobs}){
  const [q,setQ]=useState("");
  const [cat,setCat]=useState("all");
  const [showFilter,setShowFilter]=useState(false);
  const [activeFilters,setActiveFilters]=useState({});
  const [seeAllCat,setSeeAllCat]=useState(null);
  const [micActive,setMicActive]=useState(false);

  const totalFilterCount=Object.values(activeFilters).flat().length;
  const applyFilters=(sel)=>{setActiveFilters(sel);setShowFilter(false);};

  // Mic search simulation
  const handleMic=()=>{
    if(!("webkitSpeechRecognition" in window||"SpeechRecognition" in window)){
      setMicActive(true);
      setTimeout(()=>setMicActive(false),1800);
      return;
    }
    const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
    const r=new SR();
    r.lang="en-IN";
    r.onstart=()=>setMicActive(true);
    r.onresult=e=>setQ(e.results[0][0].transcript);
    r.onend=()=>setMicActive(false);
    r.start();
  };

  const filtered=jobs.filter(j=>{
    const matchQ=!q||j.title.toLowerCase().includes(q.toLowerCase())||j.location.toLowerCase().includes(q.toLowerCase());
    const matchCat=cat==="all"||j.category===cat;
    const fw=activeFilters.wage||[];
    const matchWage=fw.length===0||fw.some(w=>{
      if(w==="Under ₹600") return j.wage<600;
      if(w==="₹600–₹750") return j.wage>=600&&j.wage<=750;
      if(w==="₹750–₹900") return j.wage>750&&j.wage<=900;
      if(w==="Above ₹900") return j.wage>900;
      return true;
    });
    const ft=activeFilters.time||[];
    const matchTime=ft.length===0||ft.some(tv=>{
      if(tv==="Today") return j.date.toLowerCase().includes("today");
      if(tv==="Tomorrow") return j.date.toLowerCase().includes("tomorrow");
      if(tv==="Day After") return j.date.toLowerCase().includes("day after");
      if(tv==="Morning") return ["6:00","7:00","8:00","9:00"].some(x=>j.date.includes(x));
      if(tv==="Evening") return j.date.includes("PM");
      return true;
    });
    const fd=activeFilters.dist||[];
    const matchDist=fd.length===0||fd.some(d=>{
      if(d==="Under 2 km") return j.dist<2;
      if(d==="2–5 km") return j.dist>=2&&j.dist<=5;
      if(d==="5–10 km") return j.dist>5&&j.dist<=10;
      return true;
    });
    const fs=activeFilters.slots||[];
    const matchSlots=fs.length===0||fs.some(s=>{
      if(s==="1 Worker") return j.slots===1;
      if(s==="2 Workers") return j.slots===2;
      if(s==="3+ Workers") return j.slots>=3;
      return true;
    });
    const fr=activeFilters.rating||[];
    const matchRating=fr.length===0||fr.some(r=>{
      if(r==="4.8+ Rating") return j.cRating>=4.8;
      if(r==="4.5+ Rating") return j.cRating>=4.5;
      if(r==="4.0+ Rating") return j.cRating>=4.0;
      return true;
    });
    const fu2=activeFilters.urgent||[];
    const matchUrgent=fu2.length===0||j.urgent;
    return matchQ&&matchCat&&matchWage&&matchTime&&matchDist&&matchSlots&&matchRating&&matchUrgent;
  });

  const activeCats=CATS.filter(c=>c.id!=="all");
  const displayCats=cat==="all"?activeCats:activeCats.filter(c=>c.id===cat);

  if(seeAllCat){
    const c=CAT_MAP[seeAllCat];
    const catJobs=filtered.filter(j=>j.category===seeAllCat);
    return(
      <div style={{paddingBottom:24}}>
        <div style={{display:"flex",alignItems:"center",gap:12,padding:"14px 14px 12px",borderBottom:`1px solid ${th.bdrl}`}}>
          <button onClick={()=>setSeeAllCat(null)} style={{width:36,height:36,borderRadius:10,background:th.acl,border:`1px solid ${th.bdr}`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0}}>
            <I n="back" s={16} c={th.acc} w={2.2}/>
          </button>
          <div>
            <h3 style={{margin:0,fontSize:16,fontWeight:800,color:th.t1}}>{lang==="hi"?c?.labelHi||c?.label:c?.label}</h3>
            <p style={{margin:0,fontSize:11,color:th.tm}}>{catJobs.length} jobs found</p>
          </div>
        </div>
        <div style={{padding:"12px 14px",display:"flex",flexDirection:"column",gap:12}}>
          {catJobs.map(j=>(
            <VerticalJobCard key={j.id} job={j} th={th} t={t} lang={lang} app={myApp(j)} onApply={onApply} onView={onView} onSave={onSave} saved={isSaved(j)}/>
          ))}
          {catJobs.length===0&&(
            <div style={{textAlign:"center",padding:"40px 0"}}>
              <p style={{color:th.tm,fontWeight:600}}>No jobs match your filters</p>
            </div>
          )}
        </div>
        {showFilter&&<FilterModal th={th} onClose={()=>setShowFilter(false)} onApply={applyFilters} activeFilters={activeFilters}/>}
      </div>
    );
  }

  const todayCount=jobs.filter(j=>j.date.toLowerCase().includes("today")).length;

  return(
    <div style={{paddingBottom:24}}>

      {/* ── PREMIUM SEARCH BAR with mic ── */}
      <div style={{padding:"14px 14px 0"}}>
        <div style={{
          display:"flex",alignItems:"center",gap:0,
          background:th.card,
          borderRadius:18,
          border:`1.5px solid ${th.bdr}`,
          boxShadow:`0 4px 20px ${th.sh}`,
          overflow:"hidden",
        }}>
          {/* Search icon */}
          <div style={{padding:"0 12px 0 16px",display:"flex",alignItems:"center"}}>
            <I n="search" s={17} c={th.tm} w={2.2}/>
          </div>
          {/* Input */}
          <input
            value={q}
            onChange={e=>setQ(e.target.value)}
            placeholder="Search jobs, skills, location..."
            style={{flex:1,border:"none",outline:"none",fontSize:14,padding:"14px 0",background:"transparent",color:th.t1,fontFamily:"inherit"}}
          />
          {/* Clear */}
          {q&&(
            <button onClick={()=>setQ("")} style={{background:"none",border:"none",cursor:"pointer",display:"flex",padding:"0 8px"}}>
              <I n="close" s={14} c={th.tm} w={2.5}/>
            </button>
          )}
          {/* Mic button */}
          <button onClick={handleMic} style={{
            width:46,height:46,flexShrink:0,
            background:micActive?`linear-gradient(135deg,${ACC2},${ACC})`:"transparent",
            border:"none",borderLeft:`1px solid ${th.bdr}`,
            display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",
            position:"relative",
          }}>
            {micActive&&<div style={{position:"absolute",inset:0,borderRadius:0,background:`linear-gradient(135deg,${ACC2},${ACC})`,animation:"micPulse 0.8s ease infinite"}}/>}
            <I n="mic" s={17} c={micActive?"#fff":th.acc} w={2} style={{position:"relative",zIndex:1}}/>
          </button>
        </div>

        {/* Active filter chips */}
        {totalFilterCount>0&&(
          <div style={{display:"flex",gap:6,overflowX:"auto",scrollbarWidth:"none",padding:"8px 0 0",flexWrap:"nowrap"}}>
            {Object.values(activeFilters).flat().slice(0,5).map((f,i)=>(
              <span key={i} style={{flexShrink:0,fontSize:11,fontWeight:600,color:th.acc,background:th.acl,border:`1px solid ${th.bdr}`,borderRadius:20,padding:"3px 10px",whiteSpace:"nowrap"}}>{f}</span>
            ))}
          </div>
        )}
      </div>

      {/* ── 3 QUICK STAT PILLS ── */}
      <div style={{display:"flex",gap:10,padding:"12px 14px 0"}}>
        {[
          {icon:"bolt",label:`${todayCount} Today`,color:"#F59E0B",bg:"#FFFBEB",bdr:"rgba(245,158,11,0.20)"},
          {icon:"money",label:"₹500–₹950",color:GRN,bg:"#ECFDF5",bdr:"rgba(16,185,129,0.20)"},
          {icon:"pin",label:userLocation||"Mumbai",color:ACC,bg:th.acl,bdr:th.bdr},
        ].map(p=>(
          <div key={p.label} style={{
            flex:1,display:"flex",alignItems:"center",gap:6,
            background:th.isDark?th.card:p.bg,
            border:`1px solid ${th.isDark?th.bdr:p.bdr}`,
            borderRadius:12,padding:"8px 10px",
          }}>
            <I n={p.icon} s={13} c={th.isDark?p.color:p.color} w={2.2}/>
            <span style={{fontSize:11,fontWeight:700,color:th.isDark?th.t2:p.color,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{p.label}</span>
          </div>
        ))}
      </div>

      {/* ── CATEGORY PILLS + FILTER ── */}
      <div style={{padding:"12px 14px 0"}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <div style={{flex:1,display:"flex",gap:7,overflowX:"auto",scrollbarWidth:"none",padding:"2px 0"}}>
            {CATS.map(c=>{
              const on=cat===c.id;
              return(
                <button key={c.id} onClick={()=>setCat(c.id)} style={{
                  flexShrink:0,display:"flex",alignItems:"center",gap:4,
                  padding:"7px 14px",borderRadius:22,fontFamily:"inherit",
                  border:`1.5px solid ${on?th.acc:th.bdr}`,
                  background:on?th.acc:th.card,
                  color:on?"#fff":th.t2,
                  fontSize:12,fontWeight:on?700:500,cursor:"pointer",whiteSpace:"nowrap",
                  boxShadow:on?`0 4px 12px rgba(99,102,241,0.30)`:"none",
                }}>
                  {c.id!=="all"&&<I n={c.icon} s={11} c={on?"#fff":th.tm} w={2.2}/>}
                  {lang==="hi"?c.labelHi||c.label:c.label}
                </button>
              );
            })}
          </div>
          <button onClick={()=>setShowFilter(true)} style={{
            width:44,height:38,flexShrink:0,
            background:totalFilterCount>0?`linear-gradient(135deg,${ACC2},${ACC})`:th.card,
            border:totalFilterCount>0?"none":`1.5px solid ${th.bdr}`,
            borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",
            cursor:"pointer",position:"relative",
            boxShadow:totalFilterCount>0?`0 4px 14px rgba(99,102,241,0.35)`:`0 2px 8px ${th.sh}`,
          }}>
            <I n="sliders" s={16} c={totalFilterCount>0?"#fff":th.acc} w={2}/>
            {totalFilterCount>0&&<span style={{position:"absolute",top:-4,right:-4,background:RED,color:"#fff",borderRadius:"50%",width:15,height:15,fontSize:9,fontWeight:800,display:"flex",alignItems:"center",justifyContent:"center"}}>{totalFilterCount}</span>}
          </button>
        </div>
      </div>

      {/* ── CATEGORY SECTIONS ── */}
      {displayCats.map(c=>{
        const catJobs=filtered.filter(j=>j.category===c.id);
        if(!catJobs.length) return null;
        const preview=catJobs.slice(0,3);
        return(
          <div key={c.id} style={{marginTop:22}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 14px",marginBottom:10}}>
              <div style={{display:"flex",alignItems:"center",gap:10}}>
                <div style={{width:32,height:32,borderRadius:10,background:th.acl,border:`1px solid ${th.bdr}`,display:"flex",alignItems:"center",justifyContent:"center"}}>
                  <I n={c.icon} s={15} c={th.acc} w={2}/>
                </div>
                <div>
                  <h3 style={{margin:0,fontSize:15,fontWeight:800,color:th.t1,letterSpacing:-0.3}}>{lang==="hi"?c.labelHi||c.label:c.label}</h3>
                  <p style={{margin:0,fontSize:11,color:th.tm}}>{catJobs.length} openings</p>
                </div>
              </div>
              {catJobs.length>3&&(
                <button onClick={()=>setSeeAllCat(c.id)} style={{background:th.acl,border:`1px solid ${th.bdr}`,color:th.act,fontSize:11,fontWeight:700,padding:"5px 12px",borderRadius:8,cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",gap:4}}>
                  {t.seeAll} <I n="chevron" s={10} c={th.acc} w={2.5}/>
                </button>
              )}
            </div>
            <div style={{display:"flex",gap:12,overflowX:"auto",scrollbarWidth:"none",padding:"2px 14px 4px",WebkitOverflowScrolling:"touch"}}>
              {preview.map(j=>(
                <JobCard key={j.id} job={j} th={th} t={t} lang={lang} app={myApp(j)} onApply={onApply} onView={onView} onSave={onSave} saved={isSaved(j)} onNavigateMyJobs={onNavigateMyJobs}/>
              ))}
              {catJobs.length>3&&(
                <div onClick={()=>setSeeAllCat(c.id)} style={{flexShrink:0,width:80,background:th.acl,borderRadius:18,border:`1.5px dashed ${th.bdr}`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:6,cursor:"pointer",minHeight:160}}>
                  <div style={{width:32,height:32,borderRadius:"50%",background:th.acc,display:"flex",alignItems:"center",justifyContent:"center"}}>
                    <I n="chevron" s={14} c="#fff" w={2.5}/>
                  </div>
                  <span style={{fontSize:10,fontWeight:700,color:th.acc,textAlign:"center",lineHeight:1.3}}>+{catJobs.length-3}<br/>more</span>
                </div>
              )}
            </div>
          </div>
        );
      })}

      {showFilter&&<FilterModal th={th} onClose={()=>setShowFilter(false)} onApply={applyFilters} activeFilters={activeFilters}/>}
    </div>
  );
}

/* ── Job Card (horizontal scroll card, compact) ── */
function JobCard({job,th,t,lang,app,onApply,onView,onSave,saved,onNavigateMyJobs}){
  const {unlocked,unlockAt}=app?otpStatus(job.date):{};
  const applied=!!app;
  const [fading,setFading]=useState(false);

  const handleApply=e=>{
    e.stopPropagation();
    if(applied||fading) return;
    setFading(true);
    setTimeout(()=>{ onApply(job); if(onNavigateMyJobs) onNavigateMyJobs(); },520);
  };

  return(
    <div onClick={()=>!fading&&onView(job)} style={{
      flexShrink:0,width:192,background:th.card,borderRadius:18,
      border:`1px solid ${th.cardBdr}`,overflow:"hidden",
      boxShadow:`0 4px 20px ${th.sh}`,cursor:"pointer",
      animation:fading?"fadeSlideOut 0.55s cubic-bezier(0.4,0,0.6,1) forwards":"none",
    }}>
      <div style={{height:3,background:`linear-gradient(90deg,${ACC2},${ACC},#818CF8)`}}/>
      <div style={{padding:"12px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
          <span style={{fontSize:9,fontWeight:800,color:job.urgent?th.err:th.acc,background:job.urgent?th.errBg:th.acl,padding:"2px 7px",borderRadius:5,letterSpacing:0.4}}>{job.urgent?"URGENT":job.category.slice(0,6).toUpperCase()}</span>
          <div style={{display:"flex",alignItems:"center",gap:5}}>
            <span style={{fontSize:13,fontWeight:800,color:th.acc}}>₹{job.wage}</span>
            <button onClick={e=>{e.stopPropagation();onSave(job);}} style={{width:26,height:26,borderRadius:7,background:saved?th.acl:"transparent",border:`1.5px solid ${saved?th.acc:th.bdr}`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>
              <svg width={13} height={13} viewBox="0 0 24 24" fill={saved?th.acc:"none"} stroke={saved?th.acc:th.tm} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><path d={P.bookmark}/></svg>
            </button>
          </div>
        </div>
        <h4 style={{margin:"0 0 5px",fontSize:12,fontWeight:800,color:th.t1,lineHeight:1.3,letterSpacing:-0.2}}>{job.title}</h4>
        <div style={{display:"flex",alignItems:"center",gap:3,marginBottom:3}}>
          <I n="pin" s={10} c={th.tm} w={2}/>
          <span style={{fontSize:10,color:th.tm,flex:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{job.location}</span>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:3,marginBottom:10}}>
          <I n="clock" s={10} c={th.tm} w={2}/>
          <span style={{fontSize:10,color:th.tm,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{job.date}</span>
        </div>
        {applied&&(
          <div style={{background:th.sub,borderRadius:9,padding:"6px 8px",marginBottom:8,border:`1px solid ${th.bdr}`}}>
            {unlocked
              ?<div style={{textAlign:"center"}}><p style={{margin:0,fontSize:8,color:th.tm,fontWeight:700,textTransform:"uppercase"}}>OTP</p><div style={{fontSize:16,fontWeight:900,letterSpacing:4,color:th.t1}}>{app.otp}</div></div>
              :<div style={{display:"flex",alignItems:"center",gap:4}}><I n="lock" s={10} c={th.tm} w={2}/><span style={{fontSize:9,color:th.tm}}>OTP at {unlockAt}</span></div>
            }
          </div>
        )}
        <button onClick={handleApply} style={{
          width:"100%",padding:"7px 0",borderRadius:10,fontSize:11,fontWeight:700,
          cursor:applied||fading?"default":"pointer",fontFamily:"inherit",border:"none",
          background:applied?th.sub:fading?`linear-gradient(135deg,${ACC2},${ACC})`:ACC,
          color:applied?th.tm:"#fff",
          border:applied?`1px solid ${th.bdr}`:"none",
          opacity:fading?0.7:1,
          transition:"opacity 0.2s",
        }}>
          {applied?`${t[app.status]||t.applied}`:fading?"Applying…":t.apply||"Apply"}
        </button>
      </div>
    </div>
  );
}

/* ── Vertical Job Card (used in See All view) ── */
function VerticalJobCard({job,th,t,lang,app,onApply,onView,onSave,saved}){
  const applied=!!app;
  const {unlocked,unlockAt}=app?otpStatus(job.date):{};
  return(
    <div onClick={()=>onView(job)} style={{background:th.card,borderRadius:16,border:`1px solid ${th.cardBdr}`,overflow:"hidden",boxShadow:`0 3px 14px ${th.sh}`,cursor:"pointer"}}>
      <div style={{height:3,background:`linear-gradient(90deg,${ACC2},${ACC},#818CF8)`}}/>
      <div style={{padding:"13px 14px"}}>
        <div style={{display:"flex",gap:12,alignItems:"center"}}>
          <div style={{width:44,height:44,borderRadius:12,background:th.acl,border:`1px solid ${th.bdr}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
            <I n={CAT_MAP[job.category]?.icon||"bag"} s={20} c={th.acc} w={1.8}/>
          </div>
          <div style={{flex:1,minWidth:0}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:8}}>
              <h4 style={{margin:"0 0 3px",fontSize:14,fontWeight:800,color:th.t1,letterSpacing:-0.2,flex:1}}>{job.title}</h4>
              <span style={{fontSize:13,fontWeight:800,color:th.acc,flexShrink:0}}>₹{job.wage}<span style={{fontSize:10,fontWeight:500,color:th.tm}}>/day</span></span>
            </div>
            <p style={{margin:"0 0 4px",fontSize:11,color:th.tm}}>{job.cName}</p>
            <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
              <div style={{display:"flex",alignItems:"center",gap:3}}><I n="pin" s={10} c={th.tm} w={2}/><span style={{fontSize:11,color:th.tm}}>{job.location}</span></div>
              <div style={{display:"flex",alignItems:"center",gap:3}}><I n="clock" s={10} c={th.tm} w={2}/><span style={{fontSize:11,color:th.tm}}>{job.date}</span></div>
            </div>
          </div>
        </div>
        {applied&&unlocked&&(
          <div style={{background:th.acl,borderRadius:9,padding:"7px 10px",marginTop:10,border:`1px solid ${th.bdr}`,textAlign:"center"}}>
            <p style={{margin:0,fontSize:8,color:th.tm,fontWeight:700,textTransform:"uppercase"}}>OTP</p>
            <div style={{fontSize:22,fontWeight:900,letterSpacing:6,color:th.t1}}>{app.otp}</div>
          </div>
        )}
      </div>
      <div style={{display:"flex",borderTop:`1px solid ${th.bdrl}`}}>
        <button onClick={e=>{e.stopPropagation();onSave(job);}} style={{width:48,padding:"10px",background:"transparent",border:"none",borderRight:`1px solid ${th.bdrl}`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0}}>
          <svg width={16} height={16} viewBox="0 0 24 24" fill={saved?th.acc:"none"} stroke={saved?th.acc:th.tm} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d={P.bookmark}/></svg>
        </button>
        <button onClick={e=>{e.stopPropagation();!applied&&onApply(job);}} style={{flex:1,padding:"10px 0",border:"none",cursor:applied?"default":"pointer",fontFamily:"inherit",fontSize:12,fontWeight:700,background:applied?"transparent":`linear-gradient(135deg,${ACC2},${ACC})`,color:applied?th.tm:"#fff",letterSpacing:0.2}}>
          {applied?(t[app?.status]||t.applied):"Apply"}
        </button>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   DETAIL PAGE
══════════════════════════════════════════ */
function Detail({job,th,css,t,lang,myApp,onApply,onSave,isSaved}){
  const desc=job.desc||"";
  const {unlocked,unlockAt}=myApp?otpStatus(job.date):{};
  const saved=isSaved(job);

  return(
    <div style={{padding:"14px 14px 28px"}}>
      <Card th={th} style={{overflow:"hidden",marginBottom:12}}>
        <div style={{height:5,background:`linear-gradient(90deg,${ACC2},${ACC},#818CF8)`}}/>
        <div style={{padding:18}}>
          <div style={{display:"flex",gap:14,alignItems:"center",marginBottom:16}}>
            <div style={{width:56,height:56,borderRadius:16,background:th.acl,border:`1.5px solid ${th.bdr}`,display:"flex",alignItems:"center",justifyContent:"center"}}>
              <I n={CAT_MAP[job.category]?.icon||"bag"} s={26} c={th.acc} w={1.6}/>
            </div>
            <div style={{flex:1}}>
              <h2 style={{margin:0,fontSize:20,fontWeight:800,color:th.t1,letterSpacing:-0.5}}>{job.title}</h2>
              <p style={{margin:"4px 0 0",fontSize:12,color:th.tm}}>{job.cName} · {job.cRating} ★</p>
            </div>
            <button onClick={()=>onSave(job)} style={{width:40,height:40,borderRadius:12,background:saved?th.acl:"transparent",border:`1.5px solid ${saved?th.acc:th.bdr}`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>
              <svg width={18} height={18} viewBox="0 0 24 24" fill={saved?th.acc:"none"} stroke={saved?th.acc:th.tm} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d={P.bookmark}/></svg>
            </button>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:16}}>
            {[["pin","Location",job.location],["clock","Reporting",job.date],["money","Wage",`₹${job.wage}/day`],["people","Slots",`${job.slots} left`]].map(([ic,lb,vl])=>(
              <div key={lb} style={{background:th.sub,borderRadius:12,padding:"10px 13px",border:`1px solid ${th.bdr}`}}>
                <div style={{display:"flex",alignItems:"center",gap:4,marginBottom:3}}><I n={ic} s={11} c={th.tm} w={2.2}/><span style={{fontSize:10,color:th.tm,fontWeight:600,textTransform:"uppercase",letterSpacing:0.4}}>{lb}</span></div>
                <p style={{margin:0,fontSize:13,fontWeight:700,color:th.t1}}>{vl}</p>
              </div>
            ))}
          </div>
          <div style={{borderTop:`1px solid ${th.bdrl}`,paddingTop:14}}>
            <p style={{margin:"0 0 7px",fontSize:10,fontWeight:700,color:th.tm,textTransform:"uppercase",letterSpacing:0.5}}>About</p>
            <p style={{margin:0,fontSize:14,color:th.t2,lineHeight:1.75}}>{desc}</p>
          </div>
        </div>
      </Card>
      <Card th={th} style={{padding:"14px 16px",marginBottom:12}}>
        <p style={{margin:"0 0 10px",fontSize:10,fontWeight:700,color:th.tm,textTransform:"uppercase",letterSpacing:0.5}}>Earnings Preview</p>
        <div style={{display:"flex",gap:8}}>
          {[1,3,5,10].map(d=>(
            <div key={d} style={{flex:1,background:th.sub,borderRadius:11,padding:"10px 4px",textAlign:"center",border:`1px solid ${th.bdr}`}}>
              <div style={{fontWeight:800,fontSize:14,color:th.acc}}>₹{job.wage*d}</div>
              <div style={{fontSize:10,color:th.tm,marginTop:2}}>{d}d</div>
            </div>
          ))}
        </div>
      </Card>
      {myApp?(
        <Card th={th} style={{padding:16}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
            <p style={{margin:0,fontSize:14,fontWeight:700,color:th.t1}}>Status</p>
            <span style={{fontSize:13,fontWeight:800,color:myApp.status==="rejected"?th.err:myApp.status==="verified"?th.ok:th.acc}}>{t[myApp.status]||myApp.status}</span>
          </div>
          {unlocked?(
            <div style={{background:th.acl,borderRadius:12,padding:16,textAlign:"center",border:`1px solid ${th.bdr}`}}>
              <p style={{margin:"0 0 6px",fontSize:10,fontWeight:700,color:th.tm,textTransform:"uppercase"}}>Arrival OTP</p>
              <div style={{fontSize:40,fontWeight:900,letterSpacing:10,color:th.t1}}>{myApp.otp}</div>
              <p style={{margin:"8px 0 0",fontSize:12,color:th.tm}}>{t.otpDesc}</p>
            </div>
          ):(
            <div style={{background:th.sub,borderRadius:12,padding:14,display:"flex",alignItems:"center",gap:12,border:`1px solid ${th.bdr}`}}>
              <div style={{width:40,height:40,borderRadius:"50%",background:th.warnBg,display:"flex",alignItems:"center",justifyContent:"center"}}><I n="lock" s={18} c={th.warn} w={2}/></div>
              <div>
                <p style={{margin:0,fontSize:13,fontWeight:600,color:th.t2}}>{t.otpLocked}</p>
                {unlockAt&&<p style={{margin:"4px 0 0",fontSize:11,color:th.tm}}>{t.otpAt}: <strong>{unlockAt}</strong></p>}
              </div>
            </div>
          )}
        </Card>
      ):(
        <div style={{display:"flex",gap:10}}>
          <button onClick={()=>onSave(job)} style={{width:48,height:48,borderRadius:14,background:saved?th.acl:th.card,border:`1.5px solid ${saved?th.acc:th.bdr}`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0}}>
            <svg width={20} height={20} viewBox="0 0 24 24" fill={saved?th.acc:"none"} stroke={saved?th.acc:th.tm} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d={P.bookmark}/></svg>
          </button>
          <button onClick={()=>onApply(job)} style={{...css.btn,flex:1,margin:0}}>{t.apply||"Apply"} — ₹{job.wage}{t.perDay}</button>
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════
   MY APPS — uses theme background
══════════════════════════════════════════ */
function MyApps({jobs,th,css,t,lang,user,acceptedInvitesAsApps=[],onView,onChat}){
  const jobApps=(user.applications||[]).map(a=>{
    const job=jobs.find(j=>j.id===a.jobId);
    const live=job?.applications?.find(x=>x.userId===user.id);
    return job?{...a,...live,job}:null;
  }).filter(Boolean);

  /* Merge: job applications + accepted invites (no duplicates) */
  const inviteApps=acceptedInvitesAsApps.filter(ia=>!jobApps.find(ja=>ja.jobId===ia.jobId));
  const apps=[...jobApps,...inviteApps];

  const ST={
    applied:  {c:ACC,        bg:`rgba(99,102,241,0.12)`,  bdr:`rgba(99,102,241,0.30)`,  l:"Applied"},
    accepted: {c:GRN,        bg:`rgba(16,185,129,0.12)`,  bdr:`rgba(16,185,129,0.30)`,  l:"Confirmed"},
    rejected: {c:RED,        bg:`rgba(239,68,68,0.10)`,   bdr:`rgba(239,68,68,0.28)`,   l:"Declined"},
    verified: {c:GRN,        bg:`rgba(16,185,129,0.12)`,  bdr:`rgba(16,185,129,0.30)`,  l:"Verified"},
  };

  return(
    <div style={{background:th.bgPage,minHeight:"100%"}}>
      <div style={{padding:"16px 14px 24px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
          <h2 style={{margin:0,fontSize:20,fontWeight:800,color:th.t1,letterSpacing:-0.5}}>{t.myApps}</h2>
          <div style={{background:th.sub,border:`1px solid ${th.bdr}`,borderRadius:10,padding:"4px 12px"}}>
            <span style={{fontSize:13,fontWeight:700,color:th.tm}}>{apps.length} total</span>
          </div>
        </div>

        {apps.length===0&&(
          <div style={{textAlign:"center",padding:"52px 20px"}}>
            <div style={{width:64,height:64,borderRadius:20,background:th.acl,border:`1px solid ${th.bdr}`,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"}}>
              <I n="apply" s={28} c={th.acc} w={1.6}/>
            </div>
            <p style={{margin:0,fontWeight:700,fontSize:15,color:th.t1}}>{t.noApps}</p>
            <p style={{margin:"6px 0 0",fontSize:13,color:th.tm}}>Jobs you apply for will appear here</p>
          </div>
        )}

        {apps.map((app,i)=>{
          const {unlocked,unlockAt}=otpStatus(app.job.date);
          const s=ST[app.status]||ST.applied;
          const digits=(app.otp||"------").split("");
          // Star rating: use cRating from job
          const stars=Math.round(app.job.cRating||4);
          return(
            <div key={i} style={{
              background:th.card,borderRadius:20,marginBottom:14,
              border:`1px solid ${th.cardBdr}`,
              overflow:"hidden",
              boxShadow:`0 4px 24px ${th.sh}`,
            }}>
              {/* Top accent line */}
              <div style={{height:3,background:`linear-gradient(90deg,${ACC2},${ACC},#818CF8)`}}/>

              <div style={{padding:"14px 15px"}}>
                {/* Job header row */}
                <div style={{display:"flex",gap:11,alignItems:"flex-start",marginBottom:10}}>
                  <div style={{
                    width:46,height:46,borderRadius:14,
                    background:th.acl,border:`1px solid ${th.bdr}`,
                    display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,
                  }}>
                    <I n={CAT_MAP[app.job.category]?.icon||"bag"} s={20} c={th.acc} w={1.8}/>
                  </div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:8,marginBottom:2}}>
                      <h4 style={{margin:0,fontWeight:800,fontSize:15,color:th.t1,letterSpacing:-0.3,lineHeight:1.2}}>{app.job.title}</h4>
                      <span style={{
                        flexShrink:0,fontSize:11,fontWeight:700,
                        color:s.c,background:s.bg,
                        padding:"3px 10px",borderRadius:8,
                        border:`1px solid ${s.bdr}`,
                        whiteSpace:"nowrap",
                      }}>{s.l}</span>
                    </div>
                    <p style={{margin:"0 0 5px",fontSize:12,color:th.tm,fontWeight:500}}>{app.job.cName} · <strong style={{color:th.t2}}>₹{app.job.wage}</strong>/day</p>
                    {/* Stars */}
                    <div style={{display:"flex",alignItems:"center",gap:2}}>
                      {[1,2,3,4,5].map(s2=>(
                        <svg key={s2} width={12} height={12} viewBox="0 0 24 24"
                          fill={s2<=stars?ORG:"none"} stroke={ORG}
                          strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                          <path d={P.star}/>
                        </svg>
                      ))}
                      <span style={{fontSize:11,color:th.tm,marginLeft:4}}>{app.job.cName}</span>
                    </div>
                  </div>
                </div>

                {/* Time + location */}
                <div style={{display:"flex",gap:14,marginBottom:12}}>
                  <div style={{display:"flex",alignItems:"center",gap:4}}>
                    <I n="clock" s={11} c={th.tm} w={2}/>
                    <span style={{fontSize:11,color:th.tm}}>{app.job.date}</span>
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:4}}>
                    <I n="pin" s={11} c={th.tm} w={2}/>
                    <span style={{fontSize:11,color:th.tm}}>{app.job.location}</span>
                  </div>
                </div>

                {/* OTP section */}
                <div style={{
                  background:th.sub,borderRadius:14,
                  border:`1px solid ${th.bdr}`,
                  padding:"12px 13px",
                  marginBottom:2,
                }}>
                  <p style={{
                    margin:"0 0 10px",
                    fontSize:10,fontWeight:700,
                    color:th.tm,textTransform:"uppercase",
                    letterSpacing:0.8,textAlign:"center",
                  }}>Arrival OTP</p>
                  {unlocked?(
                    <div style={{display:"flex",justifyContent:"center",gap:7}}>
                      {digits.map((d,di)=>(
                        <div key={di} style={{
                          width:40,height:48,borderRadius:11,
                          background:th.card,
                          border:`1.5px solid ${th.bdr}`,
                          display:"flex",alignItems:"center",justifyContent:"center",
                          boxShadow:`0 2px 8px ${th.sh}`,
                        }}>
                          <span style={{fontSize:22,fontWeight:900,color:th.t1,letterSpacing:0}}>{d}</span>
                        </div>
                      ))}
                    </div>
                  ):(
                    <div style={{display:"flex",alignItems:"center",gap:10,padding:"4px 2px"}}>
                      <div style={{
                        width:36,height:36,borderRadius:10,
                        background:th.warnBg,
                        display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,
                      }}>
                        <I n="lock" s={16} c={th.warn} w={2}/>
                      </div>
                      <div>
                        <p style={{margin:0,fontSize:12,fontWeight:600,color:th.t2}}>{t.otpLocked}</p>
                        {unlockAt&&<p style={{margin:"2px 0 0",fontSize:11,color:th.tm}}>Available from <strong style={{color:th.acc}}>{unlockAt}</strong></p>}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom action row */}
              <div style={{display:"flex",gap:10,padding:"0 14px 14px"}}>
                <button onClick={()=>onView(app.job)} style={{
                  flex:1,padding:"11px 0",
                  background:th.sub,
                  border:`1px solid ${th.bdr}`,
                  borderRadius:12,
                  color:th.t2,fontSize:13,fontWeight:700,
                  cursor:"pointer",fontFamily:"inherit",
                  display:"flex",alignItems:"center",justifyContent:"center",gap:6,
                }}>
                  <I n="eye" s={14} c={th.t2} w={2}/>{t.viewDetail}
                </button>
                <button onClick={()=>onChat(app.job)} style={{
                  flex:1,padding:"11px 0",
                  background:`linear-gradient(135deg,${ACC2},${ACC})`,
                  border:"none",borderRadius:12,
                  color:"#fff",fontSize:13,fontWeight:700,
                  cursor:"pointer",fontFamily:"inherit",
                  display:"flex",alignItems:"center",justifyContent:"center",gap:6,
                  boxShadow:`0 4px 16px rgba(99,102,241,0.35)`,
                }}>
                  <I n="chat" s={14} c="#fff" w={2}/>{t.msg}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   SAVED JOBS TAB
══════════════════════════════════════════ */
function SavedJobsTab({savedJobs,th,css,t,lang,myApp,onApply,onView,onSave}){
  return(
    <div style={{padding:"14px 14px 24px"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
        <h2 style={{margin:0,fontSize:20,fontWeight:800,color:th.t1,letterSpacing:-0.5}}>{t.savedJobs}</h2>
        <span style={{fontSize:13,color:th.tm}}>{savedJobs.length} jobs</span>
      </div>
      {savedJobs.length===0&&(
        <div style={{textAlign:"center",padding:"52px 20px"}}>
          <div style={{width:60,height:60,borderRadius:18,background:th.acl,border:`1px solid ${th.bdr}`,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 14px"}}>
            <I n="bookmark" s={26} c={th.acc} w={1.6}/>
          </div>
          <p style={{margin:0,fontWeight:600,fontSize:14,color:th.tm}}>{t.noSaved}</p>
        </div>
      )}
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        {savedJobs.map(job=>{
          const app=myApp(job);
          return(
            <Card th={th} key={job.id} style={{overflow:"hidden"}}>
              <div style={{height:3,background:`linear-gradient(90deg,${ACC2},${ACC},#818CF8)`}}/>
              <div style={{padding:"13px 14px"}}>
                <div style={{display:"flex",gap:10,alignItems:"center"}}>
                  <div style={{width:42,height:42,borderRadius:12,background:th.acl,border:`1px solid ${th.bdr}`,display:"flex",alignItems:"center",justifyContent:"center"}}>
                    <I n={CAT_MAP[job.category]?.icon||"bag"} s={18} c={th.acc} w={2}/>
                  </div>
                  <div style={{flex:1}}>
                    <h4 style={{margin:0,fontWeight:800,fontSize:14,color:th.t1}}>{job.title}</h4>
                    <p style={{margin:"2px 0 0",fontSize:11,color:th.tm}}>{job.cName} · {job.location} · ₹{job.wage}{t.perDay}</p>
                  </div>
                  <button onClick={()=>onSave(job)} style={{background:"none",border:"none",cursor:"pointer",padding:4}}>
                    <svg width={18} height={18} viewBox="0 0 24 24" fill={ACC} stroke={ACC} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d={P.bookmark}/></svg>
                  </button>
                </div>
              </div>
              <div style={{display:"flex",borderTop:`1px solid ${th.bdrl}`}}>
                <button onClick={()=>onView(job)} style={{flex:1,padding:"10px",background:"transparent",color:th.t2,border:"none",borderRight:`1px solid ${th.bdrl}`,fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",justifyContent:"center",gap:5}}>
                  <I n="eye" s={13} c={th.t2} w={2}/>{t.viewDetail}
                </button>
                <button onClick={()=>!app&&onApply(job)} style={{flex:1,padding:"11px",border:"none",fontSize:13,fontWeight:700,cursor:app?"default":"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",justifyContent:"center",gap:5,background:app?"transparent":`linear-gradient(135deg,${ACC2},${ACC})`,color:app?th.tm:"#fff"}}>
                  {app?(t[app?.status]||t.applied||"Applied"):"Apply"}
                </button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   CONNECT TAB
══════════════════════════════════════════ */
function ConnectTab({invites,th,css,t,lang,onAccept,onDecline}){
  const [activeTab,setActiveTab]=useState("pending");
  const pending  = invites.filter(i=>i.status==="pending");
  const accepted = invites.filter(i=>i.status==="accepted");
  const declined = invites.filter(i=>i.status==="declined");

  const tabs=[
    {id:"pending",  label:"Pending",  count:pending.length,  dot:ACC,  dotBg:th.acl},
    {id:"accepted", label:"Accepted", count:accepted.length, dot:GRN,  dotBg:"rgba(16,185,129,0.12)"},
    {id:"declined", label:"Declined", count:declined.length, dot:RED,  dotBg:"rgba(239,68,68,0.10)"},
  ];
  const list = activeTab==="pending"?pending:activeTab==="accepted"?accepted:declined;

  return(
    <div style={{display:"flex",flexDirection:"column",height:"100%"}}>
      {/* ── Header ── */}
      <div style={{padding:"18px 16px 0",flexShrink:0}}>
        <h2 style={{margin:"0 0 2px",fontSize:22,fontWeight:800,color:th.t1,letterSpacing:-0.6}}>Invites</h2>
        <p style={{margin:"0 0 16px",fontSize:13,color:th.tm}}>Job invites sent directly to you by contractors</p>

        {/* Stats row */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginBottom:16}}>
          {[
            {v:pending.length,  lb:"Pending",  c:ACC, bg:th.acl,                        bdr:`${ACC}30`},
            {v:accepted.length, lb:"Accepted", c:GRN, bg:"rgba(16,185,129,0.08)",        bdr:"rgba(16,185,129,0.22)"},
            {v:declined.length, lb:"Declined", c:RED, bg:"rgba(239,68,68,0.07)",          bdr:"rgba(239,68,68,0.20)"},
          ].map(s=>(
            <div key={s.lb} style={{padding:"12px 6px 10px",textAlign:"center",background:s.bg,borderRadius:14,border:`1.5px solid ${s.bdr}`}}>
              <div style={{fontSize:24,fontWeight:900,color:s.c,lineHeight:1,marginBottom:4}}>{s.v}</div>
              <div style={{fontSize:10,color:th.tm,fontWeight:700,textTransform:"uppercase",letterSpacing:0.4}}>{s.lb}</div>
            </div>
          ))}
        </div>

        {/* Tab pills */}
        <div style={{display:"flex",gap:8,marginBottom:16}}>
          {tabs.map(tab=>(
            <button key={tab.id} onClick={()=>setActiveTab(tab.id)} style={{
              display:"flex",alignItems:"center",gap:6,
              padding:"8px 14px",borderRadius:22,border:"none",
              cursor:"pointer",fontFamily:"inherit",fontSize:13,fontWeight:700,
              background:activeTab===tab.id?`linear-gradient(135deg,${ACC2},${ACC})`:`${th.sub}`,
              color:activeTab===tab.id?"#fff":th.tm,
              boxShadow:activeTab===tab.id?`0 4px 14px rgba(99,102,241,0.32)`:"none",
              transition:"all 0.22s",
            }}>
              {tab.label}
              {tab.count>0&&(
                <span style={{
                  minWidth:18,height:18,borderRadius:9,
                  background:activeTab===tab.id?"rgba(255,255,255,0.28)":tab.dotBg,
                  color:activeTab===tab.id?"#fff":tab.dot,
                  fontSize:11,fontWeight:800,
                  display:"flex",alignItems:"center",justifyContent:"center",
                  padding:"0 5px",
                }}>{tab.count}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ── List ── */}
      <div style={{flex:1,overflowY:"auto",padding:"0 16px 28px"}}>
        {list.length===0?(
          <div style={{textAlign:"center",padding:"52px 20px"}}>
            <div style={{width:64,height:64,borderRadius:20,background:th.acl,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"}}>
              <I n="connect" s={28} c={th.acc} w={1.8}/>
            </div>
            <p style={{margin:"0 0 6px",color:th.t1,fontWeight:700,fontSize:15}}>
              {activeTab==="pending"?"No pending invites":"No "+activeTab+" invites"}
            </p>
            <p style={{margin:0,color:th.tm,fontSize:13,lineHeight:1.6}}>
              {activeTab==="pending"?"Contractors will send job invites here":"Invites you "+activeTab+" will appear here"}
            </p>
          </div>
        ):(
          list.map(inv=>(
            <InviteCard key={inv.id} inv={inv} th={th} t={t}
              onAccept={onAccept} onDecline={onDecline}
              status={inv.status}/>
          ))
        )}
      </div>
    </div>
  );
}


function InviteCard({inv,th,t,onAccept,onDecline,status}){
  const accepted = status==="accepted";
  const declined = status==="declined";
  const pending  = status==="pending";
  const {unlocked,unlockAt}=accepted?otpStatus(inv.date):{};
  const [exiting,setExiting]=useState(null);

  const handleAccept =()=>{ if(exiting)return; setExiting("accept");  setTimeout(()=>onAccept&&onAccept(inv),500); };
  const handleDecline=()=>{ if(exiting)return; setExiting("decline"); setTimeout(()=>onDecline&&onDecline(inv),500); };

  const digits=(inv.otp||"------").split("");
  const catIcon=({construction:"tool",electrical:"bolt",plumbing:"tool",painting:"brush",general:"bag",driving:"truck"})[inv.category]||"bag";

  return(
    <div style={{
      marginBottom:16,borderRadius:22,overflow:"hidden",
      background:th.card,border:`1px solid ${declined?"rgba(239,68,68,0.18)":accepted?"rgba(16,185,129,0.18)":th.cardBdr}`,
      boxShadow:`0 4px 24px ${th.sh}`,
      animation:exiting==="accept"?"fadeSlideOut 0.5s forwards":exiting==="decline"?"fadeSlideReject 0.5s forwards":"none",
      pointerEvents:exiting?"none":"auto",
      opacity:declined?0.72:1,
      transition:"opacity 0.2s",
    }}>
      {/* Top accent bar */}
      <div style={{height:4,background:declined?`linear-gradient(90deg,${RED},#F87171)`:accepted?`linear-gradient(90deg,${GRN},#34D399)`:`linear-gradient(90deg,${ACC2},${ACC},#818CF8)`}}/>

      {/* ── Contractor header ── */}
      <div style={{padding:"13px 15px 12px",borderBottom:`1px solid ${th.bdrl}`,display:"flex",alignItems:"center",gap:12}}>
        {/* Avatar circle */}
        <div style={{width:46,height:46,borderRadius:14,background:`linear-gradient(135deg,${ACC2},${ACC})`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,boxShadow:`0 4px 14px rgba(99,102,241,0.28)`}}>
          <span style={{fontSize:20,fontWeight:900,color:"#fff"}}>{(inv.cName||"?")[0]}</span>
        </div>
        <div style={{flex:1,minWidth:0}}>
          <p style={{margin:0,fontSize:10,color:th.tm,fontWeight:700,textTransform:"uppercase",letterSpacing:0.5}}>Invite from</p>
          <h4 style={{margin:"2px 0 0",fontSize:15,fontWeight:800,color:th.t1,letterSpacing:-0.3,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{inv.cName}</h4>
        </div>
        <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:5,flexShrink:0}}>
          {/* Rating */}
          <div style={{display:"flex",alignItems:"center",gap:4,background:th.sub,border:`1px solid ${th.bdr}`,borderRadius:8,padding:"4px 9px"}}>
            <svg width={11} height={11} viewBox="0 0 24 24" fill={ORG} stroke={ORG} strokeWidth={1.5}><path d={P.star}/></svg>
            <span style={{fontSize:12,fontWeight:800,color:th.t1}}>{inv.cRating}</span>
          </div>
          {/* Status badge */}
          <div style={{
            padding:"3px 9px",borderRadius:8,
            fontSize:10,fontWeight:800,letterSpacing:0.4,textTransform:"uppercase",
            background:declined?"rgba(239,68,68,0.10)":accepted?"rgba(16,185,129,0.10)":"rgba(99,102,241,0.10)",
            color:declined?RED:accepted?GRN:ACC,
            border:`1px solid ${declined?"rgba(239,68,68,0.22)":accepted?"rgba(16,185,129,0.22)":"rgba(99,102,241,0.22)"}`,
          }}>{declined?"Declined":accepted?"Accepted":"Pending"}</div>
        </div>
      </div>

      {/* ── Job details ── */}
      <div style={{padding:"14px 15px"}}>
        {/* Category + title row */}
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
          <div style={{width:38,height:38,borderRadius:11,background:th.acl,border:`1px solid ${th.bdr}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
            <I n={catIcon} s={17} c={th.acc} w={2}/>
          </div>
          <div style={{flex:1,minWidth:0}}>
            <h3 style={{margin:0,fontSize:16,fontWeight:800,color:th.t1,letterSpacing:-0.4,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{inv.jobTitle}</h3>
            <span style={{fontSize:10,fontWeight:700,color:th.acc,textTransform:"uppercase",letterSpacing:0.5}}>{inv.category}</span>
          </div>
          <span style={{fontSize:17,fontWeight:900,color:th.acc,flexShrink:0}}>₹{inv.wage}<span style={{fontSize:11,fontWeight:500,color:th.tm}}>/day</span></span>
        </div>

        {/* Info pills */}
        <div style={{display:"flex",flexDirection:"column",gap:7,marginBottom:12}}>
          <div style={{display:"flex",alignItems:"center",gap:9}}>
            <div style={{width:26,height:26,borderRadius:8,background:th.sub,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
              <I n="pin" s={12} c={th.acc} w={2}/>
            </div>
            <span style={{fontSize:13,color:th.t2,fontWeight:500}}>{inv.location}</span>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:9}}>
            <div style={{width:26,height:26,borderRadius:8,background:th.sub,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
              <I n="clock" s={12} c={th.acc} w={2}/>
            </div>
            <span style={{fontSize:13,color:th.t2,fontWeight:500}}>{inv.date}</span>
          </div>
          {inv.slots&&(
            <div style={{display:"flex",alignItems:"center",gap:9}}>
              <div style={{width:26,height:26,borderRadius:8,background:th.sub,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <I n="people" s={12} c={th.acc} w={2}/>
              </div>
              <span style={{fontSize:13,color:th.t2,fontWeight:500}}>{inv.slots} slot{inv.slots>1?"s":""} available</span>
            </div>
          )}
        </div>

        {/* Contractor message */}
        {inv.msg&&(
          <div style={{background:th.sub,borderRadius:12,padding:"10px 12px",marginBottom:12,border:`1px solid ${th.bdrl}`}}>
            <p style={{margin:"0 0 4px",fontSize:10,fontWeight:700,color:th.tm,textTransform:"uppercase",letterSpacing:0.5}}>Message from contractor</p>
            <p style={{margin:0,fontSize:13,color:th.t2,lineHeight:1.6,fontStyle:"italic"}}>"{inv.msg}"</p>
          </div>
        )}

        {/* OTP section for accepted invites */}
        {accepted&&(
          <div style={{background:th.sub,borderRadius:14,border:`1px solid ${th.bdr}`,padding:"12px 13px"}}>
            <p style={{margin:"0 0 10px",fontSize:10,fontWeight:700,color:th.tm,textTransform:"uppercase",letterSpacing:0.8,textAlign:"center"}}>Arrival OTP</p>
            {unlocked?(
              <div style={{display:"flex",justifyContent:"center",gap:6}}>
                {digits.map((d,di)=>(
                  <div key={di} style={{width:36,height:44,borderRadius:10,background:th.card,border:`1.5px solid ${ACC}44`,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:`0 2px 8px ${th.sh}`}}>
                    <span style={{fontSize:20,fontWeight:900,color:th.t1}}>{d}</span>
                  </div>
                ))}
              </div>
            ):(
              <div style={{display:"flex",alignItems:"center",gap:10}}>
                <div style={{width:34,height:34,borderRadius:9,background:th.warnBg,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <I n="lock" s={14} c={th.warn} w={2}/>
                </div>
                <div>
                  <p style={{margin:0,fontSize:12,fontWeight:600,color:th.t2}}>{t.otpLocked||"OTP locked"}</p>
                  {unlockAt&&<p style={{margin:"2px 0 0",fontSize:11,color:th.tm}}>Unlocks at <strong style={{color:th.acc}}>{unlockAt}</strong></p>}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Declined info */}
        {declined&&(
          <div style={{background:"rgba(239,68,68,0.06)",borderRadius:12,padding:"10px 12px",border:"1px solid rgba(239,68,68,0.18)",display:"flex",alignItems:"center",gap:10}}>
            <I n="close" s={14} c={RED} w={2.5}/>
            <p style={{margin:0,fontSize:12,color:RED,fontWeight:600}}>You declined this invite</p>
          </div>
        )}
      </div>

      {/* ── Action buttons (pending only) ── */}
      {pending&&(
        <div style={{display:"flex",gap:10,padding:"0 14px 14px"}}>
          <button onClick={handleDecline} style={{
            flex:1,padding:"13px 0",background:"transparent",
            border:`1.5px solid ${RED}55`,borderRadius:14,
            color:RED,fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"inherit",
            display:"flex",alignItems:"center",justifyContent:"center",gap:7,
            opacity:exiting?0.4:1,transition:"opacity 0.2s",
          }}>
            <I n="close" s={14} c={RED} w={2.5}/>
            {exiting==="decline"?"Declining…":"Decline"}
          </button>
          <button onClick={handleAccept} style={{
            flex:2,padding:"13px 0",
            background:exiting==="accept"?"rgba(99,102,241,0.55)":`linear-gradient(135deg,${ACC2},${ACC})`,
            border:"none",borderRadius:14,
            color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"inherit",
            display:"flex",alignItems:"center",justifyContent:"center",gap:7,
            boxShadow:exiting?"none":`0 5px 18px rgba(99,102,241,0.38)`,
            transition:"background 0.2s,box-shadow 0.2s",
          }}>
            <I n="check" s={14} c="#fff" w={2.5}/>
            {exiting==="accept"?"Accepting…":"Accept Invite"}
          </button>
        </div>
      )}
    </div>
  );
}


/* ══════════════════════════════════════════
   CONTRACTOR BOARD
══════════════════════════════════════════ */
function Board({jobs,th,css,t,lang,onAccept,onReject,onOTP,onRate}){
  const total=jobs.length, totalApps=jobs.reduce((s,j)=>s+j.applications.length,0), accepted=jobs.reduce((s,j)=>s+j.applications.filter(a=>a.status==="accepted").length,0);
  return(
    <div style={{padding:"14px 14px 24px"}}>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginBottom:18}}>
        {[[total,"Jobs","board"],[totalApps,"Applied","apply"],[accepted,"Accepted","check"]].map(([v,lb,ic])=>(
          <Card th={th} key={lb} style={{padding:"13px 10px",textAlign:"center"}}>
            <div style={{width:36,height:36,borderRadius:10,background:th.acl,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 8px"}}>
              <I n={ic} s={16} c={th.acc} w={2}/>
            </div>
            <div style={{fontSize:22,fontWeight:900,color:th.t1}}>{v}</div>
            <div style={{fontSize:11,color:th.tm,fontWeight:600,marginTop:2}}>{lb}</div>
          </Card>
        ))}
      </div>
      {jobs.length===0&&(
        <div style={{textAlign:"center",padding:"40px 20px"}}>
          <div style={{width:56,height:56,borderRadius:16,background:th.acl,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px"}}><I n="board" s={24} c={th.acc} w={1.8}/></div>
          <p style={{margin:0,color:th.tm,fontWeight:600}}>No jobs posted yet</p>
        </div>
      )}
      {jobs.map(j=>(
        <Card th={th} key={j.id} style={{marginBottom:12,overflow:"hidden"}}>
          <div style={{height:3,background:`linear-gradient(90deg,${ACC2},${ACC})`}}/>
          <div style={{padding:"14px 15px"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
              <div>
                <h4 style={{margin:"0 0 4px",fontSize:15,fontWeight:800,color:th.t1}}>{j.title}</h4>
                <p style={{margin:0,fontSize:11,color:th.tm}}>{j.location} · ₹{j.wage}/day · {j.date}</p>
              </div>
              <button onClick={()=>onOTP(j)} style={{background:th.acl,border:`1px solid ${th.bdr}`,borderRadius:10,padding:"7px 12px",fontSize:12,fontWeight:700,color:th.act,cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",gap:5}}>
                <I n="key" s={13} c={th.acc} w={2}/>OTP
              </button>
            </div>
            {j.applications.length===0?<p style={{fontSize:12,color:th.tm,margin:0}}>No applicants yet</p>:(
              j.applications.map((app,i)=>(
                <div key={i} style={{background:th.sub,borderRadius:12,padding:"10px 13px",marginTop:8,border:`1px solid ${th.bdr}`,display:"flex",alignItems:"center",gap:10}}>
                  <div style={{width:36,height:36,borderRadius:"50%",background:th.acl,border:`1px solid ${th.bdr}`,display:"flex",alignItems:"center",justifyContent:"center"}}>
                    <span style={{fontSize:13,fontWeight:800,color:th.acc}}>{(app.userName||"?")[0]}</span>
                  </div>
                  <div style={{flex:1}}>
                    <p style={{margin:0,fontSize:13,fontWeight:700,color:th.t1}}>{app.userName}</p>
                    <p style={{margin:0,fontSize:11,color:th.tm}}>{app.status}</p>
                  </div>
                  {app.status==="verified"?(
                    <button onClick={()=>onRate(j,app)} style={{background:th.warnBg,border:`1px solid ${ORG}30`,borderRadius:9,padding:"6px 11px",fontSize:11,fontWeight:700,color:ORG,cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",gap:4}}>
                      <I n="star" s={12} c={ORG} w={2}/>{t.rate}
                    </button>
                  ):app.status==="applied"?(
                    <div style={{display:"flex",gap:6}}>
                      <button onClick={()=>onReject(j,app)} style={{background:th.errBg,border:"none",borderRadius:9,padding:"7px 12px",fontSize:12,fontWeight:700,color:th.err,cursor:"pointer",fontFamily:"inherit"}}>{t.decline}</button>
                      <button onClick={()=>onAccept(j,app)} style={{background:th.acl,border:"none",borderRadius:9,padding:"7px 12px",fontSize:12,fontWeight:700,color:th.act,cursor:"pointer",fontFamily:"inherit"}}>{t.accept}</button>
                    </div>
                  ):null}
                </div>
              ))
            )}
          </div>
        </Card>
      ))}
    </div>
  );
}

/* ══════════════════════════════════════════
   POST JOB
══════════════════════════════════════════ */
function PostJob({th,css,t,lang,onPost}){
  const [f,setF]=useState({jTitle:"",jDesc:"",jLoc:"",jDate:"",jTime:"",jWage:"",workers:"1",category:"construction"});
  const [step,setStep]=useState(1); // 1=basics, 2=schedule, 3=details
  const [locSuggestions,setLocSuggestions]=useState([]);
  const [locFocused,setLocFocused]=useState(false);
  const [showCal,setShowCal]=useState(false);
  const [showClock,setShowClock]=useState(false);
  const [calMonth,setCalMonth]=useState(new Date());
  const [errors,setErrors]=useState({});

  /* ── Google-style location autocomplete using free Nominatim ── */
  const fetchLoc=async(q)=>{
    if(q.length<3){setLocSuggestions([]);return;}
    try{
      const r=await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(q+", India")}&limit=5&countrycodes=in`);
      const d=await r.json();
      setLocSuggestions(d.map(x=>({label:x.display_name.split(",").slice(0,3).join(", "),full:x.display_name})));
    }catch{
      // fallback — static Mumbai areas
      const areas=["Andheri West","Bandra","Powai","Thane","BKC","Kurla","Malad","Goregaon","Dadar","Borivali","Chembur","Ghatkopar","Santacruz","Worli","Lower Parel"];
      setLocSuggestions(areas.filter(a=>a.toLowerCase().includes(q.toLowerCase())).slice(0,5).map(a=>({label:a+", Mumbai",full:a+", Mumbai"})));
    }
  };

  /* ── Calendar helpers ── */
  const today=new Date();
  const getDays=(y,m)=>new Date(y,m+1,0).getDate();
  const getFirstDay=(y,m)=>new Date(y,m,1).getDay();
  const months=["January","February","March","April","May","June","July","August","September","October","November","December"];
  const days=["Su","Mo","Tu","We","Th","Fr","Sa"];

  const selDate=f.jDate?new Date(f.jDate):null;
  const pickDate=(d)=>{
    const dt=new Date(calMonth.getFullYear(),calMonth.getMonth(),d);
    setF(p=>({...p,jDate:dt.toISOString().split("T")[0]}));
    setShowCal(false);
  };
  const formatDate=d=>{if(!d)return"";const dt=new Date(d+"T00:00:00");return dt.toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"});};

  /* ── Clock ── */
  const HOURS=Array.from({length:12},(_,i)=>i+6); // 6am–5pm
  const MINS=["00","15","30","45"];
  const [clockH,setClockH]=useState("7");
  const [clockM,setClockM]=useState("00");
  const [clockAP,setClockAP]=useState("AM");
  const applyTime=()=>{setF(p=>({...p,jTime:`${clockH}:${clockM} ${clockAP}`}));setShowClock(false);};

  /* ── Wage quick-picks ── */
  const WAGE_PRESETS=[600,700,750,800,850,900,950];

  /* ── Validate & submit ── */
  const validate=()=>{
    const e={};
    if(!f.jTitle.trim()) e.jTitle="Job title required";
    if(!f.jLoc.trim())   e.jLoc="Location required";
    if(!f.jDate)         e.jDate="Date required";
    if(!f.jTime)         e.jTime="Time required";
    if(!f.jWage)         e.jWage="Wage required";
    setErrors(e);
    return Object.keys(e).length===0;
  };
  const submit=()=>{
    if(!validate()) return;
    const dateStr=`${formatDate(f.jDate).replace(/\b(Sun|Mon|Tue|Wed|Thu|Fri|Sat)\b\s*/,"")}, ${f.jTime}`;
    onPost({...f,title:f.jTitle,location:f.jLoc,date:dateStr,wage:parseInt(f.jWage)||600,category:f.category});
  };

  /* ── Shared field wrapper style ── */
  const fieldBox={
    background:th.card,
    border:`1.5px solid ${th.bdr}`,
    borderRadius:16,
    padding:"14px 16px",
    display:"flex",alignItems:"center",gap:12,
    cursor:"pointer",
    boxShadow:`0 2px 10px ${th.sh}`,
    transition:"border-color 0.2s, box-shadow 0.2s",
  };
  const fieldBoxFocused={
    ...fieldBox,
    border:`1.5px solid ${ACC}`,
    boxShadow:`0 0 0 3px rgba(99,102,241,0.12), 0 2px 10px ${th.sh}`,
  };

  return(
    <div style={{background:th.bgPage,minHeight:"100%"}}>
      {/* ── HEADER ── */}
      <div style={{
        background:th.hdr,padding:"20px 18px 22px",
        position:"relative",overflow:"hidden",
      }}>
        <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(rgba(255,255,255,0.06) 1px,transparent 1px)",backgroundSize:"20px 20px",pointerEvents:"none"}}/>
        <div style={{position:"absolute",top:-40,right:-40,width:180,height:180,borderRadius:"50%",background:"rgba(255,255,255,0.06)",pointerEvents:"none"}}/>
        <div style={{position:"relative"}}>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
            <div style={{width:40,height:40,borderRadius:12,background:"rgba(255,255,255,0.18)",border:"1px solid rgba(255,255,255,0.25)",display:"flex",alignItems:"center",justifyContent:"center"}}>
              <I n="post" s={18} c="#fff" w={2.2}/>
            </div>
            <div>
              <h2 style={{margin:0,color:"#fff",fontSize:20,fontWeight:800,letterSpacing:-0.5}}>Post a Job</h2>
              <p style={{margin:0,color:"rgba(255,255,255,0.55)",fontSize:12}}>Fill details to find the right worker</p>
            </div>
          </div>
          {/* Step indicator */}
          <div style={{display:"flex",gap:6,marginTop:4}}>
            {[1,2,3].map(s=>(
              <div key={s} style={{
                height:4,flex:1,borderRadius:4,
                background:s<=step?"rgba(255,255,255,0.90)":"rgba(255,255,255,0.22)",
                transition:"background 0.3s",
              }}/>
            ))}
          </div>
          <p style={{margin:"6px 0 0",color:"rgba(255,255,255,0.50)",fontSize:11,fontWeight:600}}>
            {step===1?"Step 1 — Job basics":step===2?"Step 2 — Schedule & wage":"Step 3 — Workers & description"}
          </p>
        </div>
      </div>

      <div style={{padding:"18px 16px 100px"}}>

        {/* ══ STEP 1: Job basics ══ */}
        {step===1&&(
          <div style={{display:"flex",flexDirection:"column",gap:14}}>

            {/* Category picker — icon grid */}
            <div>
              <p style={{margin:"0 0 10px",fontSize:11,fontWeight:700,color:th.tm,textTransform:"uppercase",letterSpacing:0.6}}>Category</p>
              <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8}}>
                {CATS.filter(c=>c.id!=="all").map(c=>{
                  const on=f.category===c.id;
                  return(
                    <button key={c.id} onClick={()=>setF(p=>({...p,category:c.id}))} style={{
                      padding:"10px 4px",borderRadius:14,cursor:"pointer",fontFamily:"inherit",
                      background:on?`linear-gradient(135deg,${ACC2},${ACC})`:th.card,
                      border:`1.5px solid ${on?ACC:th.bdr}`,
                      display:"flex",flexDirection:"column",alignItems:"center",gap:5,
                      boxShadow:on?`0 4px 16px rgba(99,102,241,0.35)`:`0 1px 4px ${th.sh}`,
                      transition:"all 0.18s",
                    }}>
                      <I n={c.icon} s={16} c={on?"#fff":th.acc} w={on?2.2:1.8}/>
                      <span style={{fontSize:9,fontWeight:700,color:on?"#fff":th.tm,textAlign:"center",lineHeight:1.2,letterSpacing:0.2}}>{c.label.split(" ")[0]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Job title */}
            <div>
              <p style={{margin:"0 0 8px",fontSize:11,fontWeight:700,color:th.tm,textTransform:"uppercase",letterSpacing:0.6}}>Job Title</p>
              <div style={errors.jTitle?{...fieldBox,border:`1.5px solid ${RED}`}:fieldBox}>
                <I n="bag" s={17} c={errors.jTitle?RED:th.acc} w={2}/>
                <input
                  value={f.jTitle}
                  onChange={e=>setF(p=>({...p,jTitle:e.target.value}))}
                  placeholder="e.g. Senior Mason, Electrician…"
                  style={{flex:1,border:"none",outline:"none",fontSize:15,fontWeight:600,color:th.t1,background:"transparent",fontFamily:"inherit"}}
                />
              </div>
              {errors.jTitle&&<p style={{margin:"5px 0 0",fontSize:11,color:RED}}>{errors.jTitle}</p>}
            </div>

            {/* Location with Google-style autocomplete */}
            <div style={{position:"relative"}}>
              <p style={{margin:"0 0 8px",fontSize:11,fontWeight:700,color:th.tm,textTransform:"uppercase",letterSpacing:0.6}}>Work Location</p>
              <div style={locFocused?fieldBoxFocused:(errors.jLoc?{...fieldBox,border:`1.5px solid ${RED}`}:fieldBox)}>
                <I n="pin" s={17} c={locFocused?ACC:(errors.jLoc?RED:th.acc)} w={2}/>
                <input
                  value={f.jLoc}
                  onFocus={()=>setLocFocused(true)}
                  onBlur={()=>setTimeout(()=>setLocFocused(false),180)}
                  onChange={e=>{setF(p=>({...p,jLoc:e.target.value}));fetchLoc(e.target.value);}}
                  placeholder="Search area, landmark, city…"
                  style={{flex:1,border:"none",outline:"none",fontSize:15,fontWeight:500,color:th.t1,background:"transparent",fontFamily:"inherit"}}
                  autoComplete="off"
                />
                {f.jLoc&&<button onClick={()=>{setF(p=>({...p,jLoc:""}));setLocSuggestions([]);}} style={{background:"none",border:"none",cursor:"pointer",padding:0}}><I n="close" s={13} c={th.tm} w={2.5}/></button>}
              </div>
              {errors.jLoc&&<p style={{margin:"5px 0 0",fontSize:11,color:RED}}>{errors.jLoc}</p>}

              {/* Dropdown suggestions */}
              {locFocused&&locSuggestions.length>0&&(
                <div style={{
                  position:"absolute",top:"100%",left:0,right:0,zIndex:50,marginTop:4,
                  background:th.card,
                  border:`1.5px solid ${th.bdr}`,
                  borderRadius:16,overflow:"hidden",
                  boxShadow:`0 8px 32px rgba(0,0,0,0.18)`,
                }}>
                  {locSuggestions.map((s,i)=>(
                    <button key={i} onMouseDown={()=>{setF(p=>({...p,jLoc:s.label}));setLocSuggestions([]);}} style={{
                      width:"100%",textAlign:"left",padding:"12px 16px",
                      background:"transparent",border:"none",borderBottom:i<locSuggestions.length-1?`1px solid ${th.bdrl}`:"none",
                      cursor:"pointer",fontFamily:"inherit",
                      display:"flex",alignItems:"center",gap:10,
                    }}>
                      <div style={{width:28,height:28,borderRadius:8,background:th.acl,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                        <I n="pin" s={13} c={th.acc} w={2}/>
                      </div>
                      <div>
                        <p style={{margin:0,fontSize:13,fontWeight:600,color:th.t1,lineHeight:1.3}}>{s.label.split(",")[0]}</p>
                        <p style={{margin:0,fontSize:11,color:th.tm,lineHeight:1.3}}>{s.label.split(",").slice(1).join(",").trim()}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* "Use current location" shortcut */}
              <button onClick={()=>setF(p=>({...p,jLoc:"Current Site Location"}))} style={{
                marginTop:8,display:"flex",alignItems:"center",gap:6,
                background:"none",border:"none",cursor:"pointer",fontFamily:"inherit",padding:0,
              }}>
                <I n="locate" s={13} c={ACC} w={2}/>
                <span style={{fontSize:12,color:ACC,fontWeight:600}}>Use current location</span>
              </button>
            </div>

            <button onClick={()=>setStep(2)} style={{
              width:"100%",padding:"15px",
              background:`linear-gradient(135deg,${ACC2},${ACC})`,
              border:"none",borderRadius:16,
              color:"#fff",fontSize:15,fontWeight:700,
              cursor:"pointer",fontFamily:"inherit",
              boxShadow:`0 6px 24px rgba(99,102,241,0.38)`,
              display:"flex",alignItems:"center",justifyContent:"center",gap:8,
              marginTop:4,
            }}>
              Next — Schedule <I n="chevron" s={15} c="#fff" w={2.5}/>
            </button>
          </div>
        )}

        {/* ══ STEP 2: Schedule & wage ══ */}
        {step===2&&(
          <div style={{display:"flex",flexDirection:"column",gap:14}}>

            {/* Date picker */}
            <div>
              <p style={{margin:"0 0 8px",fontSize:11,fontWeight:700,color:th.tm,textTransform:"uppercase",letterSpacing:0.6}}>Reporting Date</p>
              <div onClick={()=>{setShowCal(v=>!v);setShowClock(false);}} style={errors.jDate?{...fieldBox,border:`1.5px solid ${RED}`,cursor:"pointer"}:{...fieldBox,cursor:"pointer",border:showCal?`1.5px solid ${ACC}`:fieldBox.border,boxShadow:showCal?`0 0 0 3px rgba(99,102,241,0.12)`:fieldBox.boxShadow}}>
                <div style={{width:34,height:34,borderRadius:10,background:f.jDate?`linear-gradient(135deg,${ACC2},${ACC})`:th.acl,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <I n="clock" s={16} c={f.jDate?"#fff":th.acc} w={2}/>
                </div>
                <div style={{flex:1}}>
                  <p style={{margin:0,fontSize:f.jDate?15:14,fontWeight:f.jDate?700:400,color:f.jDate?th.t1:th.tm}}>
                    {f.jDate?formatDate(f.jDate):"Select reporting date"}
                  </p>
                  {!f.jDate&&<p style={{margin:0,fontSize:11,color:th.tm}}>Tap to open calendar</p>}
                </div>
                <I n="chevron" s={14} c={th.tm} w={2} style={{transform:showCal?"rotate(90deg)":"rotate(0deg)",transition:"transform 0.2s"}}/>
              </div>
              {errors.jDate&&<p style={{margin:"5px 0 0",fontSize:11,color:RED}}>{errors.jDate}</p>}

              {/* Calendar inline */}
              {showCal&&(
                <div style={{
                  marginTop:8,background:th.card,border:`1.5px solid ${ACC}`,
                  borderRadius:18,padding:"16px 14px",
                  boxShadow:`0 8px 32px rgba(99,102,241,0.18)`,
                }}>
                  {/* Month nav */}
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}}>
                    <button onClick={()=>setCalMonth(d=>new Date(d.getFullYear(),d.getMonth()-1,1))} style={{
                      width:32,height:32,borderRadius:10,background:th.acl,border:`1px solid ${th.bdr}`,
                      display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",
                    }}>
                      <I n="back" s={14} c={th.acc} w={2.2}/>
                    </button>
                    <p style={{margin:0,fontSize:14,fontWeight:800,color:th.t1}}>
                      {months[calMonth.getMonth()]} {calMonth.getFullYear()}
                    </p>
                    <button onClick={()=>setCalMonth(d=>new Date(d.getFullYear(),d.getMonth()+1,1))} style={{
                      width:32,height:32,borderRadius:10,background:th.acl,border:`1px solid ${th.bdr}`,
                      display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",
                    }}>
                      <I n="chevron" s={14} c={th.acc} w={2.2}/>
                    </button>
                  </div>
                  {/* Day headers */}
                  <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:2,marginBottom:6}}>
                    {days.map(d=><div key={d} style={{textAlign:"center",fontSize:10,fontWeight:700,color:th.tm,padding:"3px 0"}}>{d}</div>)}
                  </div>
                  {/* Day cells */}
                  <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:3}}>
                    {Array.from({length:getFirstDay(calMonth.getFullYear(),calMonth.getMonth())},(_,i)=>(
                      <div key={"e"+i}/>
                    ))}
                    {Array.from({length:getDays(calMonth.getFullYear(),calMonth.getMonth())},(_,i)=>{
                      const d=i+1;
                      const thisDate=new Date(calMonth.getFullYear(),calMonth.getMonth(),d);
                      const isPast=thisDate<new Date(today.getFullYear(),today.getMonth(),today.getDate());
                      const isSel=selDate&&thisDate.toDateString()===selDate.toDateString();
                      const isToday=thisDate.toDateString()===today.toDateString();
                      return(
                        <button key={d} onClick={()=>!isPast&&pickDate(d)} disabled={isPast} style={{
                          aspectRatio:"1",borderRadius:10,border:"none",
                          background:isSel?`linear-gradient(135deg,${ACC2},${ACC})`:isToday?th.acl:"transparent",
                          color:isSel?"#fff":isPast?th.tm:isToday?th.acc:th.t1,
                          fontSize:13,fontWeight:isSel||isToday?700:400,
                          cursor:isPast?"default":"pointer",
                          opacity:isPast?0.35:1,
                          boxShadow:isSel?`0 3px 10px rgba(99,102,241,0.40)`:"none",
                        }}>{d}</button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Time picker */}
            <div>
              <p style={{margin:"0 0 8px",fontSize:11,fontWeight:700,color:th.tm,textTransform:"uppercase",letterSpacing:0.6}}>Reporting Time</p>
              <div onClick={()=>{setShowClock(v=>!v);setShowCal(false);}} style={{
                ...fieldBox,cursor:"pointer",
                border:errors.jTime?`1.5px solid ${RED}`:showClock?`1.5px solid ${ACC}`:fieldBox.border,
                boxShadow:showClock?`0 0 0 3px rgba(99,102,241,0.12)`:fieldBox.boxShadow,
              }}>
                <div style={{width:34,height:34,borderRadius:10,background:f.jTime?`linear-gradient(135deg,${ACC2},${ACC})`:th.acl,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={f.jTime?"#fff":th.acc} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                  </svg>
                </div>
                <div style={{flex:1}}>
                  <p style={{margin:0,fontSize:f.jTime?15:14,fontWeight:f.jTime?700:400,color:f.jTime?th.t1:th.tm}}>
                    {f.jTime||"Select reporting time"}
                  </p>
                  {!f.jTime&&<p style={{margin:0,fontSize:11,color:th.tm}}>Tap to set time</p>}
                </div>
                <I n="chevron" s={14} c={th.tm} w={2} style={{transform:showClock?"rotate(90deg)":"rotate(0deg)",transition:"transform 0.2s"}}/>
              </div>
              {errors.jTime&&<p style={{margin:"5px 0 0",fontSize:11,color:RED}}>{errors.jTime}</p>}

              {/* Clock panel */}
              {showClock&&(
                <div style={{
                  marginTop:8,background:th.card,border:`1.5px solid ${ACC}`,
                  borderRadius:20,padding:"18px 16px",
                  boxShadow:`0 12px 40px rgba(99,102,241,0.22)`,
                }}>
                  {/* ── AM / PM toggle ── */}
                  <div style={{display:"flex",gap:8,marginBottom:16}}>
                    {["AM","PM"].map(ap=>(
                      <button key={ap} onClick={()=>setClockAP(ap)} style={{
                        flex:1,padding:"9px",borderRadius:12,border:"none",cursor:"pointer",fontFamily:"inherit",
                        background:clockAP===ap?`linear-gradient(135deg,${ACC2},${ACC})`:th.sub,
                        color:clockAP===ap?"#fff":th.tm,fontSize:14,fontWeight:700,
                        boxShadow:clockAP===ap?`0 4px 14px rgba(99,102,241,0.38)`:"none",
                      }}>{ap}</button>
                    ))}
                  </div>
                  {/* ── ANALOG CLOCK FACE ── */}
                  {(()=>{
                    const hNum=parseInt(clockH)||7;
                    const mNum=parseInt(clockM)||0;
                    const cx=100,cy=100,R=82;
                    const toRad=deg=>deg*Math.PI/180;
                    const hDeg=(hNum%12)*30+mNum*0.5-90;
                    const mDeg=mNum*6-90;
                    const hx=cx+Math.cos(toRad(hDeg))*48,hy=cy+Math.sin(toRad(hDeg))*48;
                    const mx=cx+Math.cos(toRad(mDeg))*68,my=cy+Math.sin(toRad(mDeg))*68;
                    return(
                      <div style={{display:"flex",justifyContent:"center",marginBottom:16}}>
                        <svg width="200" height="200" viewBox="0 0 200 200">
                          {/* Face */}
                          <circle cx={cx} cy={cy} r={R} fill={th.sub} stroke={ACC} strokeWidth="2.5"/>
                          <circle cx={cx} cy={cy} r={R-2} fill="none" stroke={`${ACC}22`} strokeWidth="8"/>
                          {/* 12 hour ticks */}
                          {[...Array(12)].map((_,i)=>{
                            const a=toRad(i*30-90);
                            const x1=cx+Math.cos(a)*(R-14),y1=cy+Math.sin(a)*(R-14);
                            const x2=cx+Math.cos(a)*(R-4),y2=cy+Math.sin(a)*(R-4);
                            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={th.t2} strokeWidth="2.5" strokeLinecap="round"/>;
                          })}
                          {/* 60 minute ticks */}
                          {[...Array(60)].map((_,i)=>{
                            if(i%5===0) return null;
                            const a=toRad(i*6-90);
                            const x1=cx+Math.cos(a)*(R-8),y1=cy+Math.sin(a)*(R-8);
                            const x2=cx+Math.cos(a)*(R-4),y2=cy+Math.sin(a)*(R-4);
                            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={th.tm} strokeWidth="1" strokeLinecap="round" opacity="0.6"/>;
                          })}
                          {/* Hour numbers */}
                          {[12,1,2,3,4,5,6,7,8,9,10,11].map((n,i)=>{
                            const a=toRad(i*30-90);
                            const tx=cx+Math.cos(a)*(R-28),ty=cy+Math.sin(a)*(R-28);
                            return <text key={n} x={tx} y={ty} textAnchor="middle" dominantBaseline="central" fontSize="12" fontWeight="700" fill={th.t1} fontFamily="DM Sans,sans-serif">{n}</text>;
                          })}
                          {/* Hour hand */}
                          <line x1={cx} y1={cy} x2={hx} y2={hy} stroke={th.t1} strokeWidth="4.5" strokeLinecap="round"/>
                          {/* Minute hand */}
                          <line x1={cx} y1={cy} x2={mx} y2={my} stroke={ACC} strokeWidth="3" strokeLinecap="round"/>
                          {/* Second-hand style accent */}
                          <circle cx={cx} cy={cy} r="6" fill={ACC}/>
                          <circle cx={cx} cy={cy} r="2.5" fill="#fff"/>
                        </svg>
                      </div>
                    );
                  })()}
                  {/* ── Hour scroll strip ── */}
                  <div style={{marginBottom:12}}>
                    <p style={{margin:"0 0 7px",fontSize:10,fontWeight:700,color:th.tm,textTransform:"uppercase",letterSpacing:0.6}}>Hour</p>
                    <div style={{display:"flex",gap:5,overflowX:"auto",paddingBottom:2,WebkitOverflowScrolling:"touch"}}>
                      <style>{`::-webkit-scrollbar{display:none}`}</style>
                      {[...Array(12)].map((_,i)=>{
                        const h=String(i+1),on=clockH===h;
                        return(
                          <button key={h} onClick={()=>setClockH(h)} style={{
                            flexShrink:0,width:40,height:40,borderRadius:12,border:"none",cursor:"pointer",fontFamily:"inherit",
                            background:on?`linear-gradient(135deg,${ACC2},${ACC})`:th.sub,
                            color:on?"#fff":th.t2,fontSize:14,fontWeight:on?800:500,
                            boxShadow:on?`0 3px 10px rgba(99,102,241,0.40)`:"none",
                          }}>{i+1}</button>
                        );
                      })}
                    </div>
                  </div>
                  {/* ── Minute pills ── */}
                  <div style={{marginBottom:14}}>
                    <p style={{margin:"0 0 7px",fontSize:10,fontWeight:700,color:th.tm,textTransform:"uppercase",letterSpacing:0.6}}>Minutes</p>
                    <div style={{display:"flex",gap:6}}>
                      {["00","15","30","45"].map(m=>{
                        const on=clockM===m;
                        return(
                          <button key={m} onClick={()=>setClockM(m)} style={{
                            flex:1,padding:"10px 4px",borderRadius:12,border:"none",cursor:"pointer",fontFamily:"inherit",
                            background:on?`linear-gradient(135deg,${ACC2},${ACC})`:th.sub,
                            color:on?"#fff":th.t2,fontSize:14,fontWeight:on?800:500,
                            boxShadow:on?`0 3px 10px rgba(99,102,241,0.40)`:"none",
                          }}>:{m}</button>
                        );
                      })}
                    </div>
                  </div>
                  {/* ── Preview + Confirm ── */}
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",paddingTop:12,borderTop:`1px solid ${th.bdrl}`}}>
                    <div>
                      <p style={{margin:"0 0 2px",fontSize:11,color:th.tm,fontWeight:600}}>Selected time</p>
                      <p style={{margin:0,fontSize:26,fontWeight:900,color:th.t1,letterSpacing:-0.5}}>
                        {clockH}:{clockM} <span style={{fontSize:15,color:th.acc,fontWeight:700}}>{clockAP}</span>
                      </p>
                    </div>
                    <button onClick={applyTime} style={{
                      padding:"11px 22px",background:`linear-gradient(135deg,${ACC2},${ACC})`,
                      border:"none",borderRadius:14,color:"#fff",fontSize:14,fontWeight:700,
                      cursor:"pointer",fontFamily:"inherit",
                      boxShadow:`0 4px 16px rgba(99,102,241,0.42)`,
                    }}>Confirm</button>
                  </div>
                </div>
              )}
            </div>

            {/* Wage */}
            <div>
              <p style={{margin:"0 0 8px",fontSize:11,fontWeight:700,color:th.tm,textTransform:"uppercase",letterSpacing:0.6}}>Daily Wage (₹)</p>
              {/* Quick presets */}
              <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10}}>
                {WAGE_PRESETS.map(w=>{
                  const on=f.jWage===String(w);
                  return(
                    <button key={w} onClick={()=>setF(p=>({...p,jWage:String(w)}))} style={{
                      padding:"7px 14px",borderRadius:10,border:"none",cursor:"pointer",fontFamily:"inherit",
                      background:on?`linear-gradient(135deg,${ACC2},${ACC})`:th.card,
                      border:`1.5px solid ${on?ACC:th.bdr}`,
                      color:on?"#fff":th.t2,
                      fontSize:13,fontWeight:on?700:500,
                      boxShadow:on?`0 3px 10px rgba(99,102,241,0.35)`:`0 1px 4px ${th.sh}`,
                    }}>₹{w}</button>
                  );
                })}
              </div>
              <div style={errors.jWage?{...fieldBox,border:`1.5px solid ${RED}`}:fieldBox}>
                <I n="money" s={17} c={errors.jWage?RED:th.acc} w={2}/>
                <input
                  value={f.jWage}
                  onChange={e=>setF(p=>({...p,jWage:e.target.value.replace(/\D/g,"")}))}
                  placeholder="Enter custom amount"
                  type="tel"
                  style={{flex:1,border:"none",outline:"none",fontSize:15,fontWeight:600,color:th.t1,background:"transparent",fontFamily:"inherit"}}
                />
                {f.jWage&&<span style={{fontSize:12,color:th.tm,fontWeight:600}}>₹{f.jWage}/day</span>}
              </div>
              {errors.jWage&&<p style={{margin:"5px 0 0",fontSize:11,color:RED}}>{errors.jWage}</p>}
            </div>

            {/* Workers needed */}
            <div>
              <p style={{margin:"0 0 8px",fontSize:11,fontWeight:700,color:th.tm,textTransform:"uppercase",letterSpacing:0.6}}>Workers Needed</p>
              <div style={{display:"flex",gap:8}}>
                {["1","2","3","4","5+"].map(n=>{
                  const on=f.workers===n;
                  return(
                    <button key={n} onClick={()=>setF(p=>({...p,workers:n}))} style={{
                      flex:1,padding:"11px 4px",borderRadius:12,border:"none",cursor:"pointer",fontFamily:"inherit",
                      background:on?`linear-gradient(135deg,${ACC2},${ACC})`:th.card,
                      border:`1.5px solid ${on?ACC:th.bdr}`,
                      color:on?"#fff":th.t2,
                      fontSize:14,fontWeight:on?800:500,
                      boxShadow:on?`0 3px 12px rgba(99,102,241,0.38)`:`0 1px 4px ${th.sh}`,
                    }}>{n}</button>
                  );
                })}
              </div>
            </div>

            <div style={{display:"flex",gap:10,marginTop:4}}>
              <button onClick={()=>setStep(1)} style={{
                flex:1,padding:"14px",background:th.sub,border:`1.5px solid ${th.bdr}`,
                borderRadius:16,color:th.t2,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:"inherit",
              }}>← Back</button>
              <button onClick={()=>setStep(3)} style={{
                flex:2,padding:"14px",background:`linear-gradient(135deg,${ACC2},${ACC})`,
                border:"none",borderRadius:16,color:"#fff",fontSize:14,fontWeight:700,
                cursor:"pointer",fontFamily:"inherit",
                boxShadow:`0 6px 24px rgba(99,102,241,0.38)`,
                display:"flex",alignItems:"center",justifyContent:"center",gap:8,
              }}>Next — Details <I n="chevron" s={15} c="#fff" w={2.5}/></button>
            </div>
          </div>
        )}

        {/* ══ STEP 3: Description ══ */}
        {step===3&&(
          <div style={{display:"flex",flexDirection:"column",gap:14}}>

            {/* Summary card */}
            <div style={{
              background:th.card,borderRadius:18,
              border:`1.5px solid ${th.bdr}`,
              padding:"14px 16px",
              boxShadow:`0 2px 12px ${th.sh}`,
            }}>
              <p style={{margin:"0 0 10px",fontSize:10,fontWeight:700,color:th.tm,textTransform:"uppercase",letterSpacing:0.6}}>Job Summary</p>
              <div style={{display:"flex",flexDirection:"column",gap:8}}>
                {[
                  {ic:"bag",  v:f.jTitle||"—"},
                  {ic:"pin",  v:f.jLoc||"—"},
                  {ic:"clock",v:f.jDate?`${formatDate(f.jDate)}${f.jTime?", "+f.jTime:""}`:"—"},
                  {ic:"money",v:f.jWage?`₹${f.jWage}/day`:"—"},
                  {ic:"people",v:`${f.workers} worker${f.workers==="1"?"":"s"}`},
                ].map((row,i)=>(
                  <div key={i} style={{display:"flex",alignItems:"center",gap:10}}>
                    <I n={row.ic} s={13} c={th.acc} w={2}/>
                    <span style={{fontSize:13,color:th.t2,fontWeight:500}}>{row.v}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div>
              <p style={{margin:"0 0 8px",fontSize:11,fontWeight:700,color:th.tm,textTransform:"uppercase",letterSpacing:0.6}}>Job Description</p>
              <textarea
                value={f.jDesc}
                onChange={e=>setF(p=>({...p,jDesc:e.target.value}))}
                placeholder="Describe the work, requirements, tools provided, safety gear, etc…"
                rows={4}
                style={{
                  width:"100%",padding:"14px 16px",
                  background:th.card,
                  border:`1.5px solid ${th.bdr}`,
                  borderRadius:16,fontSize:14,color:th.t1,
                  fontFamily:"inherit",outline:"none",resize:"none",
                  boxSizing:"border-box",lineHeight:1.6,
                  boxShadow:`0 2px 10px ${th.sh}`,
                }}
                onFocus={e=>{e.target.style.borderColor=ACC;e.target.style.boxShadow=`0 0 0 3px rgba(99,102,241,0.12)`;}}
                onBlur={e=>{e.target.style.borderColor=th.bdr;e.target.style.boxShadow=`0 2px 10px ${th.sh}`;}}
              />
            </div>

            {/* Requirements quick tags */}
            <div>
              <p style={{margin:"0 0 8px",fontSize:11,fontWeight:700,color:th.tm,textTransform:"uppercase",letterSpacing:0.6}}>Common requirements</p>
              <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
                {["Experience required","Fresher OK","Own tools","Tools provided","Safety gear","Night shift","Physical work","Outdoor"].map(tag=>(
                  <button key={tag} onClick={()=>setF(p=>({...p,jDesc:(p.jDesc?p.jDesc+", ":"")+tag}))} style={{
                    padding:"6px 12px",borderRadius:20,cursor:"pointer",fontFamily:"inherit",
                    background:th.sub,border:`1px solid ${th.bdr}`,
                    color:th.t2,fontSize:12,fontWeight:500,
                  }}>+ {tag}</button>
                ))}
              </div>
            </div>

            <div style={{display:"flex",gap:10,marginTop:4}}>
              <button onClick={()=>setStep(2)} style={{
                flex:1,padding:"14px",background:th.sub,border:`1.5px solid ${th.bdr}`,
                borderRadius:16,color:th.t2,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:"inherit",
              }}>← Back</button>
              <button onClick={submit} style={{
                flex:2,padding:"14px",
                background:`linear-gradient(135deg,${ACC2},${ACC})`,
                border:"none",borderRadius:16,color:"#fff",fontSize:15,fontWeight:800,
                cursor:"pointer",fontFamily:"inherit",
                boxShadow:`0 8px 28px rgba(99,102,241,0.45)`,
                letterSpacing:-0.3,
              }}>Post Job →</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   CONTRACTOR CONNECT
══════════════════════════════════════════ */
function ContractorConnect({th,css,t,jobs}){
  return(
    <div style={{padding:"14px 14px 24px"}}>
      <h2 style={{margin:"0 0 4px",fontSize:20,fontWeight:800,color:th.t1,letterSpacing:-0.5}}>{t.connectTitle}</h2>
      <p style={{margin:"0 0 18px",fontSize:13,color:th.tm}}>Send invites directly to laborers for your jobs</p>
      {jobs.length===0&&(
        <div style={{textAlign:"center",padding:"40px 20px"}}>
          <div style={{width:56,height:56,borderRadius:16,background:th.acl,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px"}}><I n="connect" s={24} c={th.acc} w={1.8}/></div>
          <p style={{margin:0,color:th.tm,fontWeight:600}}>Post a job first to send invites</p>
        </div>
      )}
      {jobs.slice(0,4).map(j=>(
        <Card th={th} key={j.id} style={{marginBottom:12,padding:"14px 15px"}}>
          <h4 style={{margin:"0 0 4px",fontSize:14,fontWeight:800,color:th.t1}}>{j.title}</h4>
          <p style={{margin:"0 0 12px",fontSize:12,color:th.tm}}>{j.location} · ₹{j.wage}/day</p>
          <button style={{background:th.acl,border:`1px solid ${th.bdr}`,borderRadius:11,padding:"9px 18px",fontSize:13,fontWeight:700,color:th.act,cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",gap:6}}>
            <I n="send" s={14} c={th.acc} w={2}/>Send Invite
          </button>
        </Card>
      ))}
    </div>
  );
}

/* ══════════════════════════════════════════
   CHAT
══════════════════════════════════════════ */
function Chat({th,css,t,lang,job}){
  const [msgs,setMsgs]=useState([
    {from:"contractor",text:"Hello! Your application has been reviewed.",time:"10:02 AM"},
    {from:"me",text:"Thank you! I will be on time.",time:"10:05 AM"},
  ]);
  const [input,setInput]=useState("");
  const ref=useRef(null);
  useEffect(()=>{if(ref.current)ref.current.scrollTop=ref.current.scrollHeight;},[msgs]);
  const send=()=>{if(!input.trim())return;setMsgs(p=>[...p,{from:"me",text:input.trim(),time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}]);setInput("");};
  return(
    <div style={{display:"flex",flexDirection:"column",height:"100%"}}>
      <div style={{padding:"12px 16px",borderBottom:`1px solid ${th.bdrl}`,background:th.card}}>
        <h4 style={{margin:0,fontWeight:800,fontSize:15,color:th.t1}}>{job.title}</h4>
        <p style={{margin:0,fontSize:12,color:th.tm}}>{job.cName}</p>
      </div>
      <div ref={ref} style={{flex:1,overflowY:"auto",padding:"16px",display:"flex",flexDirection:"column",gap:10}}>
        {msgs.map((m,i)=>(
          <div key={i} style={{display:"flex",justifyContent:m.from==="me"?"flex-end":"flex-start"}}>
            <div style={{maxWidth:"72%",background:m.from==="me"?`linear-gradient(135deg,${ACC2},${ACC})`:(th.isDark?"rgba(255,255,255,0.08)":th.sub),borderRadius:m.from==="me"?"16px 16px 4px 16px":"16px 16px 16px 4px",padding:"10px 14px",boxShadow:m.from==="me"?`0 4px 16px rgba(99,102,241,0.30)`:th.sh}}>
              <p style={{margin:"0 0 3px",fontSize:14,color:m.from==="me"?"#fff":th.t1}}>{m.text}</p>
              <p style={{margin:0,fontSize:10,color:m.from==="me"?"rgba(255,255,255,0.60)":th.tm}}>{m.time}</p>
            </div>
          </div>
        ))}
      </div>
      <div style={{padding:"12px 16px",borderTop:`1px solid ${th.bdrl}`,display:"flex",gap:10,background:th.card,paddingBottom:`calc(12px + env(safe-area-inset-bottom,0px))`}}>
        <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder={t.msgPh}
          style={{flex:1,padding:"11px 16px",border:`1.5px solid ${th.bdr}`,borderRadius:14,fontSize:14,color:th.t1,background:th.inp,fontFamily:"inherit",outline:"none"}}/>
        <button onClick={send} style={{width:44,height:44,borderRadius:14,background:`linear-gradient(135deg,${ACC2},${ACC})`,border:"none",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0,boxShadow:`0 4px 16px rgba(99,102,241,0.35)`}}>
          <I n="send" s={18} c="#fff" w={2}/>
        </button>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   MODALS
══════════════════════════════════════════ */
function Modal({th,children,onClose}){
  return(
    <div onClick={e=>{if(e.target===e.currentTarget)onClose&&onClose();}} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.55)",display:"flex",alignItems:"flex-end",zIndex:300,backdropFilter:"blur(6px)"}}>
      <div style={{background:th.modal,borderRadius:"24px 24px 0 0",width:"100%",maxWidth:480,margin:"0 auto",maxHeight:"90vh",overflowY:"auto",boxShadow:"0 -8px 50px rgba(0,0,0,0.30)",border:`1px solid ${th.bdr}`,borderBottom:"none"}}>
        <div style={{width:36,height:4,borderRadius:4,background:th.bdr,margin:"16px auto 0"}}/>
        {children}
      </div>
    </div>
  );
}

function WarnModal({th,css,t,job,user,onOk,onNo}){
  const ns=5-(user?.penalties||0);
  return(
    <Modal th={th} onClose={onNo}>
      <div style={{padding:"18px 20px 36px"}}>
        <div style={{width:52,height:52,borderRadius:16,background:th.warnBg,border:`1px solid ${th.warn}30`,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:14}}>
          <I n="warn" s={24} c={th.warn} w={1.8}/>
        </div>
        <h3 style={{margin:"0 0 8px",fontSize:19,fontWeight:800,color:th.t1}}>{t.warnTitle}</h3>
        <p style={{margin:"0 0 14px",fontSize:14,color:th.t2,lineHeight:1.6}}>{t.warnText}</p>
        <div style={{background:th.sub,borderRadius:12,padding:"12px 14px",marginBottom:20,border:`1px solid ${th.bdr}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <span style={{fontSize:13,color:th.t2,fontWeight:600}}>{t.noshows} remaining</span>
          <span style={{fontSize:18,fontWeight:900,color:th.warn}}>{ns} / 5</span>
        </div>
        <button onClick={()=>onOk(job)} style={{...css.btn,background:`linear-gradient(135deg,${ACC2},${ACC})`,marginBottom:10}}>{t.warnOk}</button>
        <button onClick={onNo} style={{width:"100%",padding:"13px",background:"transparent",border:`1.5px solid ${th.bdr}`,color:th.t2,borderRadius:16,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>{t.warnNo}</button>
      </div>
    </Modal>
  );
}

function OTPModal({th,css,t,job,onVerify,onNo}){
  const [val,setVal]=useState("");
  return(
    <Modal th={th} onClose={onNo}>
      <div style={{padding:"18px 20px 36px"}}>
        <div style={{width:52,height:52,borderRadius:16,background:th.acl,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:14}}>
          <I n="key" s={24} c={th.acc} w={1.8}/>
        </div>
        <h3 style={{margin:"0 0 6px",fontSize:19,fontWeight:800,color:th.t1}}>{t.otpEnter}</h3>
        <p style={{margin:"0 0 18px",fontSize:13,color:th.tm}}>{job.title} · {job.location}</p>
        <input value={val} onChange={e=>setVal(e.target.value.replace(/\D/g,"").slice(0,6))} placeholder="000000" type="tel" maxLength={6}
          style={{...css.inp,textAlign:"center",fontSize:28,fontWeight:900,letterSpacing:10,marginBottom:16}}/>
        <button onClick={()=>onVerify(job,val)} style={css.btn}>{t.otpVerify}</button>
      </div>
    </Modal>
  );
}

function ResultModal({th,css,t,ok,onNo,onRate}){
  return(
    <Modal th={th} onClose={onNo}>
      <div style={{padding:"20px 20px 36px",textAlign:"center"}}>
        <div style={{width:64,height:64,borderRadius:"50%",background:ok?th.okBg:th.errBg,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"}}>
          <I n={ok?"check":"close"} s={28} c={ok?th.ok:th.err} w={2.2}/>
        </div>
        <h3 style={{margin:"0 0 8px",fontSize:18,fontWeight:800,color:th.t1}}>{ok?t.otpOk:t.otpFail}</h3>
        {ok&&onRate&&<button onClick={onRate} style={{...css.btn,marginBottom:10,background:`linear-gradient(135deg,${ORG},#F97316)`}}>{t.rate}</button>}
        <button onClick={onNo} style={{width:"100%",padding:"12px",background:"transparent",border:`1.5px solid ${th.bdr}`,color:th.t2,borderRadius:16,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>Close</button>
      </div>
    </Modal>
  );
}

function RateModal({th,css,t,app,job,onSubmit,onNo}){
  const [stars,setStars]=useState(0);
  return(
    <Modal th={th} onClose={onNo}>
      <div style={{padding:"18px 20px 36px",textAlign:"center"}}>
        <h3 style={{margin:"0 0 6px",fontSize:19,fontWeight:800,color:th.t1}}>{t.rateTitle}</h3>
        <p style={{margin:"0 0 20px",fontSize:13,color:th.tm}}>{app?.userName}</p>
        <div style={{display:"flex",justifyContent:"center",gap:10,marginBottom:22}}>
          {[1,2,3,4,5].map(s=>(
            <button key={s} onClick={()=>setStars(s)} style={{background:"none",border:"none",cursor:"pointer",padding:4}}>
              <svg width={34} height={34} viewBox="0 0 24 24" fill={s<=stars?ORG:"none"} stroke={ORG} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d={P.star}/></svg>
            </button>
          ))}
        </div>
        <button onClick={()=>stars>0&&onSubmit(job,app,stars)} style={{...css.btn,opacity:stars>0?1:0.5}}>{t.rateSubmit}</button>
      </div>
    </Modal>
  );
}

function NotifModal({th,css,t,lang,onNo}){
  return(
    <Modal th={th} onClose={onNo}>
      <div style={{padding:"18px 20px 36px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
          <h3 style={{margin:0,fontSize:18,fontWeight:800,color:th.t1}}>{t.notif}</h3>
          <button onClick={onNo} style={{background:"none",border:"none",cursor:"pointer",color:th.tm,fontSize:13,fontWeight:600,fontFamily:"inherit"}}>Done</button>
        </div>
        {NOTIFS.map((n,i)=>(
          <div key={i} style={{display:"flex",gap:12,padding:"12px 0",borderBottom:i<NOTIFS.length-1?`1px solid ${th.bdrl}`:"none"}}>
            <div style={{width:10,height:10,borderRadius:"50%",background:n.unread?ACC:"transparent",border:`2px solid ${n.unread?ACC:th.bdr}`,marginTop:5,flexShrink:0}}/>
            <div style={{flex:1}}>
              <p style={{margin:"0 0 3px",fontSize:13,fontWeight:n.unread?700:400,color:th.t1}}>{lang==="hi"?n.hi:n.en}</p>
              <p style={{margin:0,fontSize:11,color:th.tm}}>{n.time}</p>
            </div>
          </div>
        ))}
      </div>
    </Modal>
  );
}


/* ── Mount ── */
const _root = ReactDOM.createRoot(document.getElementById('root'));
_root.render(React.createElement(App));
if(window.__hideSplash) setTimeout(window.__hideSplash, 120);
