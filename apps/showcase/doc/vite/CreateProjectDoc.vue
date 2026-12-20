<template>
    <DocSectionText v-bind="$attrs">
        <p>Use Node.js 22 (22.18 or later), Node.js 24 (24.11 or later), or Node.js 26 and later. These versions satisfy PylonVue's Node.js requirements.</p>
        <p>If you already have a Vue 3 project using Vite, continue with Download. Otherwise, create a project with the <a href="https://vite.dev/guide/" target="_blank" rel="noopener noreferrer">Vite scaffolding tool</a>.</p>
    </DocSectionText>
    <DocSectionCode :code="code" hideToggleCode hideStackBlitz />
    <div class="doc-section-description">
        <p>For TypeScript, use <i>--template vue-ts</i> instead. The setup below goes in <i>src/main.js</i>, or <i>src/main.ts</i> for TypeScript projects.</p>
    </div>
</template>

<script>
export default {
    data() {
        return {
            code: {
                basic: `
npm create vite@latest my-app -- --template vue
cd my-app
npm install
`
            }
        };
    }
};
</script>
