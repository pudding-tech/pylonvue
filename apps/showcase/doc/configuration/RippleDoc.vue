<template>
    <DocSectionText v-bind="$attrs">
        <p>Ripple is an optional press animation for supported components, such as buttons. It is disabled by default. Enable it with the <i>ripple</i> option in your PylonVue configuration.</p>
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
    ripple: true
});
`
            }
        };
    }
};
</script>
