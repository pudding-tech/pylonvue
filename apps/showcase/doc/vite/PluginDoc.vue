<template>
    <DocSectionText v-bind="$attrs">
        <p>Register the PylonVue plugin in <i>src/main.js</i> before mounting your application. The plugin provides the shared <NuxtLink to="/configuration">configuration</NuxtLink>.</p>
        <p>A normal installation uses <i>pylonvue/config</i>. Alias installations keep <i>primevue/config</i>. This minimal setup uses unstyled mode; add a theme in the next step for styled components.</p>
    </DocSectionText>
    <DocSectionCode :code="code" hideToggleCode importCode hideStackBlitz />
</template>

<script>
export default {
    data() {
        return {
            code: {
                basic: `
import { createApp } from 'vue';
import PylonVue from 'pylonvue/config';
import App from './App.vue';
import './style.css';

const app = createApp(App);

app.use(PylonVue, {
    unstyled: true
});
app.mount('#app');
`
            }
        };
    }
};
</script>
