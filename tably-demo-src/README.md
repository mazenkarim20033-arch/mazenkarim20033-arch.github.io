# Tably friends' page demo (source)

The built demo is in `../tably/` and is served at `/tably/`. It is the real Tably web page (`apps/web`) running on an
invented bill, with the server replaced by `shim.ts`, a small in-page stand-in. Bill views and totals come from the
Worker's own `views.ts` and `compute.ts` (imported unchanged); joining, claiming and the pay steps are re-created in
`shim.ts` to follow `apps/worker/src/app.ts` and `payments.ts`. Nothing is stored or sent; it resets on reload.

Rebuild (needs the Tably repo cloned and `npm install` run in it; set `TABLY_REPO` if it is not at the default path):

```powershell
cd "D:\c\Desktop\MY PROJECTS\tably"
node_modules\.bin\vite build --config "D:\c\Desktop\MY PROJECTS\mazenkarim20033-arch.github.io\tably-demo-src\vite.config.mjs"
```

Rebuilding empties and rewrites `../tably/`. The screenshots in `../img/tably-*.jpg` were taken from this demo at 390 px wide.
