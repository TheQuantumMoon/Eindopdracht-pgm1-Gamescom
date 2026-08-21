(function () {
  console.log("Veel plezier met verbeteren!");

  // main navigation ------------------------------------------------------------------
  const $header_nav = document.getElementById("js-header_nav");
  let html = "";

  for (const nav of headerNav) {
    html += `<a href="${nav.link}" target=${
      nav.type === "external" ? "_blank" : "_self"
    }>${nav.name}</a>
    `;
  }
  $header_nav.innerHTML = html;

  // countdown ------------------------------------------------------------------
  const $countdown = document.getElementById("js-countdown");
  const countDownMilliseconds = 1797731200000;

  function countdown() {
    const currentDate = new Date();
    const timeLeftMilliseconds = countDownMilliseconds - currentDate.getTime();
    const countDownDays = Math.floor(timeLeftMilliseconds / 86400000);
    const countDownHours = Math.floor(
      (timeLeftMilliseconds % 86400000) / 3600000,
    );
    const countDownMinutes = Math.floor(
      ((timeLeftMilliseconds % 86400000) % 3600000) / 60000,
    );
    const countDownSeconds = Math.floor(
      (((timeLeftMilliseconds % 86400000) % 3600000) % 60000) / 1000,
    );

    $countdown.innerHTML = `${countDownDays}days ${String(
      countDownHours,
    ).padStart(2, "0")}h ${String(countDownMinutes).padStart(2, 0)}m ${String(
      countDownSeconds,
    ).padStart(2, "0")}s`;
  }

  countdown();
  setInterval(countdown, 1000);

  // generate events ------------------------------------------------------------------
  const $eventsContainer = document.getElementById("js-events-container");
  const $stageFilter = document.getElementById("stage-filter");

  function generateEvents() {
    html = "";
    for (const event of events) {
      const dateFrom = new Date(event.from);
      const dateFromDate = String(dateFrom.getDate()).padStart(2, "0");
      const dateFromMonth = String(dateFrom.getMonth() + 1).padStart(2, "0");
      const dateFromHours = String(dateFrom.getHours()).padStart(2, "0");
      const dateFromMinutes = String(dateFrom.getMinutes()).padStart(2, "0");

      const dateTo = new Date(event.to);
      const dateToHours = String(dateTo.getHours()).padStart(2, "0");
      const dateToMinutes = String(dateTo.getMinutes()).padStart(2, "0");

      const selectedStage =
        $stageFilter.options[$stageFilter.selectedIndex].value;

      if (selectedStage === "all-stages" || selectedStage === event.stage) {
        html += `
    <div class="events" id="${event.id}">
        <img src="${event.event.image}">
      <div class="text">
        <h2>${event.event.name}</h2>
        <p>${event.stage} | ${dateFromDate}/${dateFromMonth} ${dateFromHours}.${dateFromMinutes}-${dateToHours}.${dateToMinutes}</p>
      </div>
    </div>`;
      }
    }
    $eventsContainer.innerHTML = html;
  }

  generateEvents();

  $stageFilter.addEventListener("click", function (e) {
    generateEvents();
    placeClickListenerEvents();
  });

  // side menu events ------------------------------------------------------------------
  const $events = document.getElementsByClassName("events");
  const $sideNav = document.getElementById("js-side-nav");
  const $sideNavClose = document.getElementById("js-side-nav-close");
  const $sideNavImage = document.getElementById("js-side-nav-image");
  const $sideNavText = document.getElementById("js-side-nav-text");
  const $body = document.getElementById("js-body");

  function openSideNav() {
    $sideNav.classList.add("active");
    $body.classList.add("inactive");
  }
  function closeSideNav() {
    $sideNav.classList.remove("active");
    $body.classList.remove("inactive");
  }

  function putSideNavContent(e) {
    const id = e.currentTarget.id;
    for (const event of events) {
      if (event.id === id) {
        const dateFrom = new Date(event.from);
        const dateFromDate = String(dateFrom.getDate()).padStart(2, "0");
        const dateFromMonth = String(dateFrom.getMonth() + 1).padStart(2, "0");
        const dateFromHours = String(dateFrom.getHours()).padStart(2, "0");
        const dateFromMinutes = String(dateFrom.getMinutes()).padStart(2, "0");

        const dateTo = new Date(event.to);
        const dateToHours = String(dateTo.getHours()).padStart(2, "0");
        const dateToMinutes = String(dateTo.getMinutes()).padStart(2, "0");

        $sideNavImage.innerHTML = `
        <img src="${event.event.image}" alt="">
        `;

        $sideNavText.innerHTML = `
        <p>${
          event.stage
        } | ${dateFromDate}/${dateFromMonth} ${dateFromHours}.${dateFromMinutes}-${dateToHours}.${dateToMinutes}</p>
        <h2>${event.event.name}</h2>
        <nav>
        ${
          event.event.socials.instagram !== ""
            ? `<a href="${event.event.socials.instagram}"><img src="images/instagram.svg" alt="instagram logo" width="50px"></a>`
            : ""
        }
        ${
          event.event.socials.twitter !== ""
            ? `<a href="${event.event.socials.twitter}"><img src="images/twitter.svg" alt="twitter logo" width="50px"></a>`
            : ""
        }
        ${
          event.event.socials.website !== ""
            ? `<a href="${event.event.socials.website}"><img src="images/link.svg" alt="chain logo" width="50px"></a>`
            : ""
        }
        ${
          event.event.socials.youtube !== ""
            ? `<a href="${event.event.socials.youtube}"><img src="images/youtube.svg" alt="youtube logo" width="50px"></a>`
            : ""
        }
        </nav>
        <p class="description">${event.event.description}</p>
        `;
      }
    }
  }

  function placeClickListenerEvents() {
    for (const event of $events) {
      event.addEventListener("click", function (e) {
        openSideNav();
        putSideNavContent(e);
      });
    }
  }
  placeClickListenerEvents();

  $sideNavClose.addEventListener("click", function (e) {
    closeSideNav();
  });
})();
