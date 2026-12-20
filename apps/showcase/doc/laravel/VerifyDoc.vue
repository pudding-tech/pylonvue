<template>
    <DocSectionText v-bind="$attrs">
        <p>For plain Vue, put this component in <i>resources/js/App.vue</i>. For Inertia, add the button to an existing page component. The Button is registered by the shared helper.</p>
    </DocSectionText>
    <DocSectionCode :code="code" hideToggleCode hideStackBlitz />
    <div class="doc-section-description">
        <p>
            Run Vite alongside your usual Laravel development server, then open the Laravel application URL to see the styled button. Vite serves assets; opening its port alone does not serve your Laravel page. Use the build command for production
            assets.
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
<template>
    <Button label="PylonVue is ready" />
</template>
`
            },
            code2: {
                basic: `
# Development assets
npm run dev

# Production assets
npm run build
`
            }
        };
    }
};
</script>
