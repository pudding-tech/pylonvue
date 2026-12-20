<template>
    <DocSectionText v-bind="$attrs">
        <p>
            Use <i>ptOptions</i> to control how Pass Through sections and properties are combined. <i>mergeSections</i> includes sections from the shared configuration; <i>mergeProps</i> merges properties instead of replacing them. Their defaults are
            <i>true</i> and <i>false</i>, respectively.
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
    ptOptions: {
        mergeSections: true,
        mergeProps: false
    }
});
`
            }
        };
    }
};
</script>
