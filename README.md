# Live preview

From the project root, run `pnpm install` once to install dependencies.

Start the development server whenever you want to preview changes.

```sh
pnpm dev
```

Open [localhost:4321](http://localhost:4321/) or the local URL printed in the terminal. Leave the server running and the browser tab open. Astro automatically updates the page when you or Codex save design or content changes.

No build or manual refresh is needed. Press `Ctrl+C` in the terminal to stop the server.

## Color palette

Edit the four interface colors in [src/styles/global.css](src/styles/global.css).

| CSS variable | Hex | Use |
| --- | --- | --- |
| `--color-global-bg` | `#F7F4ED` | Background |
| `--color-global-text` | `#404230` | Body text and headings |
| `--color-accent` | `#5B5D46` | Links, button borders, and focus outlines |
| `--color-border` | `#B7B5A3` | Panel borders and dividers |

---

Based on the [Astro Cactus Theme](https://github.com/chrismwilliams/astro-theme-cactus).
