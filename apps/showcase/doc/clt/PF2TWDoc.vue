<template>
    <DocSectionText v-bind="$attrs">
        <p>Migrates files from PrimeFlex to Tailwind CSS.</p>
    </DocSectionText>
    <DocSectionCode :code="code" hideToggleCode hideStackBlitz />
</template>

<script>
export default {
    data() {
        return {
            code: {
                basic: `
prime pf2tw
`
            }
        };
    }
};
</script>
