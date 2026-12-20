<template>
    <DocSectionText v-bind="$attrs">
        <p>Install <a href="https://www.npmjs.com/package/pylonvue" target="_blank" rel="noopener noreferrer">PylonVue from npm</a> in your project directory, together with the compatible version 2 theme presets.</p>
        <p>
            The package alias installs <i>pylonvue</i> under the name <i>primevue</i>. This preserves the <i>primevue/...</i> imports used by the library and documentation, and lets existing PrimeVue applications switch packages without rewriting
            their imports.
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
# Using npm
npm install primevue@npm:pylonvue@latest @primeuix/themes@2

# Using yarn
yarn add primevue@npm:pylonvue@latest @primeuix/themes@2

# Using pnpm
pnpm add primevue@npm:pylonvue@latest @primeuix/themes@2
`
            }
        };
    }
};
</script>
