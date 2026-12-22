import assert from 'node:assert/strict';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { ESLint } from 'eslint';

const eslint = new ESLint({ cwd: fileURLToPath(new URL('../..', import.meta.url)) });

test('Vue files receive JavaScript checks and Vue block checks', async () => {
    const [result] = await eslint.lintText('<script>export default { mounted() { missingValue(); } };</script>\n<template><div /></template>', {
        filePath: 'packages/primevue/src/button/LintFixture.vue'
    });

    assert.equal(result.fatalErrorCount, 0);
    assert.ok(result.messages.some((message) => message.ruleId === 'no-undef'));
    assert.ok(result.messages.some((message) => message.ruleId === 'vue/block-order'));
});

test('TypeScript files parse annotations without treating types as undefined variables', async () => {
    const [result] = await eslint.lintText('export const value: number = 1;', {
        filePath: 'packages/auto-import-resolver/lint-fixture.ts'
    });

    assert.equal(result.fatalErrorCount, 0);
    assert.equal(result.errorCount, 0);
});

test('Vue TypeScript blocks recognize DOM type names', async () => {
    const [result] = await eslint.lintText('<template><div /></template>\n<script lang="ts">export default { methods: { scroll(behavior: ScrollBehavior) { window.scrollTo({ behavior }); } } };</script>', {
        filePath: 'apps/showcase/components/LintFixture.vue'
    });

    assert.equal(result.fatalErrorCount, 0);
    assert.ok(!result.messages.some((message) => message.ruleId === 'no-undef'));
});

test('Nuxt auto-imports are recognized in applications and remain undefined in library components', async () => {
    const source = '<template><div /></template>\n<script setup>useHead({ title: "Example" });\nref(0);</script>';
    const [app] = await eslint.lintText(source, { filePath: 'apps/showcase/pages/lint-fixture.vue' });
    const [library] = await eslint.lintText(source, { filePath: 'packages/primevue/src/button/LintFixture.vue' });

    assert.equal(app.fatalErrorCount, 0);
    assert.ok(!app.messages.some((message) => message.ruleId === 'no-undef'));
    assert.ok(library.messages.some((message) => message.ruleId === 'no-undef'));
});

test('embedded documentation examples preserve required closing-script escapes', async () => {
    const source = String.raw`<template><div /></template>
<script>
export default {
    data() {
        return { example: '<\/script>' };
    }
};
</script>`;
    const [documentation] = await eslint.lintText(source, { filePath: 'apps/showcase/doc/button/LintFixture.vue' });
    const [javascript] = await eslint.lintText(String.raw`export const example = '\/';`, { filePath: 'scripts/lint-fixture.mjs' });

    assert.equal(documentation.fatalErrorCount, 0);
    assert.ok(!documentation.messages.some((message) => message.ruleId === 'no-useless-escape'));
    assert.ok(javascript.messages.some((message) => message.ruleId === 'no-useless-escape'));
});

test('generated files and dependency directories remain excluded', async () => {
    for (const file of ['packages/primevue/dist/index.js', 'apps/showcase/.nuxt/app.js', 'node_modules/example/index.js', '.cache/example.js']) {
        assert.equal(await eslint.isPathIgnored(file), true, file);
    }
});
