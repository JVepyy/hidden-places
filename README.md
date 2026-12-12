# Hidden Places Bratislava (website)

A small English website about three alternative culture places in Bratislava: Kácečko, A4 and Nová Cvernovka. It is made for students aged 18 to 25 who want to go out but worry about the price, finding the door and getting home at night.

1st semester exam project, Multimedia Design, Business Academy Aarhus. Not the official site of any of the places.

## Files

```
site/
  index.html             front page: the three places, On this week, map
  kacecko.html           place 01
  a4.html                place 02
  nova-cvernovka.html    place 03, with a building guide
  about.html             about the project, photo credits and sources
  css/style.css          all the styles, mobile first
  js/main.js             menu, Share, Plan my way home, Today tag
  img/                   photos, map and favicon
```

Plain HTML, CSS and JavaScript. No frameworks, no build step, nothing to install.

## How to open it

Double click `index.html`, or drag it into a browser. Everything works from the folder, except the links to Google Maps, Instagram and the places' own websites, which need internet.

## How the buttons work

**Route** is a normal link to Google Maps:
`https://www.google.com/maps/dir/?api=1&destination=LAT,LNG&travelmode=transit`.
There is no starting point, so Google Maps uses where you are now and shows the way by bus and tram to the entrance.

**Share** uses `navigator.share`, which opens the phone's own share menu. On a computer without that menu the script copies the link with `navigator.clipboard` and writes "Link copied" in a box with `aria-live`, so screen readers read it out. If copying is not possible, it shows the link instead.

**Plan my way home** is a normal form that sends a GET request to `https://www.google.com/maps/dir/`. Hidden fields send `api=1`, the place as `origin` and `travelmode=transit`. What you type is sent as `destination`. The script only adds ", Bratislava" to what you type, so Google Maps does not pick a street with the same name in another town. Without JavaScript the form still works.

**Today tag**: each event has a `<time datetime="2026-12-14T18:00">`. The script compares the date with today's date and adds a green "Today" tag.

## Facts

Prices, opening hours, events and night buses were last checked on 11 and 12 Dec 2026. Sources are listed on `about.html`.
