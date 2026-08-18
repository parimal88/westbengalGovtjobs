/* ============================================================
   EDIT THIS FILE ONLY.
   ============================================================
   This is the entire content of the site. To add, remove, or
   change a link, edit the LINKS array below — nothing else.

   Each category looks like this:

   {
     code: "01",                 // register number, keep 2 digits
     title: "UPSC",               // category name shown as a heading
     note: "Civil services & central exams",   // short description
     entries: [
       { name: "Official website", url: "https://example.gov.in" },
       { name: "Another link",     url: "https://example.gov.in/page" },
     ]
   }

   - To add a link: copy a line inside "entries" and change name + url.
   - To add a whole new category: copy a whole { ... } block below
     and change code/title/note/entries.
   - To remove something, delete its line (or block).
   - Keep the commas between items.
   ============================================================ */

const LINKS = [
  {
    code: "01",
    title: "UPSC",
    note: "Civil services, engineering & central exams",
    entries: [
      { name: "UPSC — Official Website", url: "https://upsc.gov.in" },
      { name: "UPSC — Current Notifications", url: "https://upsc.gov.in/whats-new" },
      { name: "UPSC — Online Application", url: "https://upsconline.nic.in" },
    ],
  },
  {
    code: "02",
    title: "SSC",
    note: "Staff Selection Commission — CGL, CHSL, MTS & more",
    entries: [
      { name: "SSC — Official Website", url: "https://ssc.nic.in" },
      { name: "SSC — Notice Board", url: "https://ssc.nic.in/Portal/LatestNews" },
    ],
  },
  {
    code: "03",
    title: "Railways",
    note: "Railway Recruitment Boards (RRB / RRC)",
    entries: [
      { name: "Indian Railways — RRB Portal", url: "https://indianrailways.gov.in" },
      { name: "RRB — Recruitment Notices", url: "https://rrbcdg.gov.in" },
    ],
  },
  {
    code: "04",
    title: "Banking",
    note: "IBPS, SBI, RBI & public sector banks",
    entries: [
      { name: "IBPS — Official Website", url: "https://ibps.in" },
      { name: "SBI — Careers", url: "https://sbi.co.in/careers" },
      { name: "RBI — Recruitment", url: "https://rbi.org.in" },
    ],
  },
  {
    code: "05",
    title: "Defence",
    note: "Army, Navy, Air Force & paramilitary forces",
    entries: [
      { name: "Join Indian Army", url: "https://joinindianarmy.nic.in" },
      { name: "Join Indian Navy", url: "https://joinindiannavy.gov.in" },
      { name: "Join Indian Air Force", url: "https://careerindianairforce.cdac.in" },
    ],
  },
  {
    code: "06",
    title: "West Bengal PSC",
    note: "State-level recruitment — West Bengal",
    entries: [
      { name: "WBPSC — Official Website", url: "https://wbpsc.gov.in" },
      { name: "WBSSC — School Service Commission", url: "https://wbssc.gov.in" },
      { name: "PSC West Bengal — Advertisements", url: "https://pscwbapplication.in" },
    ],
  },
  {
    code: "07",
    title: "Teaching",
    note: "CTET, TET & teaching eligibility exams",
    entries: [
      { name: "CTET — Official Website", url: "https://ctet.nic.in" },
    ],
  },
  {
    code: "08",
    title: "General",
    note: "Aggregated & other official notifications",
    entries: [
      { name: "National Career Service", url: "https://ncs.gov.in" },
      { name: "Employment News", url: "https://employmentnews.gov.in" },
    ],
  },
  {
    code: "09",
    title: "West Bengal Jobs",
    note: "Health related recruitment",
    entries: [
      { name: "West Bengal Health Recruitment Board ", url: "https://www.hrb.wb.gov.in/notice" },
      { name: "Employment News", url: "https://employmentnews.gov.in" },
    ],
  },
];
