<template>
    <DocSectionText v-bind="$attrs">
        <p>Save this complete example as <i>index.html</i> and open it in a browser with an internet connection. It uses the published PylonVue 1.0.0 bundle with Vue 3.5.48 and the Aura 2.0.3 theme.</p>
        <p>
            Register components from the <i>PrimeVue</i> global before mounting. The <i>p-</i> prefix and explicit closing tags work in browser-parsed HTML templates. This CDN build includes the full component library; use the
            <NuxtLink to="/vite">Vite setup</NuxtLink> to bundle only the components you import.
        </p>
    </DocSectionText>
    <DocSectionCode :code="code" hideToggleCode hideStackBlitz />
</template>

<script>
export default {
    data() {
        return {
            code: {
                basic: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>PylonVue with CDN</title>
    </head>
    <body>
        <script src="https://unpkg.com/vue@3.5.48/dist/vue.global.prod.js"><\/script>
        <script src="https://unpkg.com/pylonvue@1.0.0/umd/primevue.min.js"><\/script>
        <script src="https://unpkg.com/@primeuix/themes@2.0.3/umd/aura.js"><\/script>

        <div id="app">
            <p-datepicker v-model="date" date-format="dd-mm-yy" show-time hour-format="24"></p-datepicker>
            <p-button label="Clear date" @click="date = null"></p-button>
            <p>{{ date }}</p>
        </div>

        <script>
            const app = Vue.createApp({
                setup() {
                    const date = Vue.ref(null);
                    return { date };
                }
            });

            app.use(PrimeVue.Config, {
                theme: {
                    preset: PrimeUIX.Themes.Aura
                }
            });
            app.component('p-datepicker', PrimeVue.DatePicker);
            app.component('p-button', PrimeVue.Button);
            app.mount('#app');
        <\/script>
    </body>
</html>
`
            }
        };
    }
};
</script>
