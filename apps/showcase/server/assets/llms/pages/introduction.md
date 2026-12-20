# Introduction

Next-generation UI Component suite for Vue.

## Overview

PylonVue is a UI component library for Vue 3, based on PrimeVue 4.5.5. It provides reusable components that can be themed and customized to fit your application.

This fork adds bug fixes, usability improvements, and additional features. The original PrimeVue library was created by [PrimeTek](https://www.primetek.com.tr); PylonVue is maintained independently at [pudding-tech/pylonvue](https://github.com/pudding-tech/pylonvue).

## Theming

PylonVue supports [styled](/theming/styled) and [unstyled](/theming/unstyled) modes. Styled mode provides theme presets such as Aura, Lara, Nora, and Material, with design tokens for customization. Unstyled mode keeps the component behavior and accessibility features while leaving the styling to you. Use it with Tailwind CSS, Bootstrap, or your own CSS.

## Pass Through

PassThrough is an innovative API to provide access to the internal DOM elements to add arbitrary attributes. In general, traditional UI component libraries encapsulate UI and logic with limited APIs that makes the developers dependant on the library maintainer to extend this API by adding new props or events. With [Pass Through](/passthrough) this limitation has been eliminated since, you'll be able to access the internal of the components to add events and attributes. Some common use-cases are adding test attributes, additional aria attributes, custom events and styling.

## Accessibility

PylonVue includes accessibility features inherited from PrimeVue v4, including keyboard navigation and screen reader support. Each component has an accessibility section describing its behavior and supported interactions. View the [accessibility guide](/guides/accessibility) to learn more.
