<template>
    <DocSectionText v-bind="$attrs">
        <p>Import and register a component such as <NuxtLink to="/button">Button</NuxtLink> before <i>app.mount()</i>. Here is the complete <i>src/main.js</i> setup with Aura and a globally registered Button.</p>
    </DocSectionText>
    <div class="card flex justify-center">
        <Button label="PylonVue is ready" />
    </div>
    <DocSectionCode :code="code" importCode hideStackBlitz />
    <div class="doc-section-description">
        <p>Replace the contents of <i>src/App.vue</i> with the component example shown above, then start Vite and open the URL it prints.</p>
    </div>
    <DocSectionCode :code="runCode" hideToggleCode hideStackBlitz />
</template>

<script>
export default {
    data() {
        return {
            code: {
                basic: `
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
`,
                options: `
<template>
    <Button label="PylonVue is ready" />
</template>
`,
                composition: `
<template>
    <Button label="PylonVue is ready" />
</template>
`
            },
            runCode: {
                basic: `
npm run dev
`
            }
        };
    }
};
</script>
