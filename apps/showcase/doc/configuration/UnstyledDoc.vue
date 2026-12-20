<template>
    <DocSectionText v-bind="$attrs">
        <p>
            Enable <i>unstyled</i> to provide your own component styles, for example with Tailwind CSS or Bootstrap. Use this as an alternative to the theme preset configuration. See <NuxtLink to="/theming/unstyled">unstyled mode</NuxtLink> for more
            information.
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
app.use(PylonVue, {
    unstyled: true
});
`
            }
        };
    }
};
</script>
