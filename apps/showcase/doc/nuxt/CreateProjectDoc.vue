<template>
    <DocSectionText v-bind="$attrs">
        <p>Use Node.js 22 (22.18 or later), Node.js 24 (24.11 or later), or Node.js 26 and later. These versions satisfy PylonVue's Node.js requirements.</p>
        <p>
            If you already have a Nuxt project, continue with Download. Otherwise, create a project with the <a href="https://nuxt.com/docs/4.x/getting-started/installation" target="_blank" rel="noopener noreferrer">Nuxt installer</a> and follow its
            prompts to install dependencies.
        </p>
    </DocSectionText>
    <DocSectionCode :code="code" hideToggleCode hideStackBlitz />
    <div class="doc-section-description">
        <p>The examples below use Nuxt 4's <i>app/</i> directory. In a Nuxt 3 project with the classic directory structure, use the root <i>app.vue</i> instead of <i>app/app.vue</i>.</p>
    </div>
</template>

<script>
export default {
    data() {
        return {
            code: {
                basic: `
npm create nuxt@latest my-app
cd my-app
`
            }
        };
    }
};
</script>
