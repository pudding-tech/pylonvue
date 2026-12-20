<template>
    <DocSectionText v-bind="$attrs">
        <p>Configures the global pass through import path.</p>
        <DocSectionCode :code="code1" importCode hideToggleCode hideStackBlitz />
        <p>In Nuxt 4, <i>app/passthrough/mycustompt.js</i> defines and exports the configuration.</p>
        <DocSectionCode :code="code2" importCode hideToggleCode hideStackBlitz />
    </DocSectionText>
</template>

<script>
export default {
    data() {
        return {
            code1: {
                basic: `
primevue: {
    importPT: { from: '@/passthrough/mycustompt.js' }
}
`
            },
            code2: {
                basic: `
const MyCustomPT = {

    button: {
        root: 'my-button',

    },

}

export default MyCustomPT;
`
            }
        };
    }
};
</script>
