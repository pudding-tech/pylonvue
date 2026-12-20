<template>
    <DocSectionText v-bind="$attrs">
        <p>Set <i>locale</i> in the plugin options to override the default component labels and date settings. The example below changes the accept and reject labels; other locale values keep their defaults.</p>
    </DocSectionText>
    <DocSectionCode :code="code" hideToggleCode hideStackBlitz importCode />
    <div class="doc-section-description">
        <p>
            The locale configuration is reactive. Call <i>usePrimeVue()</i> during component setup, then update the returned configuration in an event handler to change labels at runtime. The composable retains its original API name for
            compatibility.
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
app.use(PylonVue, {
    locale: {
        accept: 'Aceptar',
        reject: 'Rechazar'
    }
});
`
            },
            code2: {
                basic: `
<script setup>
import Button from 'pylonvue/button';
import { usePrimeVue } from 'pylonvue/config';

const pylonvue = usePrimeVue();

function changeToSpanish() {
    pylonvue.config.locale.accept = 'Aceptar';
    pylonvue.config.locale.reject = 'Rechazar';
}
<\/script>

<template>
    <Button label="Español" @click="changeToSpanish" />
</template>
`
            }
        };
    }
};
</script>
