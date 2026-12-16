# Hidden Places Bratislava (website)

A small English website about three alternative culture places in Bratislava: Kácečko, A4 and Nová Cvernovka. It is made for students aged 18 to 25 who want to go out but worry about the price, finding the door and getting home at night.

1st semester exam project, Multimedia Design, Business Academy Aarhus. Not the official site of any of the places.

Live site: https://jvepyy.github.io/hidden-places/
Repository: https://github.com/JVepyy/hidden-places
Photo credits and sources: see `about.html`.

## Files

```
site/
  index.html             front page: the three places, On this week, map
  kacecko.html           place 01
  a4.html                place 02
  nova-cvernovka.html    place 03, with a building guide
  about.html             about the project, photo credits and sources
  css/style.css          all the styles, mobile first
  js/main.js             menu, Share (place and event), Plan my way home, Today tag
  img/                   photos, map and favicon
```

Plain HTML, CSS and JavaScript. No frameworks, no build step, nothing to install.

## How to open it

Double click `index.html`, or drag it into a browser. Everything works from the folder, except the links to Google Maps, Instagram and the places' own websites, which need internet.

## How the buttons work

**Route** is a normal link to Google Maps:
`https://www.google.com/maps/dir/?api=1&destination=LAT,LNG&travelmode=transit`.
There is no starting point, so Google Maps uses where you are now and shows the way by bus and tram to the entrance.

**Share** uses `navigator.share`, which opens the phone's own share menu. On a computer without that menu the script copies the text and the link with `navigator.clipboard` and writes "Link copied" in a box with `aria-live`, so screen readers read it out. If copying is not possible, it shows the link instead. All of this is in one function, `shareSomething()`, which every Share button uses.

**Share one event**: every event row has a small Share button. Each event `<li>` has an `id`, for example `id="fjord"`. When you press Share, the script reads the title, place, day, time and price from that row and shares them with a link to the same page plus `#` and the id, for example `a4.html#fjord`. The link opens the page at that event, and CSS (`.event:target`) gives the row a grey background so your friend sees which one you meant. Each row has its own `aria-live` box for "Link copied".

**Event details**: the event title and the "Details on ..." link under it go to the event's own page on the official site (a4.sk, novacvernovka.eu, or Facebook for the Freedom 90s Party). Most Kácečko events have no page of their own, so they link to the programme on kacecko.sk. The arrow icon shows that the link leaves this site.

**Night lines to student areas**: under Getting home on each place page there is a list of seven or eight areas where students live (Mlynská dolina dorms, Karlova Ves, Petržalka, Ružinov, Trnávka, Dúbravka, Rača and Račianska). For each one it says which night line to take from the place's own stop, or where to change at Hlavná stanica. Routes come from the line pages on imhd.sk, checked on 12 Dec 2026, and they are the same in the timetables that start on 13 Dec 2026. The dorm stops (Botanická záhrada for Družba, Cintorín Slávičie for Mlyny) come from the ESN Comenius University guide. It is plain HTML, so to change it you edit the list in each page.

**Plan my way home** is a normal form that sends a GET request to `https://www.google.com/maps/dir/`. Hidden fields send `api=1`, the place as `origin` and `travelmode=transit`. What you type is sent as `destination`. The script only adds ", Bratislava" to what you type, so Google Maps does not pick a street with the same name in another town. Without JavaScript the form still works.

**Today tag**: each event has a `<time datetime="2026-12-14T18:00">`. The script compares the date with today's date and adds a green "Today" tag.

## Facts

Prices, opening hours, events and night buses were last checked on 11 and 12 Dec 2026. Sources are listed on `about.html`.

The front page "On this week" shows every event from the three place pages, sorted by day and time. If you add or change an event, change it on the place page and on the front page.

All photos are shown in colour. The first version showed building photos in black and white, but in the hi-fi test the pages looked too grey.
