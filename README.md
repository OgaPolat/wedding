# Wedding Invitation

A cinematic, mobile-first wedding invitation inspired by the supplied red-velvet, gold-foil and unfolding-phone invitation reference.

## Experience
- A gold-foil invitation cover with a tap-to-open reveal.
- A second scene featuring an animated illustrated first dance.
- A scrollable invitation with the couple's message, live calendar, countdown, schedule, venues and RSVP.
- Full-screen presentation on phones and a framed phone preview on larger screens.
- No build step, framework, or external image dependency.

## Personalize

Edit `config.js`:
- `names`: the couple's names.
- `date`: wedding date in `YYYY-MM-DD` format.
- `rsvpDeadline`: reply deadline.
- `ceremonyTime`, `ceremonyPlace`, `ceremonyMap`.
- `partyTime`, `partyPlace`, `partyMap`.
- `schedule`: four event times.
- `rsvpEmail`: the email address that should receive replies.

The current names, date and venue details are sample content. Replace them before sharing the invitation.

## RSVP

The form validates the required fields and opens the guest's email application with a prefilled reply. Set `rsvpEmail` in `config.js` to activate it. For stored RSVPs or guest management, connect a secure server-side endpoint; never place private credentials in browser code.

## Deploy

This is a static site. It can be hosted on GitHub Pages, Hostinger, Netlify or another static web host. GitHub Pages deploys automatically from `main`.

## Accessibility

The page includes semantic sections, keyboard-operable controls, responsive layouts and reduced-motion support. The first-dance scene is an original SVG illustration animated with CSS, so it stays lightweight on mobile.
