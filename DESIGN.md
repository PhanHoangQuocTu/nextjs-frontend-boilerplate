# Responsive foundation

The boilerplate provides a neutral web UI using Tailwind CSS, shadcn/ui, Geist and semantic colors for light and dark themes. The same components serve phone, tablet and desktop layouts.

## Layout

| Surface | Base | Tablet from 48rem | Desktop from 64rem |
| --- | --- | --- | --- |
| Page gutter | 1rem | 1.5rem | 2rem |
| Section spacing | 1.5rem | 2rem | 2.5rem |
| Panel padding | 1rem | 1.5rem | 1.5rem |

Use `container mx-auto px-page-gutter` for the header, main content and footer. Tailwind's `container` sets the width cap at each viewport breakpoint. The shared `px-page-gutter` controls the responsive padding.

Use `py-section` or `gap-section` for major spacing and `p-panel` for surfaces. Use container queries when the component's own available width determines its layout.

Use `min-w-0` for flexible grid and flex children. Let labels and translated content wrap. Give dense tables an internal scroll region and keep page scrolling vertical. Give charts a fluid width and a defined height.

## Components

- Use the existing size variants on controls. `h-control` gives inputs a 2.25rem height with a fine pointer and 2.75rem when touch is available. Buttons and menu rows use the same 2.75rem touch target. Calendar cells and inline input actions use compact targets suited to their layout. Review compact controls against [WCAG target size guidance](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).
- Use `rounded-md` for controls, `rounded-lg` for overlays and `rounded-xl` for cards. They share the `--radius` scale across viewport sizes. Use `rounded-full` where the control shape requires it.
- Use `viewport-dialog` for centered overlays. It leaves room for page gutters and gives tall content a scroll region within the dynamic viewport height.
- Use semantic theme colors and existing focus-ring styles. Keep native form labels linked to inputs, name icon-only actions and check that interactive controls work with keyboard and touch.
- Keep sizes and colors in CSS. Register named spacing utilities with `cn` in `src/lib/utils.ts` so component overrides merge correctly. Keep shared TypeScript constants, enums and types for values that JavaScript consumes. Prefer local values when they describe one component or story.

## Verification

Use the Storybook viewport presets for 320px, 375px, 768px and 1440px. Also check a 1024px landscape viewport for large overlays and controls with gestures. Open the relevant route to verify actual composition and translated content. Check light and dark themes, focus, reduced motion, and overflow at a narrow viewport. Include the browser and input mode when reporting evidence.
