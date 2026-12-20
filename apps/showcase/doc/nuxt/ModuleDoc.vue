<template>
    <DocSectionText v-bind="$attrs">
        <p>Add <i>@primevue/nuxt-module</i> to the modules array in <i>nuxt.config.ts</i>. The module installs the PylonVue plugin and integrates its components, directives, and server-rendered styles with Nuxt.</p>
        <p>Continue with Theme for styled components, or use the alternative Unstyled Mode configuration if you are supplying all component styles yourself.</p>
    </DocSectionText>
    <DocSectionCode :code="code" importCode hideToggleCode hideStackBlitz />
</template>

<script>
export default {
    data() {
        return {
            code: {
                basic: `
export default defineNuxtConfig({
    modules: ['@primevue/nuxt-module']
});
`
            }
        };
    }
};
</script>
