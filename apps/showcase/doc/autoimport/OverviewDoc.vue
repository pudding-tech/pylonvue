<template>
    <DocSectionText v-bind="$attrs">
        <p>PylonVue components can be imported and registered individually, as in this <i>src/main.js</i> example. Auto imports generate those component imports from your templates instead.</p>
        <p>
            This guide builds on the <NuxtLink to="/vite">Vite setup</NuxtLink>: install <i>pylonvue</i> and <i>@primeuix/themes@2</i> first. For an alias installation, your existing <i>PrimeVueResolver</i> configuration and
            <i>primevue/...</i> imports can stay unchanged. For Nuxt, use the <NuxtLink to="/nuxt#autoimport">module's built-in auto imports</NuxtLink>.
        </p>
    </DocSectionText>
    <DocSectionCode :code="code" hideToggleCode hideStackBlitz importCode />
</template>

<script>
export default {
    data() {
        return {
            code: {
                basic: `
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
`
            }
        };
    }
};
</script>
