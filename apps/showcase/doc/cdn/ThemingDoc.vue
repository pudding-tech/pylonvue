<template>
    <DocSectionText v-bind="$attrs">
        <p>For styled components, load one version 2 theme preset after PylonVue, then pass it to the plugin. The scripts above load Aura, available as <i>PrimeUIX.Themes.Aura</i>.</p>
        <p>
            To use Lara, Nora or Material instead, replace <i>aura.js</i> in the theme script URL with <i>lara.js</i>, <i>nora.js</i> or <i>material.js</i>, and use the matching <i>PrimeUIX.Themes.Lara</i>, <i>PrimeUIX.Themes.Nora</i> or
            <i>PrimeUIX.Themes.Material</i> preset. Only one preset is needed.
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
app.use(PrimeVue.Config, {
    theme: {
        preset: PrimeUIX.Themes.Aura
    }
});
`
            }
        };
    }
};
</script>
