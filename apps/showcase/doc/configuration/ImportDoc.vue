<template>
    <DocSectionText v-bind="$attrs">
        <p>Import the PylonVue plugin from <i>pylonvue/config</i> and register it before mounting your Vue app. The example below uses the Aura theme.</p>
        <p>
            Install <i>pylonvue</i> and <i>@primeuix/themes@2</i>, as described in the <NuxtLink to="/vite">Vite installation guide</NuxtLink>. Existing applications can use the <i>primevue@npm:pylonvue@latest</i> alias to preserve their
            <i>primevue/...</i> imports and configuration.
        </p>
        <p>
            Each section below shows individual configuration options. Merge the options you need into the same plugin registration; call <i>app.use(PylonVue, options)</i> only once. In Nuxt, put these options under <i>primevue.options</i> instead,
            as shown in the <NuxtLink to="/nuxt">Nuxt guide</NuxtLink>.
        </p>
        <p>
            Use <i>usePylonVue()</i> from <i>pylonvue/config</i> to access reactive configuration during setup, or <i>this.$pylonvue</i> in the Options API. The original <i>usePrimeVue()</i> and <i>$primevue</i> names remain available and share the
            same configuration.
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
import App from './App.vue';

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
