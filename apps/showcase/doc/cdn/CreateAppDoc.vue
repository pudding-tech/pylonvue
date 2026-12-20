<template>
    <DocSectionText v-bind="$attrs">
        <p>Add an application container and create a Vue app after loading the scripts above. Register the plugin and components before calling <i>app.mount('#app')</i>, as shown in the complete example below.</p>
    </DocSectionText>
    <DocSectionCode :code="code" hideToggleCode hideStackBlitz />
</template>

<script>
export default {
    data() {
        return {
            code: {
                basic: `
<div id="app"></div>

<script>
    const app = Vue.createApp({});
<\/script>
`
            }
        };
    }
};
</script>
