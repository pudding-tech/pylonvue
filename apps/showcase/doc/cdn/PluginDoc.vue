<template>
    <DocSectionText v-bind="$attrs">
        <p>Install the PylonVue <NuxtLink to="/configuration">configuration plugin</NuxtLink> on the app before mounting it. The CDN bundle exposes it as <i>PrimeVue.Config</i>.</p>
        <p>This minimal configuration uses unstyled mode. Replace it with the themed configuration in the next section for styled components; install the plugin only once.</p>
    </DocSectionText>
    <DocSectionCode :code="code" hideToggleCode hideStackBlitz importCode />
</template>

<script>
export default {
    data() {
        return {
            code: {
                basic: `
app.use(PrimeVue.Config, {
    unstyled: true
});
`
            }
        };
    }
};
</script>
