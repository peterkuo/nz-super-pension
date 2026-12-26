# NZ Superannuation Rates (`nz-super-pension`)

**Live App**: https://peterkuo.github.io/nz-super-pension/ · **Public Directory**: https://peterkuo.github.io/webApps/

A 100% client-side, offline-capable calculator for **New Zealand Superannuation (NZ Super)** payment rates (`NZ` region only). Look up fortnightly, weekly, and annual (26 fortnights) gross and net payments across living situations and IRD tax codes (`M`, `S`, `SH`).

> **Disclaimer**: For local estimation reference only — not official financial, tax, or legal advice. Figures use published Work and Income (MSD) New Zealand Superannuation rate schedules (from 1 April 2025 and from 1 April 2026). Confirm tailored tax codes, overseas pensions, and partner income tests directly with Work and Income (MSD) or Inland Revenue (IRD).

## Features

- **Living Situation Selector**: Switch between **Single · Living alone**, **Single · Sharing**, **Couple · Both qualify (per person)**, **Couple · Combined**, and **Couple · One qualifies (partner not included)**.
- **IRD Tax Code Matrix (`M` / `S` / `SH`)**: Compare primary (`M`) and secondary (`S` 17.5%, `SH` 30%) net take-home amounts side by side, including the annual difference relative to `M`.
- **Rate Schedule Toggle in Help (`?`)**: Switch between **2026–27 (from 1 Apr 2026)** (default) and **2025–26 (1 Apr 2025 – 31 Mar 2026)**.
- **100% Local & Offline**: Preferences stay in browser `localStorage` on your device. Zero tracking of selections, zero runtime CDN dependencies.
- **Languages**: Beta release provides English (`en`) UI with automatic fallback from unsupported browser languages, per `(A)`-class region-specific rules (`NZ`).

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/nz-super-pension/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input, and actions. Local previews, offline launches, and downloaded files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy. Use **? → Check for updates and install** in the installed app to upgrade it.

With the page focused, use `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a standalone single-file copy (`offline.html`) that works offline without a server.

For iPhone and iPad, use Safari's Share menu and **Add to Home Screen**. For Android phones and tablets, open Chrome's menu and choose **Install** or **Add to Home screen**.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they'll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
