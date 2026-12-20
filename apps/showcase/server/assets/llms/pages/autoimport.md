# Auto Import

On-demand PylonVue components with auto imports and tree-shaking.

## Overview

PylonVue components can be imported and registered individually, as in this `src/main.js` example. Auto imports generate those component imports from your templates instead.

This guide builds on the [Vite setup](/vite): install `pylonvue` and `@primeuix/themes@2` first. For an alias installation, your existing `PrimeVueResolver` configuration and `primevue/...` imports can stay unchanged. For
Nuxt, use the [module's built-in auto imports](/nuxt#autoimport).

```js
import { createApp } from 'vue';
import PylonVue from 'pylonvue/config';
import Aura from '@primeuix/themes/aura';
import InputText from 'pylonvue/inputtext';
import Button from 'pylonvue/button';
import App from './App.vue';

const app = createApp(App);

app.use(PylonVue, {
    theme: {
        preset: Aura
    }
});

app.component('InputText', InputText);
app.component('Button', Button);
app.mount('#app');
```

## Unplugin

The [unplugin-vue-components](https://github.com/unplugin/unplugin-vue-components) build plugin can import PylonVue components and directives using
`@primevue/auto-import-resolver`.

Use `PylonVueResolver` from `pylonvue/resolver` for a normal installation. It adapts PrimeVue's separately maintained resolver to generate `pylonvue/...` imports. Install the upstream resolver at version `4.5.5`. Alias installations can keep `PrimeVueResolver` from `@primevue/auto-import-resolver` without changing their existing configuration.

```sh
# Using npm
npm install --save-dev unplugin-vue-components @primevue/auto-import-resolver@4.5.5

# Using yarn
yarn add --dev unplugin-vue-components @primevue/auto-import-resolver@4.5.5

# Using pnpm
pnpm add -D unplugin-vue-components @primevue/auto-import-resolver@4.5.5
```

Add the plugin and resolver to your existing `vite.config.js` or `vite.config.ts`, keeping any other plugins and options. `directives: true` also enables automatic directive imports, such as Tooltip.

```js
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import Components from 'unplugin-vue-components/vite';
import { PylonVueResolver } from 'pylonvue/resolver';

export default defineConfig({
    plugins: [
        vue(),
        Components({
            resolvers: [PylonVueResolver()],
            directives: true,
            dts: 'src/components.d.ts'
        })
    ]
});
```

Keep the PylonVue plugin and theme configuration in `src/main.js`. Component imports and global registrations are no longer needed for components used in templates.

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

For example, use the following `src/App.vue` without importing InputText, Button, or Tooltip. Vue APIs such as `ref` still need their normal imports. Run `npm run dev` and enter a name, then use Clear to empty it.

```vue
<script setup>
import { ref } from 'vue';

const name = ref('');
</script>

<template>
    <InputText v-model="name" placeholder="Your name" />
    <Button v-tooltip="'Clear the input'" label="Clear" @click="name = ''" />
</template>
```

The build plugin generates `src/components.d.ts` for editor and TypeScript support. Include that file in your TypeScript configuration if your existing include patterns do not already cover it. See the
[plugin documentation](https://github.com/unplugin/unplugin-vue-components#configuration) for options such as component directories and namespaces.
