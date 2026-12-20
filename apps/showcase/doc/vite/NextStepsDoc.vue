<template>
    <DocSectionText v-bind="$attrs">
        <p>With PylonVue running, explore the components and configuration options available in this fork.</p>
        <ul class="leading-relaxed">
            <li><NuxtLink to="/components" class="doc-link">Browse components and directives</NuxtLink></li>
            <li><NuxtLink to="/configuration" class="doc-link">Global configuration</NuxtLink></li>
            <li><NuxtLink to="/autoimport" class="doc-link">Auto imports with tree-shaking</NuxtLink></li>
            <li><NuxtLink to="/theming/styled" class="doc-link">Customization of styles</NuxtLink></li>
            <li><NuxtLink to="/passthrough" class="doc-link">Pass through attributes</NuxtLink></li>
        </ul>
    </DocSectionText>
</template>
