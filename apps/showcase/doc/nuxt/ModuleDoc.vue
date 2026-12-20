<template>
    <DocSectionText v-bind="$attrs">
        <p>
            Add <i>pylonvue/nuxt</i> to the modules array in <i>nuxt.config.ts</i>. It wraps the installed upstream module and ensures its imports use PylonVue, including server-rendered styles. The module installs the plugin and integrates
            components and directives with Nuxt.
        </p>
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
    modules: ['pylonvue/nuxt']
});
`
            }
        };
    }
};
</script>
