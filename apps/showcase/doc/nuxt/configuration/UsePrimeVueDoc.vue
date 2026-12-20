<template>
    <DocSectionText v-bind="$attrs">
        <p>The module installs the PylonVue plugin by default. The compatibility option is still named usePrimeVue. Set it to false only when registering the plugin yourself.</p>
    </DocSectionText>
    <DocSectionCode :code="code" importCode hideToggleCode hideStackBlitz />
</template>

<script>
export default {
    data() {
        return {
            code: {
                basic: `
primevue: {
    usePrimeVue: true
}
`
            }
        };
    }
};
</script>
