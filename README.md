# CartKit

CartKit is a ReactLynx and TypeScript component kit for shopping pages. The first demo, **Print Room**, lets you browse Japanese woodblock prints, choose a print size and quantity, and apply a coupon to a bag. The native and web bundles share the same storefront code.

## Run the storefront

Use Node 24. From the repository root:

```sh
npm ci
npm run dev
```

Open [Print Room](http://localhost:5180). The dev command serves the mock API on port 4000, watches the kit, and serves the web host on port 5180. Reload the browser after editing a kit component.

To fetch the local Lynx reference after cloning, run `mkdir -p docs && curl -fsSL https://lynxjs.org/llms-full.txt -o docs/lynx-llms-full.txt`.

Try opening **The Great Wave**. One A5 print costs $18. Add it to your bag and apply SAVE10 to see the minimum-spend message. Add a second A5 print and apply the coupon again for a $26 total. The bag lasts for the current app session.

## Components and data

The eight [components](kit/src/components/index.ts) are ProductCard, PriceTag, DiscountBadge, StockBadge, SkuPicker, QuantityStepper, AddToCartButton, and CouponBanner. Their [theme tokens](kit/src/tokens.ts) are shared across the storefront.

The [Express API](api/src/app.ts) serves eight artworks across 125 mock editions each, giving the two-column Lynx list 1,000 distinct catalog entries. Prices and stock are simulated. Each size has its own price and stock, and bag quantities respect that stock.

| Endpoint | Behavior |
| --- | --- |
| `GET /products` | Returns up to 20 editions, a filtered total and the next cursor. Pass the returned cursor to load another page. The optional category is `Landscape` or `Birds & flowers`. |
| `GET /art/:id.jpg` | Serves the bundled image, including when the museum API is offline. |
| `POST /coupons/apply` | Accepts a code and integer subtotal in cents. SAVE10 deducts 1,000 cents on a subtotal of at least 2,500 cents. |

## Native preview

Start `npm start -w api` if the API is not already running. In a second terminal, run the command for your target and open the native bundle URL printed by Rspeedy in Lynx Explorer.

| Target | Command |
| --- | --- |
| iOS Simulator | `npm run dev -w kit -- --environment lynx` |
| Android emulator | `CARTKIT_API_URL=http://10.0.2.2:4000 npm run dev -w kit -- --environment lynx` |
| Phone on the same Wi-Fi | Set `CARTKIT_API_URL` to `http://YOUR_COMPUTER_LAN_IP:4000` before running `npm run dev -w kit -- --environment lynx`. Open the bundle using the computer's LAN address. |

If Rspeedy prints 0.0.0.0 as the bundle host, replace it with localhost in iOS Simulator, 10.0.2.2 in the Android emulator, or the computer’s LAN address on a phone. Keep the printed port and bundle path. The API URL is set at build time. Explorer installation and platform-specific steps are in the [Lynx quick start](https://lynxjs.org/guide/start/quick-start).

## Verification

```sh
npm run typecheck
npm test -w api -- --coverage
npm test -w kit -- --coverage
npm run build
npx playwright install chromium
npm run test:e2e
```

| Local check | Measured result |
| --- | --- |
| ReactLynx component tests | 12 passed |
| Express API tests with Supertest | 16 passed |
| Chromium shopping flows with Playwright | 3 passed |
| Line coverage across the eight component files | 98.29% |

The [CI workflow](.github/workflows/ci.yml) runs these checks and enforces 90% line coverage on the reusable components. App screens and the API are outside that coverage figure. The web host loads the compiled Lynx bundle in a real browser for integration tests.

The API coverage report includes the route handlers and catalog data. Its only explicit file exclusion is `api/src/server.ts`, which opens the listening port. Supertest imports the Express app directly. The API uses syntax-aware V8 coverage so anonymous route and array callbacks are counted as functions.

The native bundle builds locally. iOS and Android runtime checks, the real-device frame-time benchmark, and the remaining twelve planned components are pending.

## Security

The remaining npm audit advisories are in development-only build and test tools. On the current lockfile, `npm audit --omit=dev` reported `found 0 vulnerabilities` for runtime dependencies. Run that command again after dependency changes.

## Artwork and type

The eight public-domain artwork images come from The Metropolitan Museum of Art's Open Access collection. Each numeric JPEG filename is its Met object ID. For example, 45434 is [Under the Wave off Kanagawa](https://www.metmuseum.org/art/collection/search/45434) and 55736 is [South Wind, Clear Sky](https://www.metmuseum.org/art/collection/search/55736). The [catalog fixtures](api/src/prints.json) list the titles, artists, dates, and IDs used in the demo. Instrument Serif and DM Sans are distributed under their [bundled licenses](kit/src/fonts).
