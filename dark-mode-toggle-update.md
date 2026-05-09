# Dark Mode Toggle Update

## Summary

Added a Dario-style light/dark mode toggle to the Astro blog template, with dark mode as the default theme.

## Files changed

1. `src/layouts/BaseLayout.astro`
   - Added `data-theme="dark"` to the `<html>` element.
   - Added a small inline script in the `<head>` that applies the saved theme before the page renders.
   - Added a `theme-color` meta tag for a better dark browser UI.

2. `src/components/ThemeToggle.astro`
   - Added a reusable theme toggle button.
   - The button switches between dark and light mode.
   - The selected theme is saved in `localStorage`.
   - The button text shows the available next action: `Light` while in dark mode, `Dark` while in light mode.

3. `src/pages/index.astro`
   - Imported the new `ThemeToggle` component.
   - Added the toggle beside the `Archive` link.

4. `src/pages/archive.astro`
   - Imported the new `ThemeToggle` component.
   - Added the toggle beside the `Archive` link.

5. `src/layouts/PostLayout.astro`
   - Imported the new `ThemeToggle` component.
   - Added the toggle beside the `Archive` link on individual post pages.

6. `src/styles/global.css`
   - Made dark mode the default color scheme.
   - Added light mode variables under `html[data-theme='light']`.
   - Added toggle button styling that matches the minimal text-link look.
   - Preserved the original simple, text-focused layout.

## How to test

Run:

```bash
npm run dev
```

Then open the local Astro URL and click the `Light` / `Dark` toggle in the header.

## How to publish

After confirming the change locally:

```bash
npm run build
git add .
git commit -m "Add dark mode toggle"
git push
```

GitHub Actions will rebuild and publish the site to GitHub Pages.
