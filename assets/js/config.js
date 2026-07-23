/* Tandis site config — the ONE place integrations change.
   If the practice ever leaves Doctena: update BOOKING_URL here AND in partials/build.sh, rebuild. */
window.TANDIS = {
  BOOKING_URL: "https://www.doctena.be/nl/specialiteit/tandarts/praktijk-tandis-2031798#25279",
  TEL_HREF: "tel:+3238886888",
  // Analytics endpoint (EU-hosted, cookieless — e.g. Plausible/Umami). Empty = events buffered to console in dev, dropped in prod.
  ANALYTICS_DOMAIN: "",
  // Opening hours per weekday (0=Sunday … 6=Saturday), 24h clock. null = closed. Used by the honest "nu open" indicator.
  HOURS: { 1: [9, 17], 2: [9, 17], 3: [9, 17], 4: [9, 17], 5: [9, 17], 0: null, 6: null },
  PHONE_HOURS: { 1: [9, 16], 2: [9, 16], 3: [9, 16], 4: [9, 16], 5: [9, 16], 0: null, 6: null }
};
window.TANDIS.track = function (event, props) {
  if (window.plausible) { window.plausible(event, { props: props }); return; }
  if (!window.TANDIS.ANALYTICS_DOMAIN && location.hostname === "localhost") {
    console.info("[analytics stub]", event, props || {});
  }
};
