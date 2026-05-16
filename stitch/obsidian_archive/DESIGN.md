```markdown
# Design System Document: The Intelligence Atelier

## 1. Overview & Creative North Star
**Creative North Star: The Sovereign Architect**
This design system moves away from the "SaaS dashboard" aesthetic and toward a high-end, editorial experience. It is designed to feel like a private digital lounge—quiet, authoritative, and deeply intentional. We reject the "flat" web. Instead, we embrace **Atmospheric Depth**, where the UI isn't a collection of boxes, but a series of translucent, illuminated layers floating in a void.

The visual signature is defined by **Intentional Asymmetry**. Do not feel forced to center-align every hero or balance every column. Use wide margins and "breathing room" to let the premium typography and gold accents command attention. The interface should feel like it was "curated," not "generated."

---

## 2. Colors: Tonal Sovereignty
Our palette is rooted in the "Deepest Night." We use varying levels of darkness to create structure, rather than lines.

### Color Tokens
*   **Background:** `#101319` (The foundational void)
*   **Primary (Electric Blue):** `#abc7ff` / Container: `#448fff` (Used for "energy" and action)
*   **Tertiary (Gold):** `#e9c349` / Container: `#cba72f` (Used for "prestige," achievement, and high-level markers)
*   **Surface Hierarchy:**
    *   `surface_container_lowest`: `#0b0e13` (Deepest insets)
    *   `surface`: `#101319` (The base)
    *   `surface_container_low`: `#191c21` (Subtle sectioning)
    *   `surface_container_highest`: `#32353b` (Elevated interactive layers)

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders for sectioning. Boundaries must be defined solely through background color shifts. A `surface_container_low` section sitting on a `surface` background provides all the separation the eye needs.

### The "Glass & Gradient" Rule
To achieve the "High-End" aesthetic, floating elements (modals, dropdowns, navigation bars) must use **Glassmorphism**.
*   **Recipe:** `surface_variant` at 60% opacity + `backdrop-filter: blur(20px)`.
*   **Signature Textures:** Use a subtle linear gradient on primary buttons moving from `primary` (#abc7ff) to `primary_container` (#448fff) at a 135-degree angle. This provides a "liquid metal" feel rather than a flat plastic look.

---

## 3. Typography: The Editorial Voice
We use **Inter** exclusively, but we manipulate its tracking and weight to feel like a high-fashion masthead.

*   **Display (lg/md/sm):** Heavy weight, -0.02em tracking. Used for hero statements. These should often be the only element on their "row" to emphasize importance.
*   **Headline (lg/md/sm):** Medium weight. Used for defining core platform features.
*   **Title (lg/md/sm):** Semi-bold. Used for card headers and module titles.
*   **Body (lg/md/sm):** Regular weight. High line-height (1.6) for maximum readability against the dark background.
*   **Label (md/sm):** All-caps, +0.05em tracking. Used for "Gold" accents and metadata.

**The Identity Logic:** The contrast between a `display-lg` headline and a `label-sm` gold tag creates an immediate sense of hierarchy—the "Headline" is the authority, the "Gold Label" is the prestige.

---

## 4. Elevation & Depth: Tonal Layering
Traditional shadows are too "dirty" for this system. We use light and transparency to move objects toward the user.

### The Layering Principle
Depth is achieved by "stacking" the surface tiers. 
*   Place a `surface_container_lowest` card inside a `surface_container_low` section to create a "recessed" feel.
*   Place a `surface_container_highest` card on a `surface` background to create "lift."

### Ambient Shadows & 3D Effects
When a floating effect is required (e.g., for AI Insight Cards):
*   **Shadows:** Use a blur of 40px–60px with a low-opacity (6%) version of `primary`. This mimics the glow of a screen in a dark room.
*   **CSS 3D:** Use `transform: perspective(1000px) rotateX(2deg) rotateY(-1deg)` for high-level dashboard cards to give them a physical presence.
*   **The "Ghost Border":** If a border is required for accessibility, use the `outline_variant` token at **15% opacity**. This creates a "glint" on the edge of the glass rather than a hard boundary.

---

## 5. Components: Precision Primitives

### Buttons
*   **Primary:** Gradient of Electric Blue. `xl` roundedness (0.75rem). No shadow, but a subtle inner-glow on hover.
*   **Tertiary (Gold):** Used sparingly for "Upgrade" or "Certification" actions. Clear text with a `tertiary` ghost border.

### Input Fields
*   **Styling:** No background color. Only a `surface_container_highest` bottom border. On focus, the border transitions to a `primary` electric blue glow.

### Cards & Lists
*   **Forbid Dividers:** Do not use lines to separate list items. Use 24px of vertical whitespace or a subtle background hover state using `surface_bright`.
*   **AI Insight Cards:** Use the Glassmorphism recipe with a 1px "Ghost Border" at the top edge only to simulate overhead lighting.

### New Component: The "Prestige Badge"
A small, `label-sm` typography element using the `tertiary` (Gold) color, surrounded by a 5% opacity gold glow. Used to mark premium AI content or executive-level courses.

---

## 6. Do's and Don'ts

### Do:
*   **Embrace the Void:** Leave large areas of the `background` color empty to focus the user's eye.
*   **Use Tonal Transitions:** Use gradients to lead the eye toward a CTA.
*   **Layer Surfaces:** Think of the UI as physical sheets of material.

### Don't:
*   **Don't Use Pure White:** Use `on_surface_variant` (#c1c6d7) for body text to reduce eye strain on dark backgrounds.
*   **No "Boxy" Grids:** Avoid strictly bordered grids. Let content define its own space through alignment.
*   **No High-Contrast Borders:** Never use a 100% opaque border. It breaks the "Atmospheric" illusion.
*   **Avoid Flatness:** If a component feels "boring," apply a 2% gradient or a 5px backdrop blur.

---

## 7. Interaction Motion
*   **Transitions:** All hover states must use `cubic-bezier(0.22, 1, 0.36, 1)` (Quintic Out). This makes the UI feel "snappy" yet smooth.
*   **3D Lift:** Interactive cards should subtly scale (1.02x) and reduce their 3D rotation on hover to "flatten" toward the user.```