<template>
    <DocSectionText v-bind="$attrs">
        <p>For styled components, configure a preset such as Aura from <i>@primeuix/themes</i>. Replace the previous <i>nuxt.config.ts</i> example with this configuration.</p>
    </DocSectionText>
    <DocSectionCode :code="code" importCode hideToggleCode hideStackBlitz />
</template>

<script>
export default {
    data() {
        return {
            code: {
                basic: `
import Aura from '@primeuix/themes/aura';

export default defineNuxtConfig({
    modules: ['@primevue/nuxt-module'],
    primevue: {
        options: {
            theme: {
                preset: Aura
            }
        }
    }
});
`
            }
        };
    }
};
</script>
