<template>
    <DocSectionText v-bind="$attrs">
        <p>Install <a href="https://www.npmjs.com/package/pylonvue" target="_blank" rel="noopener noreferrer">PylonVue</a> using the <i>primevue</i> package alias, together with the compatible version 2 theme presets.</p>
        <p>
            This Nuxt integration currently relies on PrimeVue's separate <i>@primevue/nuxt-module</i>, which is maintained independently of PylonVue. Use version <i>4.5.5</i>; PylonVue has independent version numbers, so its version does not need to
            match the module's.
        </p>
        <p>
            <strong>Compatibility:</strong> This setup has been verified with PylonVue <i>1.0.0</i>, Nuxt <i>4.7.1</i>, and <i>@primevue/nuxt-module 4.5.5</i>. Compatibility with future versions of PylonVue, Nuxt, or the upstream module is not
            guaranteed. Keep the module pinned to the tested version and check compatibility before upgrading.
        </p>
        <p>The package alias preserves <i>primevue/...</i> imports while loading PylonVue in your application. Keep the module name and its <i>primevue</i> configuration key unchanged.</p>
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
npm install --save-dev --save-exact @primevue/nuxt-module@4.5.5

# Using yarn
yarn add primevue@npm:pylonvue@latest @primeuix/themes@2
yarn add --dev --exact @primevue/nuxt-module@4.5.5

# Using pnpm
pnpm add primevue@npm:pylonvue@latest @primeuix/themes@2
pnpm add -D -E @primevue/nuxt-module@4.5.5
`
            }
        };
    }
};
</script>
