<template>
    <DocSectionText v-bind="$attrs">
        <p>This guide assumes an existing Laravel application with Vue 3 and Vite. PylonVue runs in the Vue frontend and does not require a Laravel-specific adapter or Composer package.</p>
        <p>Use a supported Node.js version: 22.18 or later in the 22.x line, 24.11 or later in the 24.x line, or 26 and later. Keep the PHP and Laravel requirements of your application.</p>
        <p>
            A Laravel Vue starter kit already configures Vue and Vite. If your app does not use Vue yet, install Vue 3 and the Vite Vue plugin, then add the plugin to your existing Vite configuration. See
            <a href="https://laravel.com/docs/vite#vue" target="_blank" rel="noopener noreferrer">Laravel's Vue integration guide</a>.
        </p>
    </DocSectionText>
    <DocSectionCode :code="code" hideToggleCode hideStackBlitz />
    <div class="doc-section-description">
        <p>
            For a plain Vue application, this minimal <i>vite.config.js</i> uses <i>resources/js/app.js</i> as its entry. Keep any other plugins, CSS entries and settings your application needs. Existing Inertia projects should keep their current
            Vite configuration, including the Inertia plugin if present.
        </p>
    </div>
    <DocSectionCode :code="code2" hideToggleCode hideStackBlitz importCode />
</template>

<script>
export default {
    data() {
        return {
            code: {
                basic: `
npm install vue@3
npm install --save-dev @vitejs/plugin-vue
`
            },
            code2: {
                basic: `
import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/js/app.js'],
            refresh: true
        }),
        vue({
            template: {
                transformAssetUrls: {
                    base: null,
                    includeAbsolute: false
                }
            }
        })
    ]
});
`
            }
        };
    }
};
</script>
