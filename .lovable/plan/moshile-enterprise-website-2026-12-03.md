# Moshile Enterprise website

## Pages and content

Create five linked pages: Home, Services, Projects, Materials & Supply, and Contact. Use one shared header and footer with the supplied Moshile logo, clear navigation, direct phone/email actions, and the Pretoria service areas.

Use the apartment-renovation video as the home-page background, with readable copy over it. Use the garage-upgrade video later on the site, also with copy over it. Both videos will autoplay muted, loop continuously, and have no controls or click interaction. Show the worker and safety-gear photos elsewhere. Extract the services, target areas, contact information, and listed prices from the flyer without displaying the flyer image.

## Visual direction

Build a construction-and-supply identity around the logo's black, white, gold, and orange. Use a considered mix of display and body fonts, a mobile-friendly navigation, and consistent page-specific titles and descriptions.

## Technical details

- Enable the requested public Lovable Cloud storage bucket, allow public reads only, and use it to host the supplied logo, photos, and videos.
- Keep the five pages as individual TanStack Start routes with a shared site-shell component.
- Update the design tokens and route metadata, and ensure `vite.config.ts` explicitly initializes its `plugins` array while preserving the existing Vite preset behavior.
- Add a focused test for the three flyer-listed supply prices.
- Verify all five pages, video playback settings, mobile layout, and test/build signals before committing.