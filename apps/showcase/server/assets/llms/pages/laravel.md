# Install PylonVue with Laravel

Setting up PylonVue in a Laravel project.

## Prerequisites

This guide assumes an existing Laravel application with Vue 3 and Vite. PylonVue runs in the Vue frontend and does not require a Laravel-specific adapter or Composer package.

Use a supported Node.js version: 22.18 or later in the 22.x line, 24.11 or later in the 24.x line, or 26 and later. Keep the PHP and Laravel requirements of your application.

A Laravel Vue starter kit already configures Vue and Vite. If your app does not use Vue yet, install Vue 3 and the Vite Vue plugin, then add the plugin to your existing Vite configuration. See
[Laravel's Vue integration guide](https://laravel.com/docs/vite#vue).

```sh
npm install vue@3
npm install --save-dev @vitejs/plugin-vue
```

For a plain Vue application, this minimal `vite.config.js` uses `resources/js/app.js` as its entry. Keep any other plugins, CSS entries and settings your application needs. Existing Inertia projects should keep their current
Vite configuration, including the Inertia plugin if present.

```js
import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/js/app.js'],
            refresh: true
        }),
        vue({
            template: {
                transformAssetUrls: {
                    base: null,
                    includeAbsolute: false
                }
            }
        })
    ]
});
```

## Download

Install [PylonVue from npm](https://www.npmjs.com/package/pylonvue), together with the compatible version 2 theme presets.

```sh
# Using npm
npm install pylonvue @primeuix/themes@2

# Using yarn
yarn add pylonvue @primeuix/themes@2

# Using pnpm
pnpm add pylonvue @primeuix/themes@2
```

For an existing PrimeVue v4 application, you can instead install PylonVue with the `primevue` alias. Existing `primevue/...` imports, plugin configuration, and compatible PrimeVue auto-import or Nuxt setup can stay unchanged, so you do not need to rewrite your application.

```sh
npm install primevue@npm:pylonvue@latest @primeuix/themes@2
```

## Plugin and Theme

Create `resources/js/pylonvue.js` to register the plugin, the Aura theme and a [Button](/button) component. A normal installation uses `pylonvue/...` imports. Alias installations keep their existing `primevue/...` imports.

Call this helper once on your Vue app before mounting it, using either the plain Vue or Inertia setup below. Other components can be registered here or imported locally in Vue single-file components.

```js
import PylonVue from 'pylonvue/config';
import Aura from '@primeuix/themes/aura';
import Button from 'pylonvue/button';

export function configurePylonVue(app) {
    app.use(PylonVue, {
        theme: {
            preset: Aura
        }
    });
    app.component('Button', Button);
}
```

## Vue with Blade

For an application without Inertia, configure the Vue app in `resources/js/app.js`. Keep any existing bootstrap imports and global styles your app needs. Create `resources/js/App.vue` using the example in the Verify section.

If you use Inertia, skip this section and use the next one instead.

```js
import './bootstrap';
import { createApp } from 'vue';
import App from './App.vue';
import { configurePylonVue } from './pylonvue';

const app = createApp(App);
configurePylonVue(app);
app.mount('#app');
```

In the Blade view served by your Laravel route, load the Vite entry and add the matching mount element. Keep any existing CSS entries in your `@vite` directive. Components belong in `App.vue`, rather than directly in the Blade
template.

```js
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>PylonVue with Laravel</title>
        @vite('resources/js/app.js')
    </head>
    <body>
        <div id="app"></div>
    </body>
</html>
```

## Inertia

In an existing Laravel Vue starter kit or Inertia application, configure the app that Inertia creates. Keep its routing, page resolver, existing plugins and mount process.

With Inertia 3's automatic app setup, add the helper to `withApp` in your existing `resources/js/app.ts` or `app.js`. If that callback already exists, add the helper call to it. See
[Inertia's app customization guide](https://inertiajs.com/client-side-setup#customizing-the-app).

```js
import { createInertiaApp } from '@inertiajs/vue3';
import { configurePylonVue } from './pylonvue';

createInertiaApp({
    // Keep your existing options, such as title, layout and progress.
    withApp(app) {
        configurePylonVue(app);
    }
});
```

For Inertia 2 or a manual `setup` callback, call the helper on the existing Vue app before `mount`, as in this example. Keep your own resolver, page directory and other options.

```js
import { createInertiaApp } from '@inertiajs/vue3';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createApp, h } from 'vue';
import { configurePylonVue } from './pylonvue';

createInertiaApp({
    resolve: (name) => resolvePageComponent('./Pages/' + name + '.vue', import.meta.glob('./Pages/**/*.vue')),
    setup({ el, App, props, plugin }) {
        const app = createApp({ render: () => h(App, props) });
        app.use(plugin);
        configurePylonVue(app);
        app.mount(el);
    }
});
```

If your app has a separate SSR entry, apply the helper to that app as well. Inertia 3 automatic setup calls withApp for both client and server rendering. Keep the SSR app factory and hydration setup provided by Inertia.

```js
configurePylonVue(app);
```

## Verify

For plain Vue, put this component in `resources/js/App.vue`. For Inertia, add the button to an existing page component. The Button is registered by the shared helper.

```vue
<template>
    <Button label="PylonVue is ready" />
</template>
```

Run Vite alongside your usual Laravel development server, then open the Laravel application URL to see the styled button. Vite serves assets; opening its port alone does not serve your Laravel page. Use the build command for production
assets.

```js
# Development assets
npm run dev

# Production assets
npm run build
```

## Next Steps

With PylonVue running, explore the components and configuration options available in this fork.

- [Browse components and directives](/components)

- [Global configuration](/configuration)

- [Auto imports with tree-shaking](/autoimport)

- [Customization of styles](/theming/styled)

- [Pass through attributes](/passthrough)
