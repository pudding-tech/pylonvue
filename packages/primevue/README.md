# PylonVue

PylonVue is an enhanced fork of [PrimeVue v4](https://github.com/primefaces/primevue) with bug fixes, usability improvements, and additional features. Based on **PrimeVue 4.5.5**. Fork versions are independent of upstream versions. See the [fork changelog](https://github.com/pudding-tech/pylonvue#readme) for changes.

## Installation

Install with an alias to preserve existing PrimeVue imports:

```sh
npm install primevue@npm:@pudding-tech/pylonvue@latest
```

## v1.1.0

- **Keyboard input:** Handle regular and numpad Enter consistently in InputNumber, InputMask and DatePicker. Support numpad Enter in Select on Android and avoid handling Enter twice.
- **DatePicker:** Add a `defaultTime` prop to initialize an empty picker's clock to a specific time.

## v1.0.0 (based on PrimeVue 4.5.5)

- **DatePicker:** Fix manually entered 24-hour times being discarded on blur because parsing expected an AM/PM marker. Covers date/time and time-only inputs, with or without seconds. Includes regression tests for manual entry and existing 12-hour and localized AM/PM parsing.
- **Build tooling:** Upgrade TypeScript to 6.0.3 and tsup to 9.0.0. Modernize compiler targets and module resolution, remove deprecated base URL settings, and align Node.js requirements with the supported releases.

Licensed under the MIT licence. Original copyright notices are retained in [LICENSE.md](./LICENSE.md).
