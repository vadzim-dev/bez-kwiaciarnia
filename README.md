# Bez · flower studio

A website concept for a small flower shop in Warsaw, with a shop, a bouquet builder and delivery checkout in three languages.

**Live demo:** https://vadzim-dev.github.io/bez-kwiaciarnia/

Bez is a fictional brand. The address, phone number and prices are placeholders.

## Features

- Bouquet catalog with occasion filters, sorting and three sizes per bouquet
- Bouquet builder: pick flowers stem by stem and see a live top-down preview of the arrangement, drawn in SVG
- Flower subscription with a chosen delivery day
- Cart with quantities and a free delivery threshold
- Checkout with delivery or pick-up, real date and time window logic in Warsaw time (same-day cutoff at 14:00, no deliveries on Sundays), postcode zones and a handwritten card message
- Postcode checker for delivery zones and prices
- Live "order within X h Y min for same-day delivery" countdown
- Motion details: animated price changes, fly-to-cart, sliding size switch, falling petals in the hero
- Polish, English and Russian, with the choice remembered
- Cart and orders saved in `localStorage`
- Responsive layout, keyboard accessible drawer, respects `prefers-reduced-motion`

## Tech

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

No frameworks and no build step.

```
index.html        markup
css/style.css     layout, components, animations
js/i18n.js        translations (pl, en, ru)
js/main.js        catalog, builder, cart, checkout
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```
npx serve .
```

## Credits

Photos from [Unsplash](https://unsplash.com). Fonts: Gloock and Hanken Grotesk from Google Fonts.

## Author

Vadzim · [github.com/vadzim-dev](https://github.com/vadzim-dev)
