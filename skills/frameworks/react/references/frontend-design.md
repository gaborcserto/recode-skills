# Frontend design and rendered states

Use native HTML, CSS, and Web Platform behavior before adding a library. Follow project design tokens and UI primitives; use semantic tokens rather than scattering raw values. Keep project-specific palette, typography, spacing, and layout choices local. Build responsive layouts and theme handling around content, contrast, and user preferences.

Prefer native dialogs, popovers, and disclosure elements when their behavior fits; manage focus entry, return, keyboard operation, and dismissal. Respect reduced-motion preferences and avoid motion that blocks interaction. Design loading, empty, error, disabled, hover, focus, and active states where applicable. Verify representative viewport sizes, long/translated content, and relevant states in a rendered browser; a component test does not establish visual quality. Accessibility criteria and conformance evidence belong to the separate [accessibility skill](../../../quality/accessibility/SKILL.md).
