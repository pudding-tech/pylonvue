# Configuration

Application wide configuration for PylonVue.

## Import

Import the PylonVue plugin from `primevue/config` and register it before mounting your Vue app. The example below uses the Aura theme.

Install `pylonvue` and `@primeuix/themes@2`, as described in the [Vite installation guide](/vite). Existing applications can use the `primevue@npm:pylonvue@latest` alias to preserve their `primevue/...` imports and configuration.

Each section below shows individual configuration options. Merge the options you need into the same plugin registration; call `app.use(PylonVue, options)` only once. In Nuxt, put these options under `primevue.options` instead,
as shown in the [Nuxt guide](/nuxt).

```js
import { createApp } from 'vue';
import PylonVue from 'pylonvue/config';
import Aura from '@primeuix/themes/aura';
import App from './App.vue';

const app = createApp(App);

app.use(PylonVue, {
    theme: {
        preset: Aura
    }
});

app.mount('#app');
```

## Theme

Styled mode uses design tokens and theme presets from `@primeuix/themes@2`. Configure the preset and its options in the plugin registration. See [styled mode](/theming/styled) for details.

```js
app.use(PylonVue, {
    theme: {
        preset: Aura,
        options: {
            prefix: 'p',
            darkModeSelector: 'system',
            cssLayer: false
        }
    }
});
```

## Unstyled

Enable `unstyled` to provide your own component styles, for example with Tailwind CSS or Bootstrap. Use this as an alternative to the theme preset configuration. See [unstyled mode](/theming/unstyled) for more
information.

```js
app.use(PylonVue, {
    unstyled: true
});
```

## Pass Through

Use `pt` to share [Pass Through properties](/passthrough) across all instances of a component. This example adds a data attribute to every Slider handle.

```js
app.use(PylonVue, {
    pt: {
        slider: {
            handle: { 'data-testid': 'slider-handle' }
        }
    }
});
```

## Pass Through Options

Use `ptOptions` to control how Pass Through sections and properties are combined. `mergeSections` includes sections from the shared configuration; `mergeProps` merges properties instead of replacing them. Their defaults are
`true` and `false`, respectively.

```js
app.use(PylonVue, {
    ptOptions: {
        mergeSections: true,
        mergeProps: false
    }
});
```

## Ripple

Ripple is an optional press animation for supported components, such as buttons. It is disabled by default. Enable it with the `ripple` option in your PylonVue configuration.

```js
app.use(PylonVue, {
    ripple: true
});
```

## InputVariant

Inputs use the outlined style by default. Set `inputVariant` to `filled` to give inputs a filled background throughout the application, including inputs inside teleported overlays such as Dialog.

Set the `variant` prop on an individual input to override this default.

```js
app.use(PylonVue, {
    inputVariant: 'filled'
});
```

## ZIndex

PylonVue manages overlay stacking automatically. Use `zIndex` to adjust the starting values for modal dialogs, overlays, menus, and tooltips, for example when your application has a fixed header. The values below are the defaults.

```js
app.use(PylonVue, {
    zIndex: {
        modal: 1100, // Dialog, Drawer
        overlay: 1000, // Select, Popover
        menu: 1000, // Overlay menus
        tooltip: 1100 // Tooltip
    }
});
```

## CSP

### Nonce

If your application uses a Content Security Policy with style nonces, pass the request's nonce through `csp.nonce`. PylonVue applies it to dynamically generated style elements.

```js
app.use(PylonVue, {
    csp: {
        nonce: nonceFromServer
    }
});
```

## Locale

### Set Locale

Set `locale` in the plugin options to override the default component labels and date settings. The example below changes the accept and reject labels; other locale values keep their defaults.

```js
app.use(PylonVue, {
    locale: {
        accept: 'Aceptar',
        reject: 'Rechazar'
    }
});
```

The locale configuration is reactive. Call `usePrimeVue()` during component setup, then update the returned configuration in an event handler to change labels at runtime. The composable retains its original API name for
compatibility.

```vue
<script setup>
import Button from 'pylonvue/button';
import { usePrimeVue } from 'pylonvue/config';

const pylonvue = usePrimeVue();

function changeToSpanish() {
    pylonvue.config.locale.accept = 'Aceptar';
    pylonvue.config.locale.reject = 'Rechazar';
}
</script>

<template>
    <Button label="Español" @click="changeToSpanish" />
</template>
```

### Repository

