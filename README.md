# PrimeVue v4 maintenance fork

Maintenance fork of [PrimeVue v4](https://github.com/primefaces/primevue), based on version 4.5.5.

The fork uses its own version numbering, independent of upstream PrimeVue.

## v1.1.0

- **DatePicker:** Add a `defaultTime` prop to initialize an empty picker's clock to a specific time.

## v1.0.0 (based on PrimeVue 4.5.5)

- **DatePicker:** Fix manually entered 24-hour times being discarded on blur because parsing expected an AM/PM marker. Covers date/time and time-only inputs, with or without seconds. Includes regression tests for manual entry and existing 12-hour and localized AM/PM parsing.
- **Build tooling:** Upgrade TypeScript to 6.0.3 and tsup to 9.0.0. Modernize compiler targets and module resolution, remove deprecated base URL settings, and align Node.js requirements with the supported releases.

Licensed under the [MIT licence](./LICENSE.md). Original copyright notices are retained.
