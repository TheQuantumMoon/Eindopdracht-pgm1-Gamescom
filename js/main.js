(function () {
  console.log("I am alive");

  // main navigation
  const $header_nav = document.getElementById("js-header_nav");
  let html = "";

  for (const nav of headerNav) {
    html += `<a href="${nav.link}" target=${
      nav.type === "external" ? "_blank" : "_self"
    }>${nav.name}</a>
    `;
  }
  $header_nav.innerHTML = html;

  // countdown
  const $countdown = document.getElementById("js-countdown");
  html = "";

  var countDownDate = new Date(1787731200000);

  $countdown.innerHTML = html;
})();
