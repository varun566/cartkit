# CartKit

CartKit is a ReactLynx and TypeScript component kit for shopping pages. The first demo, **Print Room**, lets you browse Japanese woodblock prints, choose a print size and quantity, and apply a coupon to a bag. The native and web bundles share the same storefront code.

## Architecture

| Directory | Responsibility |
| --- | --- |
| [kit](kit/src) | ReactLynx renders the catalogue, product detail and bag. Rspeedy compiles this UI into native and web bundles. |
| [api](api/src) | Express serves cursor-paginated editions and bundled artwork, validates coupons and returns discounts in integer cents. |
| [shared](shared/commerce.ts) | The API and storefront share product, SKU and page types, plus the rule for looking up a size’s original price. |
| [web-host](web-host) | A browser page embeds the web bundle in a Lynx view. Lynx Explorer loads the native bundle directly on mobile. |
| [e2e](e2e) | Playwright drives the web host against the running Express API. |

The catalogue requests another page as the reader scrolls. On the product screen, the selected SKU supplies the price and available quantity. The storefront keeps bag contents in memory and sends the subtotal to the API when the shopper applies a coupon.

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

The eight [components](kit/src/components/index.ts) are ProductCard, PriceTag, DiscountBadge, StockBadge, SkuPicker, QuantityStepper, AddToCartButton, and CouponBanner. Their [theme tokens](kit/src/App.css) are shared across the storefront.

The [Express API](api/src/app.ts) serves eight artworks across 125 mock editions each, giving the two-column Lynx list 1,000 distinct catalog entries. Prices and stock are simulated. Each size has its own price and stock, and bag quantities respect that stock.

| Endpoint | Behavior |
| --- | --- |
| `GET /products` | Returns up to 20 editions, a filtered total and the next cursor. Pass the returned cursor to load another page. The optional category is `Landscape` or `Birds & flowers`. |
| `GET /art/:id.jpg` | Serves the bundled image, including when the museum API is offline. |
| `POST /coupons/apply` | Accepts a code and integer subtotal in cents. SAVE10 deducts 1,000 cents on a subtotal of at least 2,500 cents. |

## Native preview

From the repository root, run `npm start -w api` once (the web command `npm run dev` already starts it). The API binds to `0.0.0.0:4000`. Start a native target in another terminal. Each target has its own bundle port and build directory so the web watcher and native servers can run together.

| Target | Start command | Paste into Explorer | API inside the bundle |
| --- | --- | --- | --- |
| iOS Simulator | `npm run explorer:ios` | `http://localhost:3100/main.lynx.bundle` | `http://localhost:4000` |
| Android Studio emulator | `npm run explorer:android` | `http://10.0.2.2:3101/main.lynx.bundle` | `http://10.0.2.2:4000` |
| Physical phone | `CARTKIT_API_URL="http://$(ipconfig getifaddr en0):4000" npm run explorer:phone` | `http://YOUR_MAC_LAN_IP:3102/main.lynx.bundle` | Your supplied API URL |

**Where to change it.** Set `CARTKIT_API_URL` in the shell starting the native server. You may substitute your Mac’s numeric LAN address directly if Wi-Fi uses a different interface. Restart that server and reload Explorer after a change. Edit the `targets` map in [kit/lynx.config.ts](kit/lynx.config.ts) for persistent simulator defaults. Web defaults to `http://localhost:4000` and accepts `CARTKIT_WEB_API_URL`.

**iOS Simulator.** Install an iOS runtime in Xcode Settings → Components and boot an iPhone in Simulator. Download the simulator archive matching your Mac from the [official Explorer quick start](https://lynxjs.org/guide/start/quick-start), extract the app as instructed there, and drag the app onto the booted simulator. Open Lynx Explorer, paste the simulator bundle URL into **Enter Card URL**, and choose **Go**.

**Android device.** Install the Android Explorer APK linked from the same quick start. Connect the device and Mac to a network that allows traffic between them. Open `http://YOUR_MAC_LAN_IP:4000/products` in the device browser to verify API access. Open Explorer, paste the physical-phone bundle URL into **Enter Card URL**, and choose **Go**. For the Android Studio emulator, use its row above. Once loaded, open a print and add it to the bag to check images, taps and API data together.

## Verification

```sh
npm run typecheck
npm test -w api -- --coverage
npm test -w kit -- --coverage
npm run build
npx playwright install chromium
npm run test:e2e
```

| Test layer | Passed | Line coverage | Function coverage |
| --- | ---: | ---: | ---: |
| ReactLynx components · Vitest | 12 | 98.34% | 92.85% |
| Express API · Vitest and Supertest | 16 | 96.87% | 100% |
| Chromium shopping flows · Playwright | 4 | Unmeasured | Unmeasured |

These results were measured locally on Node 24 from a clean checkout. The Playwright suite checks catalogue filtering, stock and quantity rules, coupon eligibility, and size-specific sale prices.

The [CI workflow](.github/workflows/ci.yml) runs these checks and enforces 90% line coverage on the reusable components. App screens and the API are outside that coverage figure. The web host loads the compiled Lynx bundle in a real browser for integration tests.

The API coverage report includes the route handlers and catalog data. Its only explicit file exclusion is `api/src/server.ts`, which opens the listening port. Supertest imports the Express app directly. The API uses syntax-aware V8 coverage so anonymous route and array callbacks are counted as functions.

## Status

**Done.** The eight shopping components, mock commerce API, web host, and Explorer launch commands are implemented. The storefront has run on the web and in iOS Simulator. The selected controls, screen gutters and per-size sale prices have been checked on both. The workflow’s install, type checks, tests and builds passed in a clean local checkout.

**Pending.** Verify rendering and interactions in Android Explorer, measure Android frame times on a physical device, and build the remaining twelve planned kit components. The first hosted GitHub Actions run is pending publication.

## Security

The remaining npm audit advisories are in development-only build and test tools. On the current lockfile, `npm audit --omit=dev` reported `found 0 vulnerabilities` for runtime dependencies. Run that command again after dependency changes.

## Artwork and type

The eight public-domain artwork images come from The Metropolitan Museum of Art's Open Access collection. Each numeric JPEG filename is its Met object ID. For example, 45434 is [Under the Wave off Kanagawa](https://www.metmuseum.org/art/collection/search/45434) and 55736 is [South Wind, Clear Sky](https://www.metmuseum.org/art/collection/search/55736). The [catalog fixtures](api/src/prints.json) list the titles, artists, dates, and IDs used in the demo. Instrument Serif and DM Sans are distributed under their [bundled licenses](kit/src/fonts).

## License

CartKit source code is available under the [MIT License](LICENSE). The bundled fonts retain their own licenses, and the museum images are public domain.
