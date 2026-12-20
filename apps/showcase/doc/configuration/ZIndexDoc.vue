<template>
    <DocSectionText v-bind="$attrs">
        <p>PylonVue manages overlay stacking automatically. Use <i>zIndex</i> to adjust the starting values for modal dialogs, overlays, menus, and tooltips, for example when your application has a fixed header. The values below are the defaults.</p>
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
    zIndex: {
        modal: 1100,   // Dialog, Drawer
        overlay: 1000, // Select, Popover
        menu: 1000,    // Overlay menus
        tooltip: 1100  // Tooltip
    }
});
`
            }
        };
    }
};
</script>
