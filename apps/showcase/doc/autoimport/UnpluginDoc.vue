<template>
    <DocSectionText v-bind="$attrs">
        <p>
            The <a href="https://github.com/unplugin/unplugin-vue-components" target="_blank" rel="noopener noreferrer">unplugin-vue-components</a> build plugin can import PylonVue components and directives using
            <i>@primevue/auto-import-resolver</i>.
        </p>
        <p>
            Use <i>PylonVueResolver</i> from <i>pylonvue/resolver</i> for a normal installation. It adapts PrimeVue's separately maintained resolver to generate <i>pylonvue/...</i> imports. Install the upstream resolver at version <i>4.5.5</i>. Alias
            installations can keep <i>PrimeVueResolver</i> from <i>@primevue/auto-import-resolver</i> without changing their existing configuration.
        </p>
    </DocSectionText>
    <DocSectionCode :code="code" hideToggleCode hideStackBlitz />
    <div class="doc-section-description">
        <p>Add the plugin and resolver to your existing <i>vite.config.js</i> or <i>vite.config.ts</i>, keeping any other plugins and options. <i>directives: true</i> also enables automatic directive imports, such as Tooltip.</p>
    </div>
    <DocSectionCode :code="code2" hideToggleCode hideStackBlitz importCode />
    <div class="doc-section-description">
        <p>Keep the PylonVue plugin and theme configuration in <i>src/main.js</i>. Component imports and global registrations are no longer needed for components used in templates.</p>
    </div>
    <DocSectionCode :code="code3" hideToggleCode hideStackBlitz importCode />
    <div class="doc-section-description">
        <p>For example, use the following <i>src/App.vue</i> without importing InputText, Button, or Tooltip. Vue APIs such as <i>ref</i> still need their normal imports. Run <i>npm run dev</i> and enter a name, then use Clear to empty it.</p>
    </div>
    <DocSectionCode :code="code4" hideToggleCode hideStackBlitz />
    <div class="doc-section-description">
        <p>
            The build plugin generates <i>src/components.d.ts</i> for editor and TypeScript support. Include that file in your TypeScript configuration if your existing include patterns do not already cover it. See the
            <a href="https://github.com/unplugin/unplugin-vue-components#configuration" target="_blank" rel="noopener noreferrer">plugin documentation</a> for options such as component directories and namespaces.
        </p>
    </div>
</template>

<script>
export default {
    data() {
        return {
            code: {
                basic: `
# Using npm
npm install --save-dev unplugin-vue-components @primevue/auto-import-resolver@4.5.5

# Using yarn
yarn add --dev unplugin-vue-components @primevue/auto-import-resolver@4.5.5

# Using pnpm
pnpm add -D unplugin-vue-components @primevue/auto-import-resolver@4.5.5
`
            },
            code2: {
                basic: `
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
`
            },
            code3: {
                basic: `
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
`
            },
            code4: {
                basic: `
<script setup>
import { ref } from 'vue';

const name = ref('');
<\/script>

<template>
    <InputText v-model="name" placeholder="Your name" />
    <Button v-tooltip="'Clear the input'" label="Clear" @click="name = ''" />
</template>
`
            }
        };
    }
};
</script>
