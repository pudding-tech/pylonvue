<template>
    <DocSectionText v-bind="$attrs" />
    <DocSectionCode :code="code" hideToggleCode importCode hideStackBlitz />
</template>

<script>
export default {
    data() {
        return {
            code: {
                basic: `
import Terminal from 'pylonvue/terminal';
import TerminalService from 'pylonvue/terminalservice'
`
            }
        };
    }
};
</script>
