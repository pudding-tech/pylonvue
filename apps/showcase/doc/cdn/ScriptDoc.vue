<template>
    <DocSectionText v-bind="$attrs">
        <p>Use PylonVue directly in an HTML page with Vue 3 and a theme preset. No package manager or build step is needed. Load these scripts in this order, before your application code.</p>
        <p>
            This guide uses <a href="https://unpkg.com/" target="_blank" rel="noopener noreferrer">UNPKG</a> with exact versions for reproducible results. The published PylonVue bundle retains the filename <i>umd/primevue.min.js</i> and the global
            name <i>PrimeVue</i>; these are compatibility names, not a separate installation of PrimeVue.
        </p>
    </DocSectionText>
    <DocSectionCode :code="code" hideToggleCode hideStackBlitz />
</template>

<script>
export default {
    data() {
        return {
            code: {
                basic: `
<script src="https://unpkg.com/vue@3.5.48/dist/vue.global.prod.js"><\/script>
<script src="https://unpkg.com/pylonvue@1.0.0/umd/primevue.min.js"><\/script>
<script src="https://unpkg.com/@primeuix/themes@2.0.3/umd/aura.js"><\/script>
`
            }
        };
    }
};
</script>
