// Google Analytics: paste your Measurement ID between the quotes, for example "G-ABC123DEF4".
// While it is empty, nothing is tracked. This one line covers every page.
const MEASUREMENT_ID = "";

if (MEASUREMENT_ID) {
  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtag/js?id=" + MEASUREMENT_ID;
  document.head.appendChild(tag);
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  gtag("js", new Date());
  gtag("config", MEASUREMENT_ID);
}
