// Hidden Places Bratislava: small JavaScript for the whole site.
// Four features:
// 1. Menu button on the phone
// 2. Share buttons for a place and for one event (phone share menu, or copy the link)
// 3. "Plan my way home" form (adds "Bratislava" to what you type)
// 4. Green "Today" tag on events that happen today

// Tell the CSS that JavaScript is running.
// Without JavaScript the menu simply stays open, so it still works.
document.documentElement.classList.add("js");


// ---------- 1. Menu button ----------

const menuButton = document.querySelector(".menu-button");
const siteNav = document.querySelector(".site-nav");

if (menuButton && siteNav) {
  menuButton.addEventListener("click", function () {
    // toggle() adds the class if it is missing, removes it if it is there,
    // and returns true when the menu is now open
    const isOpen = siteNav.classList.toggle("is-open");

    // Tell screen readers if the menu is open or closed
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.textContent = isOpen ? "Close" : "Menu";
  });
}


// ---------- 2. Share buttons ----------

// One function does the sharing for every Share button on the site.
// title:     short title for the share menu
// text:      the message friends get
// url:       the link friends get
// statusBox: the <p aria-live="polite"> where we write "Copied"
function shareSomething(title, text, url, statusBox) {
  if (navigator.share) {
    // Phones: open the phone's own share menu (Messenger, WhatsApp ...)
    navigator.share({ title: title, text: text, url: url }).catch(function () {
      // The person closed the share menu: nothing to do
    });
  } else if (navigator.clipboard) {
    // Computers without a share menu: copy the text and the link instead
    navigator.clipboard.writeText(text + "\n" + url).then(function () {
      statusBox.textContent = "Link copied. Paste it in your group chat.";
    }).catch(function () {
      // Copying was blocked: show the link so it can be copied by hand
      statusBox.textContent = "Copy this link: " + url;
    });
  } else {
    // Very old browsers: show the link so it can be copied by hand
    statusBox.textContent = "Copy this link: " + url;
  }
}

// 2a. Share the whole place (the button in "Before you go")
const shareButton = document.querySelector(".share-button");
const shareStatus = document.querySelector(".before-you-go .share-status");

if (shareButton) {
  shareButton.addEventListener("click", function () {
    shareSomething(document.title, "Look at this place in Bratislava", window.location.href, shareStatus);
  });
}

// 2b. Share one event (the small Share button in each event row)
const eventShareButtons = document.querySelectorAll(".event-share");

eventShareButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    // The <li class="event"> around the button that was pressed
    const eventRow = button.closest(".event");

    // Read the facts from the row itself, so the HTML is the only place they are written
    const title = eventRow.querySelector(".event-title").textContent.trim();
    const place = eventRow.querySelector(".event-place").textContent.trim();
    const day = eventRow.querySelector(".event-day").textContent.trim();
    const time = eventRow.querySelector(".event-date").textContent.trim();
    const price = eventRow.querySelector(".event-price").textContent.trim();

    // Link to this page, jumping straight to the event: page.html#event-id
    // split("#")[0] removes an old #anchor if the address already has one
    const url = window.location.href.split("#")[0] + "#" + eventRow.id;

    const text = title + "\n" + place + "\n" + day + " " + time + "\n" + price;

    shareSomething(title, text, url, eventRow.querySelector(".share-status"));
  });
});


// ---------- 3. Plan my way home ----------

// The form itself opens Google Maps (see the form in the HTML).
// Here we only add ", Bratislava" to the address, so Google Maps
// does not look for a street with the same name in another town.
const homeForm = document.querySelector(".home-form");

if (homeForm) {
  homeForm.addEventListener("submit", function () {
    const homeInput = homeForm.querySelector("input[name='destination']");
    const home = homeInput.value.trim();

    if (home !== "" && !home.includes("Bratislava")) {
      homeInput.value = home + ", Bratislava";
    }
  });
}


// ---------- 4. "Today" tag on events ----------

// Today's date in the same format as the HTML: "2026-12-14"
const now = new Date();
const month = String(now.getMonth() + 1).padStart(2, "0");
const day = String(now.getDate()).padStart(2, "0");
const today = now.getFullYear() + "-" + month + "-" + day;

const eventDates = document.querySelectorAll(".event time");

eventDates.forEach(function (time) {
  // datetime looks like "2026-12-14T18:00", so the first 10 letters are the date
  const eventDay = time.getAttribute("datetime").slice(0, 10);

  if (eventDay === today) {
    const tag = document.createElement("span");
    tag.className = "tag-today";
    tag.textContent = "Today";
    time.after(tag);
  }
});
