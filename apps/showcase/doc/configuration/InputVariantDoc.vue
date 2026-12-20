<template>
    <DocSectionText v-bind="$attrs">
        <p>Inputs use the outlined style by default. Set <i>inputVariant</i> to <i>filled</i> to give inputs a filled background throughout the application, including inputs inside teleported overlays such as Dialog.</p>
        <p>Set the <i>variant</i> prop on an individual input to override this default.</p>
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
    inputVariant: 'filled'
});
`
            }
        };
    }
};
</script>
