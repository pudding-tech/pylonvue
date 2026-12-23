# PylonVue

[![GitHub release](https://img.shields.io/github/v/release/pudding-tech/pylonvue?label=GitHub%20release&logo=github&color=blue)](https://github.com/pudding-tech/pylonvue/releases/latest)
[![npm version](https://img.shields.io/npm/v/pylonvue?logo=npm&color=green)](https://www.npmjs.com/package/pylonvue)
[![Build and test](https://img.shields.io/github/actions/workflow/status/pudding-tech/pylonvue/ci.yml?branch=master&event=push&label=build%20%26%20test&logo=github)](https://github.com/pudding-tech/pylonvue/actions/workflows/ci.yml?query=branch%3Amaster+event%3Apush)

PylonVue is a UI component library for building Vue applications. It is a fork of [PrimeVue v4](https://github.com/primefaces/primevue) with bug fixes, usability improvements, and additional features. Based on PrimeVue 4.5.5.

## Installation

```sh
npm install pylonvue
```

For styled components, also install the compatible theme presets:

```sh
npm install @primeuix/themes@2
```

Import components and the plugin from `pylonvue`:

```js
import PylonVue from 'pylonvue/config';
import Button from 'pylonvue/button';
```

### Migrating from PrimeVue

You can also install PylonVue under the existing `primevue` name:

```sh
npm install primevue@npm:pylonvue@latest
```

This alias preserves existing PrimeVue v4 imports, plugin configuration, and compatible auto-import and Nuxt setups, so you do not need to rewrite your application.

## v1.2.0 (WIP)

- **Panel:** Add an opt-in `toggleOnHeader` prop that makes the full header a single button with hover and focus states and a decorative plus/minus icon, while preserving custom header controls. Add a shared `toggleable.content.paddingTop` token for content spacing in both toggle modes.
- **Build tooling:** Upgrade pnpm to 12.30.1, Rollup to 5, Babel to 8, and ESLint to 10. Centralize Babel configuration, correct Vue and TypeScript linting, and add tooling regression tests. Update CI artifact actions, enforce a 24-hour minimum dependency release age, and raise the Node.js 22 minimum to 22.22.0.

## v1.1.0

- **Panel:** Omit unused headers and apply balanced content padding, customizable with the `headerless.content.padding` design token.
- **Ripple:** Fix delayed animation on mobile devices by starting on touch-down instead of release. Fix event listener and timeout cleanup when ripple is disabled or the component is unmounted.
- **Keyboard input:** Handle regular and numpad Enter consistently in InputNumber, InputMask and DatePicker. Support numpad Enter in Select on Android, and avoid handling Enter twice.
- **DatePicker:** Add a `defaultTime` prop to initialize an empty picker's clock to a specific time.

## v1.0.0

- **DatePicker:** Fix manually entered 24-hour times being discarded on blur because parsing expected an AM/PM marker. Covers date/time and time-only inputs, with or without seconds. Includes regression tests for manual entry and existing 12-hour and localized AM/PM parsing.
- **Build tooling:** Upgrade TypeScript to 6.0.3 and tsup to 9.0.0. Modernize compiler targets and module resolution, remove deprecated base URL settings, and align Node.js requirements with the supported releases.

Licensed under the MIT licence. Original copyright notices are retained in [LICENSE.md](./LICENSE.md).
