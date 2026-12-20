# Install PylonVue with CDN

Setting up PylonVue in a project using CDN.

## Scripts

Use PylonVue directly in an HTML page with Vue 3 and a theme preset. No package manager or build step is needed. Load these scripts in this order, before your application code.

This guide uses [UNPKG](https://unpkg.com/) with exact versions for reproducible results. The published PylonVue bundle retains the filename `umd/primevue.min.js` and the global name `PrimeVue`; these are compatibility names, not a separate installation of PrimeVue.

```html
<script src="https://unpkg.com/vue@3.5.48/dist/vue.global.prod.js"></script>
<script src="https://unpkg.com/pylonvue@1.0.0/umd/primevue.min.js"></script>
<script src="https://unpkg.com/@primeuix/themes@2.0.3/umd/aura.js"></script>
```

## Create an App

Add an application container and create a Vue app after loading the scripts above. Register the plugin and components before calling `app.mount('#app')`, as shown in the complete example below.

```html
<div id="app"></div>

<script>
    const app = Vue.createApp({});
</script>
```

## Plugin

Install the PylonVue [configuration plugin](/configuration) on the app before mounting it. The CDN bundle exposes it as `PrimeVue.Config`.

This minimal configuration uses unstyled mode. Replace it with the themed configuration in the next section for styled components; install the plugin only once.

```js
app.use(PrimeVue.Config, {
    unstyled: true
});
```

## Theming

For styled components, load one version 2 theme preset after PylonVue, then pass it to the plugin. The scripts above load Aura, available as `PrimeUIX.Themes.Aura`.

To use Lara, Nora or Material instead, replace `aura.js` in the theme script URL with `lara.js`, `nora.js` or `material.js`, and use the matching `PrimeUIX.Themes.Lara`, `PrimeUIX.Themes.Nora` or `PrimeUIX.Themes.Material` preset. Only one preset is needed.

```js
app.use(PrimeVue.Config, {
    theme: {
        preset: PrimeUIX.Themes.Aura
    }
});
```

## Example

Save this complete example as `index.html` and open it in a browser with an internet connection. It uses the published PylonVue 1.0.0 bundle with Vue 3.5.48 and the Aura 2.0.3 theme.

Register components from the `PrimeVue` global before mounting. The `p-` prefix and explicit closing tags work in browser-parsed HTML templates. This CDN build includes the full component library; use the [Vite setup](/vite) to bundle only the components you import.

```html
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>PylonVue with CDN</title>
    </head>
    <body>
        <script src="https://unpkg.com/vue@3.5.48/dist/vue.global.prod.js"></script>
        <script src="https://unpkg.com/pylonvue@1.0.0/umd/primevue.min.js"></script>
        <script src="https://unpkg.com/@primeuix/themes@2.0.3/umd/aura.js"></script>

        <div id="app">
            <p-datepicker v-model="date" date-format="dd-mm-yy" show-time hour-format="24"></p-datepicker>
            <p-button label="Clear date" @click="date = null"></p-button>
            <p>{{ date }}</p>
        </div>

        <script>
            const app = Vue.createApp({
                setup() {
                    const date = Vue.ref(null);
                    return { date };
                }
            });

            app.use(PrimeVue.Config, {
                theme: {
                    preset: PrimeUIX.Themes.Aura
                }
            });
            app.component('p-datepicker', PrimeVue.DatePicker);
            app.component('p-button', PrimeVue.Button);
            app.mount('#app');
        </script>
    </body>
</html>
```
