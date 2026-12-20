<template>
    <DocSectionText v-bind="$attrs">
        <p>For an application without Inertia, configure the Vue app in <i>resources/js/app.js</i>. Keep any existing bootstrap imports and global styles your app needs. Create <i>resources/js/App.vue</i> using the example in the Verify section.</p>
        <p>If you use Inertia, skip this section and use the next one instead.</p>
    </DocSectionText>
    <DocSectionCode :code="code" hideToggleCode hideStackBlitz importCode />
    <div class="doc-section-description">
        <p>
            In the Blade view served by your Laravel route, load the Vite entry and add the matching mount element. Keep any existing CSS entries in your <i>@vite</i> directive. Components belong in <i>App.vue</i>, rather than directly in the Blade
            template.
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
import './bootstrap';
import { createApp } from 'vue';
import App from './App.vue';
import { configurePylonVue } from './pylonvue';

const app = createApp(App);
configurePylonVue(app);
app.mount('#app');
`
            },
            code2: {
                basic: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>PylonVue with Laravel</title>
        @vite('resources/js/app.js')
    </head>
    <body>
        <div id="app"></div>
    </body>
</html>
`
            }
        };
    }
};
</script>
