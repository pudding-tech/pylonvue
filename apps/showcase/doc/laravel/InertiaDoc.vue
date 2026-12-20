<template>
    <DocSectionText v-bind="$attrs">
        <p>In an existing Laravel Vue starter kit or Inertia application, configure the app that Inertia creates. Keep its routing, page resolver, existing plugins and mount process.</p>
        <p>
            With Inertia 3's automatic app setup, add the helper to <i>withApp</i> in your existing <i>resources/js/app.ts</i> or <i>app.js</i>. If that callback already exists, add the helper call to it. See
            <a href="https://inertiajs.com/client-side-setup#customizing-the-app" target="_blank" rel="noopener noreferrer">Inertia's app customization guide</a>.
        </p>
    </DocSectionText>
    <DocSectionCode :code="code" hideToggleCode hideStackBlitz importCode />
    <div class="doc-section-description">
        <p>For Inertia 2 or a manual <i>setup</i> callback, call the helper on the existing Vue app before <i>mount</i>, as in this example. Keep your own resolver, page directory and other options.</p>
    </div>
    <DocSectionCode :code="code2" hideToggleCode hideStackBlitz importCode />
    <div class="doc-section-description">
        <p>If your app has a separate SSR entry, apply the helper to that app as well. Inertia 3 automatic setup calls withApp for both client and server rendering. Keep the SSR app factory and hydration setup provided by Inertia.</p>
    </div>
    <DocSectionCode :code="code3" hideToggleCode hideStackBlitz importCode />
</template>

<script>
export default {
    data() {
        return {
            code: {
                basic: `
import { createInertiaApp } from '@inertiajs/vue3';
import { configurePylonVue } from './pylonvue';

createInertiaApp({
    // Keep your existing options, such as title, layout and progress.
    withApp(app) {
        configurePylonVue(app);
    }
});
`
            },
            code2: {
                basic: `
import { createInertiaApp } from '@inertiajs/vue3';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createApp, h } from 'vue';
import { configurePylonVue } from './pylonvue';

createInertiaApp({
    resolve: (name) => resolvePageComponent(
        './Pages/' + name + '.vue',
        import.meta.glob('./Pages/**/*.vue')
    ),
    setup({ el, App, props, plugin }) {
        const app = createApp({ render: () => h(App, props) });
        app.use(plugin);
        configurePylonVue(app);
        app.mount(el);
    }
});
`
            },
            code3: {
                basic: `
configurePylonVue(app);
`
            }
        };
    }
};
</script>
