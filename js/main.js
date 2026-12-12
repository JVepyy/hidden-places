// Hidden Places Bratislava: small JavaScript for the whole site.
// Four features:
// 1. Menu button on the phone
// 2. Share button (phone share menu, or copy the link)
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


// ---------- 2. Share button ----------

const shareButton = document.querySelector(".share-button");
const shareStatus = document.querySelector(".share-status");

if (shareButton) {
  shareButton.addEventListener("click", function () {
    const shareData = {
      title: document.title,
      text: "Look at this place in Bratislava",
      url: window.location.href
    };

    if (navigator.share) {
      // Phones: open the phone's own share menu (Messenger, WhatsApp ...)
      navigator.share(shareData).catch(function () {
        // The person closed the share menu: nothing to do
      });
    } else if (navigator.clipboard) {
      // Computers without a share menu: copy the link instead
      navigator.clipboard.writeText(window.location.href).then(function () {
        shareStatus.textContent = "Link copied. Paste it in your group chat.";
      }).catch(function () {
        // Copying was blocked: show the link so it can be copied by hand
        shareStatus.textContent = "Copy this link: " + window.location.href;
      });
    } else {
      // Very old browsers: show the link so it can be copied by hand
      shareStatus.textContent = "Copy this link: " + window.location.href;
    }
  });
}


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
