# ASCII race strip

Standalone Next.js app: the endless “race strip” mini-game from the about page of [my portfolio](http://priyamwada.me/), including **Pixelact**-styled UI (buttons, dialog, toasts) on top of **shadcn/ui**-style primitives and **Radix UI**.

This repository is independent of that site: clone it, run it, and change it on its own.

## Credits (third-party UI)

- **[shadcn/ui](https://ui.shadcn.com/)** — component patterns and Tailwind integration (this project vendors the generated `components/ui` files from that workflow).
- **[Pixelact UI](https://github.com/pixelact-ui/pixelact-ui)** — retro pixel UI styling (Press Start 2P, boxed shadows, dialog chrome). See also [pixelactui.com](https://www.pixelactui.com/).
- **[Radix UI](https://www.radix-ui.com/)** — accessible primitives (`Dialog`, etc.).
- **[Sonner](https://sonner.emilkowal.ski/)** — toast notifications.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## License

Add your own `LICENSE`. Third-party packages remain under their respective licenses.