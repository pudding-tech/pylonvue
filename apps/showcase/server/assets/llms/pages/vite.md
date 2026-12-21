# Install PylonVue with Vite

Set up PylonVue in a Vue 3 application with Vite.

## Create a Project

Use Node.js 22 (22.18 or later), Node.js 24 (24.11 or later), or Node.js 26 and later. These versions satisfy PylonVue's Node.js requirements. If you already have a Vue 3 project using Vite, continue with Download. Otherwise, create a project with the [Vite scaffolding tool](https://vite.dev/guide/). For TypeScript, use --template vue-ts instead. The setup below goes in src/main.js , or src/main.ts for TypeScript projects.

```vue
npm create vite@latest my-app -- --template vue
cd my-app
npm install
```

## Download

Install [PylonVue from npm](https://www.npmjs.com/package/pylonvue), together with the compatible version 2 theme presets. For an existing PrimeVue v4 application, you can instead install PylonVue with the primevue alias. Existing primevue/... imports, plugin configuration, and compatible PrimeVue auto-import or Nuxt setup can stay unchanged, so you do not need to rewrite your application.

```vue
# Using npm
npm install pylonvue @primeuix/themes@2

# Using yarn
yarn add pylonvue @primeuix/themes@2

# Using pnpm
pnpm add pylonvue @primeuix/themes@2

npm install primevue@npm:pylonvue@latest @primeuix/themes@2
```

## Plugin

Register the PylonVue plugin in src/main.js before mounting your application. The plugin provides the shared [configuration](/configuration). A normal installation uses pylonvue/config . Alias installations keep primevue/config . This minimal setup uses unstyled mode; add a theme in the next step for styled components.

```vue
import { createApp } from 'vue';
import PylonVue from 'pylonvue/config';
import App from './App.vue';
import './style.css';

const app = createApp(App);

app.use(PylonVue, {
    unstyled: true
});
app.mount('#app');
```

## Theme

For styled components, use a preset such as Aura from @primeuix/themes . Replace the previous src/main.js example with the following configuration; register the plugin only once. If you are providing all component styles yourself, you can keep the unstyled setup instead. See [styled mode](/theming/styled) and [unstyled mode](/theming/unstyled) for more options.

```vue
import { createApp } from 'vue';
import PylonVue from 'pylonvue/config';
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

Import and register a component such as [Button](/button) before app.mount() . Here is the complete src/main.js setup with Aura and a globally registered Button. Replace the contents of src/App.vue with the component example shown above, then start Vite and open the URL it prints.

```vue
import { createApp } from 'vue';
import PylonVue from 'pylonvue/config';
import Aura from '@primeuix/themes/aura';
import Button from 'pylonvue/button';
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

npm run dev
```

<details>
<summary>Composition API Example</summary>

```vue
<template>
    <Button label="PylonVue is ready" />
</template>
```
</details>

## Next Steps

With PylonVue running, explore the components and configuration options available in this fork. [Browse components and directives](/components) [Global configuration](/configuration) [Auto imports with tree-shaking](/autoimport) [Customization of styles](/theming/styled) [Pass through attributes](/passthrough)
