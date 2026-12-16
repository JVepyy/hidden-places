// Hidden Places Bratislava: menu, share, way home and event date tags

// Backup for the same line in each page head. Without JS the menu stays open
document.documentElement.classList.add("js");

const menuButton = document.querySelector(".menu-button");
const siteNav = document.querySelector(".site-nav");
// Opens or closes the phone menu and changes the button text to match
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
function shareSomething(title, text, url, statusBox, copyOnly) {
  statusBox.textContent = "";
  if (navigator.share && !copyOnly) {
    navigator.share({ title: title, text: text, url: url }).catch(function (error) {
      // closing the share menu is not an error, anything else copies the link instead
      if (error.name !== "AbortError") shareSomething(title, text, url, statusBox, true);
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
// Share button on a place page: shares the page with the place name
const shareButton = document.querySelector(".share-button");
const shareStatus = document.querySelector(".before-you-go .share-status");

if (shareButton) {
  shareButton.addEventListener("click", function () {
    shareSomething(document.title, "Look at " + document.querySelector("h1").textContent.trim() + ", a hidden place in Bratislava", window.location.href, shareStatus);
  });
}
// Share button on each event: shares that one event with a link to it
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

// "Where do you live?" form: checks the field, then Google Maps opens
const homeForm = document.querySelector(".home-form");

if (homeForm) {
  homeForm.addEventListener("submit", function (event) {
    const homeInput = homeForm.querySelector("input[name='destination']");
    const homeStatus = homeForm.querySelector(".home-status");
    const home = homeInput.value.trim();

    // "required" lets only spaces through, so stop that here
    if (home === "") {
      event.preventDefault();
      homeStatus.textContent = "Type your part of town or your street first.";
      homeInput.focus();
      return;
    }

    homeStatus.textContent = "";

    // so Google Maps does not pick a street in another town
    if (!home.toLowerCase().includes("bratislava")) {
      homeInput.value = home + ", Bratislava";
    }
  });
}

// Marks events as Today or Past, because the event list is written by hand
function addTodayTags() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const date = String(now.getDate()).padStart(2, "0");
  const today = now.getFullYear() + "-" + month + "-" + date;

  document.querySelectorAll(".event time").forEach(function (timeTag) {
    // datetime is "2026-12-14T18:00", the first 10 letters are the date
    const day = timeTag.getAttribute("datetime").slice(0, 10);
    const tag = document.createElement("span");

    if (day === today) {
      tag.className = "tag-today";
      tag.textContent = "Today";
      timeTag.after(tag);
    } else if (day < today) {
      // dates written as year-month-day can be compared like words
      tag.className = "tag-past";
      tag.textContent = "Past";
      timeTag.after(tag);
      timeTag.closest(".event").classList.add("is-past");
    }
  });

  // if a whole list is over, say so above it
  document.querySelectorAll(".event-list").forEach(function (list) {
    const events = list.querySelectorAll(".event");
    const pastEvents = list.querySelectorAll(".event.is-past");

    if (events.length > 0 && events.length === pastEvents.length) {
      const note = document.createElement("p");
      note.className = "past-note";
      note.textContent = "These events have passed. See each place's programme for what is on now.";
      list.before(note);
    }
  });
}

addTodayTags();
