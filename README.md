# FREQUENCY / F01

An independent concept launch site for the fictional F01 wireless over-ear headphones. The product, specifications, prices, and checkout are fictional.

## Stack

Vite, React, TypeScript, Three.js, React Three Fiber, Drei, CSS, and browser local storage. The model is procedural: no external 3D asset or product photograph is used.

## Run

```sh
npm install
npm run dev
```

Production checks and build:

```sh
npm run typecheck
npm run build
```

Deploy the generated `dist/` directory to a static host. Vite's relative asset base supports hosting below a path prefix.

## Architecture

- `src/Headphones.tsx`: original 3D model, camera controls, and component selection.
- `src/product.ts`: five material colorways shared by the model and configurator.
- `src/main.tsx`: editorial site, configurator, visual Sound Lab, bag, and checkout prototype.
- `src/style.css`: visual system and responsive layouts.
- `public/assets/`: editable SVG identity assets.

Change product geometry and material properties in `Headphones.tsx`. Each variant in the exported `variants` array in `product.ts` supplies the shell and structural colors; add another entry to extend the configurator. Accessory names and prices are defined in `main.tsx`.

## Implemented

Responsive launch page, procedural draggable and zoomable 3D headphone, five material colorways, assembled/exploded view with selectable components, editorial product sections, visual equalizer presets and sliders, persistent configurator and shopping bag, and a local checkout demonstration.

## Concept boundaries

The exploded view illustrates design intent and is not a validated engineering schematic. The Sound Lab visualizer does not play or process audio. The checkout never collects payment details, submits an order, or contacts a backend. No real stock or shipping information is available. The product model is a stylized procedural visualization rather than a manufacturing CAD model.

## Assets and licenses

The wordmark and symbol SVGs are original project assets. Google Fonts serves Space Grotesk, DM Sans, and DM Mono under the SIL Open Font License. Lucide icons are used under the ISC license. Three.js, React, and other dependencies retain their respective package licenses.
