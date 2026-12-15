# Beeldatelier website

Statische versie van de Beeldatelier-website (oorspronkelijk gebouwd in Webflow), gehost via GitHub Pages.

## Structuur
- `index.html`, `about.html`, `portfolio.html`, `services.html`, `contact.html`, `offerte.html`: de pagina's (bereikbaar als `/about`, `/portfolio`, ...).
- `404.html`: foutpagina.
- `assets/css`: Webflow-stylesheet.
- `assets/js`: Webflow-interacties (`webflow*.js`), jQuery, cookiebanner (`fs-cc.js`, Finsweet Cookie Consent) en `forms.js`.
- `assets/images`, `assets/fonts`: alle afbeeldingen en lettertypes.
- `CNAME`: het domein voor GitHub Pages (beeldatelier.be).

## Cookiebanner
Finsweet Cookie Consent (opt-in). Google Analytics (G-HJSDCNCBNH) start pas na toestemming voor "analytics".
Google Tag Manager (GTM-W7NQQK4) laadt zoals voorheen; tags in GTM moeten zelf op de toestemming wachten (Finsweet-events).

## Formulieren
Contact- en offerteformulier versturen via FormSubmit naar info@beeldatelier.com (zie `assets/js/forms.js`).
De eerste inzending stuurt een activatiemail naar dat adres: één keer bevestigen.

## Lokaal bekijken
`npx serve .` en open http://localhost:3000
