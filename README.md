# TANDM Shaker Sizing Tool

Electrodynamic shaker sizing tool. Enter the test item (DUT) and its random, sine, shock and mixed-mode vibration tests, and it works out the ratings a shaker needs and shows which HBK LDS® shaker fits.

## Use

Open the live tool: **https://nosirum.github.io/ShakerSizer/**

To use it offline, download `index.html` and open it in a browser. There is nothing to install or build. Your inputs are saved in that browser only.

## Profile library

**Add from profile library** loads ready-made tests, with the source table shown on each:

- MIL-STD-810H road, rail, cargo aircraft, helicopter, shipboard, minimum integrity and shock tests
- NASA GEVS (GSFC-STD-7000A) component qualification, acceptance and minimum workmanship, set from the test item's mass
- SpaceX rideshare and Cake Topper random and sine tests
- Common commercial sine and shock levels, and NAVMAT P-9492 screening

These are default levels. Check them against the current issue of the standard and your own test specification. GEVS gives no general sine level, so none is included.

## Sign-in

`worker.js` and `wrangler.jsonc` serve the page from Cloudflare Workers behind Cloudflare Access. The Worker sends the page only to people Access has signed in, and shows their email address with a sign-out link. Without Access it answers "Sign-in required".

Who may sign in is set in Cloudflare Zero Trust, not in this repository. The GitHub Pages copy has no sign-in.

## Before relying on a result

- Shaker and head expander ratings come from HBK's LDS product data sheets, listed at the foot of the page. Check them against the current edition.
- Each shaker is listed with one or two amplifiers. Smaller amplifiers lower its ratings.
- Fixture, slip plate and driver bar masses are estimates until you enter real ones.
- Most sheets give no overturning moment or slip table moment limit, so the tool asks you to confirm these.
- Resonances, amplifier limits and thermal duty are not modelled. Confirm these with the shaker supplier.

The calculation method and assumptions are listed at the bottom of the page.

LDS is a trademark of Hottinger Brüel & Kjær. The digits use Raleway, under the SIL Open Font License 1.1.
