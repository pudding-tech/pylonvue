<template>
    <DocSectionText v-bind="$attrs">
        <p>Install <a href="https://www.npmjs.com/package/pylonvue" target="_blank" rel="noopener noreferrer">PylonVue from npm</a>, together with the compatible version 2 theme presets.</p>
    </DocSectionText>
    <DocSectionCode :code="code" hideToggleCode hideStackBlitz />
    <div class="doc-section-description">
        <p>
            For an existing PrimeVue v4 application, you can instead install PylonVue with the <i>primevue</i> alias. Existing <i>primevue/...</i> imports, plugin configuration, and compatible PrimeVue auto-import or Nuxt setup can stay unchanged, so
            you do not need to rewrite your application.
        </p>
    </div>
    <DocSectionCode :code="code2" hideToggleCode hideStackBlitz />
</template>

<script>
export default {
    data() {
        return {
            code: {
                basic: `
# Using npm
npm install pylonvue @primeuix/themes@2

# Using yarn
yarn add pylonvue @primeuix/themes@2

# Using pnpm
pnpm add pylonvue @primeuix/themes@2
`
            },
            code2: {
                basic: `
npm install primevue@npm:pylonvue@latest @primeuix/themes@2
`
            }
        };
    }
};
</script>
