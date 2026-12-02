# YGE design system

The site is drawn from the business itself. YGE runs buildings, so the signature is a blueprint-style line drawing of an institutional site, with each service lighting up its own part of it in safety yellow. The references were Soltera (wind energy), Daylight (home solar) and a prop-trading site: each draws its visuals from its own trade. There are no photographs, by request. Tokens live in `app/tokens.css`, base rules in `app/base.css` and components in `app/globals.css`.

## Colour
- `paper`: warm stone white, the page. `paper-2`/`paper-3`: fills and the shaded faces of the drawing.
- `cotton`: near white, for cards, fields and the lit faces of the drawing.
- `ink`: graphite, for text, lines and the primary button.
- `muted`: secondary text and the soft half of opener paragraphs.
- `accent`/`accent-2`: safety yellow, the colour of hi-vis vests and hard hats. Used for the lit zone, the label squares, link underlines, field focus and the primary button on graphite. Never as text on white.
- `plan`: pale blueprint blue, the backdrop of the hero and drawing panels, with a faint 48px drafting grid (`.plan-panel`).
- `board`: graphite, for the closing band and the footer.

## Type
Archivo only, using its width axis. Display headings run at 112 to 125% width. The hero headline is uppercase at 125% width (`.hero-h1`). The giant "YUVA GLOBAL" wordmark (`.wordmark`) is decorative and hidden from screen readers. Body text is at normal width. Labels (`.tag`) are a yellow square plus sentence-case text, never tracked capitals.

## The site plan (`components/BuildingPlan.tsx`)
An isometric SVG built from boxes:
- a four-storey block (lobby and canteen on the ground floor, two office floors, an IT floor, rooftop plant)
- an event hall
- a gate booth with a boom barrier
- a delivery van
- the forecourt and the grounds

`zoneFor(slug)` maps each service to its zone, and `active` lights that zone. It appears in three places:
- **Home hero:** drawn line by line on load, standing in front of the wordmark.
- **Home services:** `ServicesPlan` shows the list beside the plan. Hover lights a zone, and it steps through the services on its own until someone interacts.
- **Service page heroes:** that service's zone is lit.

## Layout
- **Section openers** use the Soltera pattern: a `.tag` on the left, and on the right a large two-tone `.opener` paragraph whose second sentence is muted.
- **Hero and service heroes** are blueprint panels with rounded bottom corners, pulled up under the floating pill nav.
- **Steps** are a horizontal snap rail (`.rail`).

## Controls
- `.btn-primary`: a graphite pill with a round white arrow cap. The cap turns yellow on hover. On graphite the colours invert.
- `.btn-quiet`: a hairline pill.
- `.field`: hairline border, yellow focus ring.
- The nav swaps its phone number for the quote button after the first screen.

## Motion
- Wordmark letters rise in sequence on load.
- The plan draws its lines and then fills.
- Hero copy rises in.
- The service zone fills cross-fade.

All of it is off under reduced motion, and all content is visible with scripting off.

## Logo
Brand-kit files from `public/brand/`, never recoloured: the horizontal lockup in the nav and the reversed seal in the footer.
