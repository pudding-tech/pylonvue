# Install PylonVue with Vite

Set up PylonVue in a Vue 3 application with Vite.

## Create a Project

Use Node.js 22 (22.18 or later), Node.js 24 (24.11 or later), or Node.js 26 and later. Skip this step if you already have a Vue 3 project using Vite.

```sh
npm create vite@latest my-app -- --template vue
cd my-app
npm install
```

Use --template vue-ts for TypeScript, and src/main.ts instead of src/main.js.

## Download

Install [PylonVue](https://www.npmjs.com/package/pylonvue) using the primevue alias to preserve primevue/... imports. The theme package uses compatible version 2 presets.

```sh
# Using npm
npm install primevue@npm:pylonvue@latest @primeuix/themes@2

# Using yarn
yarn add primevue@npm:pylonvue@latest @primeuix/themes@2

# Using pnpm
pnpm add primevue@npm:pylonvue@latest @primeuix/themes@2
```

## Plugin

Register the plugin in src/main.js before mounting the app. This minimal configuration uses unstyled mode.

```js
import { createApp } from 'vue';
import PylonVue from 'primevue/config';
import App from './App.vue';
import './style.css';

const app = createApp(App);

app.use(PylonVue, {
    unstyled: true
});
app.mount('#app');
```

## Theme

For styled components, replace src/main.js with the Aura configuration below. Register the plugin only once.

```js
import { createApp } from 'vue';
import PylonVue from 'primevue/config';
import Aura from '@primeuix/themes/aura';
import App from './App.vue';
import './style.css';

const app = createApp(App);

app.use(PylonVue, {
    theme: {
        preset: Aura
    }
});
app.mount('#app');
```

## Verify

Register Button globally before app.mount(). The complete src/main.js is:

```js
import { createApp } from 'vue';
import PylonVue from 'primevue/config';
import Aura from '@primeuix/themes/aura';
import Button from 'primevue/button';
import App from './App.vue';
import './style.css';

const app = createApp(App);

app.use(PylonVue, {
    theme: {
        preset: Aura
    }
});
app.component('Button', Button);
app.mount('#app');
```

Replace src/App.vue with:

```vue
<template>
    <Button label="PylonVue is ready" />
</template>
```

Start Vite and open the URL it prints:

```sh
npm run dev
```

## Next Steps

- [Components](/components)
- [Global configuration](/configuration)
- [Auto imports](/autoimport)
- [Styled mode](/theming/styled)
- [Pass through attributes](/passthrough)
