<template>
    <DocSectionText v-bind="$attrs">
        <p>
            <a href="https://modelcontextprotocol.io/" target="_blank" rel="noopener noreferrer">Model Context Protocol (MCP)</a> is an open standard that enables AI models to connect with external <i>tools</i> and <i>data sources</i>. The upstream
            PrimeVue MCP server provides AI assistants with access to PrimeVue documentation:
        </p>
        <p>
            The <i>@primevue/mcp</i> package is maintained by PrimeTek. It uses its own bundled PrimeVue documentation and does not read this showcase or your installed PylonVue package. Its examples may describe a different PrimeVue version, use
            <i>primevue/...</i> imports, and omit PylonVue additions such as <i>DatePicker.defaultTime</i>. Check examples against the PylonVue documentation before using them.
        </p>
        <p>For PylonVue-specific information, give your assistant the <NuxtLink to="/llms" class="doc-link">LLM documentation files</NuxtLink> from this site.</p>
        <ul class="leading-loose list-disc ml-6">
            <li>Component documentation including <i>props</i>, <i>events</i>, <i>slots</i>, and <i>methods</i></li>
            <li>Theming and styling with <i>Pass Through</i> and <i>design tokens</i></li>
            <li>Code examples and usage patterns</li>
            <li>Accessibility information</li>
            <li>Installation and configuration guides</li>
        </ul>
    </DocSectionText>
</template>

<script>
export default {
    name: 'IntroductionDoc'
};
</script>
