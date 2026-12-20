<template>
    <DocSectionText v-bind="$attrs">
        <p>Use <i>pt</i> to share <NuxtLink to="/passthrough">Pass Through properties</NuxtLink> across all instances of a component. This example adds a data attribute to every Slider handle.</p>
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
    pt: {
        slider: {
            handle: { 'data-testid': 'slider-handle' }
        }
    }
});
`
            }
        };
    }
};
</script>
