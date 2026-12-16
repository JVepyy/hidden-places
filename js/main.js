// Hidden Places Bratislava: menu, share, way home and today tag

// Without JS the menu stays open, so it still works
document.documentElement.classList.add("js");

const menuButton = document.querySelector(".menu-button");
const siteNav = document.querySelector(".site-nav");

function setMenu(isOpen) {
  siteNav.classList.toggle("is-open", isOpen);
  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.textContent = isOpen ? "Close" : "Menu";
}

if (menuButton && siteNav) {
  menuButton.addEventListener("click", function () {
    setMenu(!siteNav.classList.contains("is-open"));
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
      setMenu(false);
      menuButton.focus();
    }
  });
}

// Phone share menu if there is one, otherwise copy the link
function shareSomething(title, text, url, statusBox) {
  statusBox.textContent = "";

  if (navigator.share) {
    navigator.share({ title: title, text: text, url: url }).catch(function () {
      // closing the share menu is not an error
    });
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(text + "\n" + url).then(function () {
      statusBox.textContent = "Link copied. Paste it in your group chat.";
    }).catch(function () {
      statusBox.textContent = "Copy this link: " + url;
    });
  } else {
    statusBox.textContent = "Copy this link: " + url;
  }
}

const shareButton = document.querySelector(".share-button");
const shareStatus = document.querySelector(".before-you-go .share-status");

if (shareButton) {
  shareButton.addEventListener("click", function () {
    shareSomething(document.title, "Look at this place in Bratislava", window.location.href, shareStatus);
  });
}

const eventShareButtons = document.querySelectorAll(".event-share");

eventShareButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const eventRow = button.closest(".event");

    // the facts are only written once, in the HTML
    const title = eventRow.querySelector(".event-title").textContent.trim();
    const place = eventRow.querySelector(".event-place").textContent.trim();
    const day = eventRow.querySelector(".event-day").textContent.trim();
    const time = eventRow.querySelector(".event-date").textContent.trim();
    const price = eventRow.querySelector(".event-price").textContent.trim();

    // remove an old #anchor, then jump to this event
    const url = window.location.href.split("#")[0] + "#" + eventRow.id;
    const text = title + "\n" + place + "\n" + day + " " + time + "\n" + price;

    shareSomething(title, text, url, eventRow.querySelector(".share-status"));
  });
});

const homeForm = document.querySelector(".home-form");

if (homeForm) {
  homeForm.addEventListener("submit", function () {
    const homeInput = homeForm.querySelector("input[name='destination']");
    const home = homeInput.value.trim();

    // so Google Maps does not pick a street in another town
    if (home !== "" && !home.toLowerCase().includes("bratislava")) {
      homeInput.value = home + ", Bratislava";
    }
  });
}

function addTodayTags() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const date = String(now.getDate()).padStart(2, "0");
  const today = now.getFullYear() + "-" + month + "-" + date;

  document.querySelectorAll(".event time").forEach(function (timeTag) {
    // datetime is "2026-12-14T18:00", the first 10 letters are the date
    if (timeTag.getAttribute("datetime").slice(0, 10) === today) {
      const tag = document.createElement("span");
      tag.className = "tag-today";
      tag.textContent = "Today";
      timeTag.after(tag);
    }
  });
}

addTodayTags();
