<template>
    <DocSectionText v-bind="$attrs">
        <p>The module enables automatic component and directive imports by default. Set <i>autoImport</i> to <i>false</i> for explicit registration, using the <i>components</i> and <i>directives</i> include/exclude options below.</p>
        <DocSectionCode :code="code1" hideToggleCode importCode hideStackBlitz />
        <p>Use the <i>prefix</i> option to customize component and directive names.</p>
        <DocSectionCode :code="code2" hideToggleCode importCode hideStackBlitz />
    </DocSectionText>
</template>

<script>
export default {
    data() {
        return {
            code1: {
                basic: `
primevue: {
    autoImport: true
}
`
            },
            code2: {
                basic: `
primevue: {
    autoImport: false,
    components: {
        prefix: 'Pylon',
        include: ['Button']
    },
    directives: {
        prefix: 'p',
        include: ['Ripple', 'Tooltip']
    }
}
`
            }
        };
    }
};
</script>
