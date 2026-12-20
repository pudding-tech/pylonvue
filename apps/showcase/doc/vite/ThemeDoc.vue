<template>
    <DocSectionText v-bind="$attrs">
        <p>For styled components, use a preset such as Aura from <i>@primeuix/themes</i>. Replace the previous <i>src/main.js</i> example with the following configuration; register the plugin only once.</p>
        <p>If you are providing all component styles yourself, you can keep the unstyled setup instead. See <NuxtLink to="/theming/styled">styled mode</NuxtLink> and <NuxtLink to="/theming/unstyled">unstyled mode</NuxtLink> for more options.</p>
    </DocSectionText>
    <DocSectionCode :code="code" importCode hideToggleCode hideStackBlitz />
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
import App from './App.vue';
import './style.css';

const app = createApp(App);

app.use(PylonVue, {
    theme: {
        preset: Aura
    }
});
app.mount('#app');
`
            }
        };
    }
};
</script>
