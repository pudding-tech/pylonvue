<template>
    <DocSectionText v-bind="$attrs">
        <p>Styled mode uses design tokens and theme presets from <i>@primeuix/themes@2</i>. Configure the preset and its options in the plugin registration. See <NuxtLink to="/theming/styled">styled mode</NuxtLink> for details.</p>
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
    theme: {
        preset: Aura,
        options: {
            prefix: 'p',
            darkModeSelector: 'system',
            cssLayer: false
        }
    }
});
`
            }
        };
    }
};
</script>
