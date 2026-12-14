# Wedding Invitation

A cinematic, mobile-first digital wedding invitation inspired by the supplied red-curtain / gold-particle reference video.

## Preview locally
Open `index.html` in a browser. No build step or package installation is required.

## Personalize
Edit `config.js`:
- Couple names
- Wedding date (`YYYY-MM-DD`)
- RSVP deadline
- Ceremony and reception details / map links
- Schedule
- RSVP email address

The sample names, venues and date are demonstration content. Replace them before sharing the invitation.

## RSVP behavior
The form validates the guest's response and opens their email application with a prefilled RSVP. Add the couple's email in `config.js` to activate this flow. For a production multi-couple invitation product, connect a server-side RSVP endpoint or database; do not put private credentials in browser code.

## Deploy
This is a static website and can be hosted on GitHub Pages, Hostinger, Netlify or any standard static web host. Enable GitHub Pages from **Settings → Pages** and select the `main` branch / root folder.

## Accessibility and performance
Includes responsive layouts, semantic sections, keyboard-operable controls, reduced-motion support, no JavaScript framework, and a lightweight canvas particle effect. Google Fonts and the sample hero photograph load from external services.
