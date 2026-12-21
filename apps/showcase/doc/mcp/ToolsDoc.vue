<template>
    <DocSectionText v-bind="$attrs">
        <p>
            The available tools depend on the installed version of <i>@primevue/mcp</i>. See the <a href="https://www.npmjs.com/package/@primevue/mcp" target="_blank" rel="noopener noreferrer">upstream package documentation</a> for the current tool
            list and requirements.
        </p>
        <p>These tools return upstream PrimeVue documentation. They do not include PylonVue-specific changes or the documentation hosted on this site.</p>
    </DocSectionText>
</template>

<script>
export default {
    name: 'ToolsDoc'
};
</script>