Additional translations are available in the independently maintained [PrimeLocale repository](https://github.com/primefaces/primelocale). Use a locale compatible with PrimeVue v4 and
pass its settings to `locale`.

### API

The table below lists component locale keys and their default English values. Configure them with the `locale` option or update them through `usePrimeVue()` from `primevue/config`.

#### Locale Options

| Key                          | Value                                                                                                                     |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| startsWith                   | Starts with                                                                                                               |
| contains                     | Contains                                                                                                                  |
| notContains                  | Not contains                                                                                                              |
| endsWith                     | Ends with                                                                                                                 |
| equals                       | Equals                                                                                                                    |
| notEquals                    | Not equals                                                                                                                |
| noFilter                     | No Filter                                                                                                                 |
| lt                           | Less than                                                                                                                 |
| lte                          | Less than or equal to                                                                                                     |
| gt                           | Greater than                                                                                                              |
| gte                          | Greater than or equal to                                                                                                  |
| dateIs                       | Date is                                                                                                                   |
| dateIsNot                    | Date is not                                                                                                               |
| dateBefore                   | Date is before                                                                                                            |
| dateAfter                    | Date is after                                                                                                             |
| clear                        | Clear                                                                                                                     |
| apply                        | Apply                                                                                                                     |
| matchAll                     | Match All                                                                                                                 |
| matchAny                     | Match Any                                                                                                                 |
| addRule                      | Add Rule                                                                                                                  |
| removeRule                   | Remove Rule                                                                                                               |
| accept                       | Yes                                                                                                                       |
| reject                       | No                                                                                                                        |
| choose                       | Choose                                                                                                                    |
| upload                       | Upload                                                                                                                    |
| cancel                       | Cancel                                                                                                                    |
| completed                    | Completed                                                                                                                 |
| pending                      | Pending                                                                                                                   |
| fileSizeTypes                | ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']                                                                     |
| dayNames                     | ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'                                             |
| dayNamesShort                | ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'                                                                          |
| dayNamesMin                  | ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'                                                                                 |
| monthNames                   | ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December' |
| monthNamesShort              | ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'                                       |
| chooseYear                   | Choose Year                                                                                                               |
| chooseMonth                  | Choose Month                                                                                                              |
| chooseDate                   | Choose Date                                                                                                               |
| prevDecade                   | Previous Decade                                                                                                           |
| nextDecade                   | Next Decade                                                                                                               |
| prevYear                     | Previous Year                                                                                                             |
| nextYear                     | Next Year                                                                                                                 |
| prevMonth                    | Previous Month                                                                                                            |
| nextMonth                    | Next Month                                                                                                                |
| prevHour                     | Previous Hour                                                                                                             |
| nextHour                     | Next Hour                                                                                                                 |
| prevMinute                   | Previous Minute                                                                                                           |
| nextMinute                   | Next Minute                                                                                                               |
| prevSecond                   | Previous Second                                                                                                           |
| nextSecond                   | Next Second                                                                                                               |
| am                           | am                                                                                                                        |
| pm                           | pm                                                                                                                        |
| today                        | Today                                                                                                                     |
| weekHeader                   | Wk                                                                                                                        |
| firstDayOfWeek               | 0                                                                                                                         |
| showMonthAfterYear           | false                                                                                                                     |
| dateFormat                   | mm/dd/yy                                                                                                                  |
| weak                         | Weak                                                                                                                      |
| medium                       | Medium                                                                                                                    |
| strong                       | Strong                                                                                                                    |
| passwordPrompt               | Enter a password                                                                                                          |
| searchMessage                | {0} results are available                                                                                                 |
| selectionMessage             | {0} items selected                                                                                                        |
| emptySelectionMessage        | No selected item                                                                                                          |
| emptySearchMessage           | No results found                                                                                                          |
| fileChosenMessage            | {0} files                                                                                                                 |
| noFileChosenMessage          | No file chosen                                                                                                            |
| emptyMessage                 | No available options                                                                                                      |
| aria.trueLabel               | True                                                                                                                      |
| aria.falseLabel              | False                                                                                                                     |
| aria.nullLabel               | Not Selected                                                                                                              |
| aria.star                    | 1 star                                                                                                                    |
| aria.stars                   | {star} stars                                                                                                              |
| aria.selectAll               | All items selected                                                                                                        |
| aria.unselectAll             | All items unselected                                                                                                      |
| aria.close                   | Close                                                                                                                     |
| aria.previous                | Previous                                                                                                                  |
| aria.next                    | Next                                                                                                                      |
| aria.navigation              | Navigation                                                                                                                |
| aria.scrollTop               | Scroll Top                                                                                                                |
| aria.moveTop                 | Move Top                                                                                                                  |
| aria.moveUp                  | Move Up                                                                                                                   |
| aria.moveDown                | Move Down                                                                                                                 |
| aria.moveBottom              | Move Bottom                                                                                                               |
| aria.moveToTarget            | Move to Target                                                                                                            |
| aria.moveToSource            | Move to Source                                                                                                            |
| aria.moveAllToTarget         | Move All to Target                                                                                                        |
| aria.moveAllToSource         | Move All to Source                                                                                                        |
| aria.pageLabel               | Page {page}                                                                                                               |
| aria.firstPageLabel          | First Page                                                                                                                |
| aria.lastPageLabel           | Last Page                                                                                                                 |
| aria.nextPageLabel           | Next Page                                                                                                                 |
| aria.prevPageLabel           | Previous Page                                                                                                             |
| aria.rowsPerPageLabel        | Rows per page                                                                                                             |
| aria.jumpToPageDropdownLabel | Jump to Page Dropdown                                                                                                     |
| aria.jumpToPageInputLabel    | Jump to Page Input                                                                                                        |
| aria.selectRow               | Row Selected                                                                                                              |
| aria.unselectRow             | Row Unselected                                                                                                            |
| aria.expandRow               | Row Expanded                                                                                                              |
| aria.collapseRow             | Row Collapsed                                                                                                             |
| aria.showFilterMenu          | Show Filter Menu                                                                                                          |
| aria.hideFilterMenu          | Hide Filter Menu                                                                                                          |
| aria.filterOperator          | Filter Operator                                                                                                           |
| aria.filterConstraint        | Filter Constraint                                                                                                         |
| aria.editRow                 | Row Edit                                                                                                                  |
| aria.saveEdit                | Save Edit                                                                                                                 |
| aria.cancelEdit              | Cancel Edit                                                                                                               |
| aria.listView                | List View                                                                                                                 |
| aria.gridView                | Grid View                                                                                                                 |
| aria.slide                   | Slide                                                                                                                     |
| aria.slideNumber             | {slideNumber}                                                                                                             |
| aria.zoomImage               | Zoom Image                                                                                                                |
| aria.zoomIn                  | Zoom In                                                                                                                   |
| aria.zoomOut                 | Zoom Out                                                                                                                  |
| aria.rotateRight             | Rotate Right                                                                                                              |
| aria.rotateLeft              | Rotate Left                                                                                                               |
