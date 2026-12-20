<template>
    <DocSectionText v-bind="$attrs">
        <p>As an alternative to the themed setup above, enable unstyled mode when providing all component styles yourself. Use the following <i>nuxt.config.ts</i> configuration instead of the Theme example.</p>
        <p>See <NuxtLink to="/theming/unstyled">Unstyled mode</NuxtLink> for more information.</p>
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
    modules: ['@primevue/nuxt-module'],
    primevue: {
        options: {
            unstyled: true
        }
    }
});
`
            }
        };
    }
};
</script>
