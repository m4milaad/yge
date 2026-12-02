# YGE design system

White frames floating on a deep forest backdrop, lit by a soft lime glow. The reference was a Pinterest hero (pixel-one.com, "Augment"). Tokens live in `app/tokens.css`, base rules in `app/base.css` and components in `app/globals.css`.

## Colour
Every colour is a token.
- `paper`: mint white, the page. `paper-2`/`paper-3`: hover and track fills.
- `cotton`: white, frames, cards and fields.
- `ink`: forest green, text and the primary button.
- `muted`: grey green, secondary text.
- `rule`/`rule-2`: hairlines.
- `board`: deep forest backdrop (hero band, about, closing band, footer), with a teal bloom.
- `accent` and `glow`: lime. Used for the glow, the dot on the primary button, focus rings on fields and the service icon tiles. Never as text on white.

## Type
Geist only. Headings at weight 500 with tight tracking (-0.035em); body at 400. Labels are sentence case and untracked. Figures use `.num`.

## Surfaces
- `.sheet`: the white frame, 32px radius, deep soft shadow. Hero, closing band, form panels, dropdowns. Inside a `.board` it resets to ink on white.
- `.stock`: a white card with a hairline border and 22px radius. `a.stock` lifts on hover.
- `.grid-hair`: one rounded panel split by 1px rules. Used for credentials, services, steps, stats and offices.
- `.glow`: the lime light inside a frame. It drifts slowly (16s) and stops under reduced motion.
- `.board`: the forest band. `.desk`: a pale mint band.
- `.groove`: a pill track for tabs.

## Controls
- `.btn` is a 48px pill. `.btn-primary`: forest with a lime dot, one per screen. `.btn-quiet`: white with a hairline. `.btn-on-dark`: lime, only on the forest.
- `.field`: 48px, hairline border, lime focus ring.
- `.tab[aria-current=page]`: a forest pill inside the track.
- The nav is a floating white pill, sticky, 12px from the top. On the home page the hero band runs up behind it.

## Logo
Use the brand-kit files in `public/brand/`, never recoloured: the horizontal lockup in the nav, the primary seal at 120px or more in the hero, and the reversed seal on the forest.

## Rules
No photographs except product shots, no illustrations, no invented figures, logos or testimonials. Motion follows the reference video:
- On load, the hero headline arrives word by word (fade, un-blur, rise), and the rest of the hero follows.
- The lime glow drifts slowly inside frames.
- On the home page the statement frame pins under the nav on large screens. As you scroll, the lime spreads through it and its words light up in order (`components/Statement.tsx`).
- Past the first screen, the nav swaps the phone number for the quote button.
- On hover, the primary button's lime dot swells.
All of it is off under reduced motion, and all content is visible with scripting off.
