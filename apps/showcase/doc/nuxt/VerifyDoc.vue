<template>
    <DocSectionText v-bind="$attrs">
        <p>The module makes PylonVue components available automatically. Replace <i>app/app.vue</i> with the following example; no component import or separate Nuxt plugin is needed.</p>
    </DocSectionText>
    <div class="card flex justify-center">
        <Button label="PylonVue is ready" />
    </div>
    <DocSectionCode :code="code" hideToggleCode hideStackBlitz />
    <div class="doc-section-description">
        <p>Start Nuxt and open the URL it prints.</p>
    </div>
    <DocSectionCode :code="runCode" hideToggleCode hideStackBlitz />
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
            runCode: {
                basic: `
npm run dev
`
            }
        };
    }
};
</script>
