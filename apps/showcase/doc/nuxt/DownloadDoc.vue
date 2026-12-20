<template>
    <DocSectionText v-bind="$attrs">
        <p>Install <a href="https://www.npmjs.com/package/pylonvue" target="_blank" rel="noopener noreferrer">PylonVue</a>, the version 2 theme presets, and the upstream Nuxt module used by the <i>pylonvue/nuxt</i> adapter.</p>
        <p>The adapter directs the module's generated component, directive, service, and style imports to this PylonVue installation. The Nuxt configuration key remains <i>primevue</i>.</p>
        <p>The upstream <i>@primevue/nuxt-module</i> is maintained independently. Keep it pinned to <i>4.5.5</i>; compatibility with future upstream versions is not guaranteed. PylonVue and the module have independent version numbers.</p>
    </DocSectionText>
    <DocSectionCode :code="code" hideToggleCode hideStackBlitz />
    <div class="doc-section-description">
        <p>
            For an existing PrimeVue v4 application, you can instead install PylonVue with the <i>primevue</i> alias. Existing <i>primevue/...</i> imports, plugin configuration, and compatible PrimeVue auto-import or Nuxt setup can stay unchanged, so
            you do not need to rewrite your application.
        </p>
        <p>With an alias installation, keep your existing <i>@primevue/nuxt-module</i> entry and <i>primevue</i> options. The examples below show the normal installation using <i>pylonvue/nuxt</i>.</p>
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
npm install --save-dev --save-exact @primevue/nuxt-module@4.5.5

# Using yarn
yarn add pylonvue @primeuix/themes@2
yarn add --dev --exact @primevue/nuxt-module@4.5.5

# Using pnpm
pnpm add pylonvue @primeuix/themes@2
pnpm add -D -E @primevue/nuxt-module@4.5.5
`
            },
            code2: {
                basic: `
npm install primevue@npm:pylonvue@latest @primeuix/themes@2
npm install --save-dev --save-exact @primevue/nuxt-module@4.5.5
`
            }
        };
    }
};
</script>
