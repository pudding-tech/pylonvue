<template>
    <DocSectionText v-bind="$attrs">
        <p>Create <i>resources/js/pylonvue.js</i> to register the plugin, the Aura theme and a <NuxtLink to="/button">Button</NuxtLink> component. The import paths remain <i>primevue/...</i> because of the package alias.</p>
        <p>Call this helper once on your Vue app before mounting it, using either the plain Vue or Inertia setup below. Other components can be registered here or imported locally in Vue single-file components.</p>
    </DocSectionText>
    <DocSectionCode :code="code" hideToggleCode hideStackBlitz importCode />
</template>

<script>
export default {
    data() {
        return {
            code: {
                basic: `
import PylonVue from 'primevue/config';
import Aura from '@primeuix/themes/aura';
import Button from 'primevue/button';

export function configurePylonVue(app) {
    app.use(PylonVue, {
        theme: {
            preset: Aura
        }
    });
    app.component('Button', Button);
}
`
            }
        };
    }
};
</script>
