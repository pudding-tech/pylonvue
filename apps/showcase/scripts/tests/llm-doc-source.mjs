import assert from 'node:assert/strict';
import path from 'node:path';
import test from 'node:test';
import { getDocExamples, getDocSections, readDocSource } from '../llm-doc-source.mjs';

test('keeps all displayed code blocks and decodes escaped example literals', () => {
    const source = [
        '<template><DocSectionCode :code="code1" /><DocSectionCode :code="code2" /><DocSectionCode :code="code1" /></template>',
        '<script>export default { data() { return {',
        'code1: { basic: `npm install pylonvue` },',
        'code2: { basic: `const greeting = \\`hello \\${name}\\`;` },',
        'unused: { basic: `not displayed` }',
        '}; } };</script>'
    ].join('\n');
    const examples = getDocExamples(source);

    assert.equal(examples.basic, 'npm install pylonvue\n\nconst greeting = `hello ${name}`;');
});

test('follows nested page sections in display order, leaving unused imports out', () => {
    const source = `<script>
import SetupDoc from '@/doc/vite/SetupDoc.vue';
import RemovedDoc from '@/doc/vite/RemovedDoc.vue';
export default { data() { return { docs: [
    { id: 'setup', label: 'Setup', description: 'Installation', children: [
        { id: 'download', label: 'Download', component: SetupDoc }
    ] },
    { id: 'finish', label: 'Finish', description: 'Ready' }
] }; } };</script>`;
    const showcase = path.resolve('showcase');
    const sections = getDocSections(source, path.join(showcase, 'pages/vite/index.vue'), showcase);

    assert.deepEqual(
        sections.map((section) => section.id),
        ['setup', 'download', 'finish']
    );
    assert.equal(sections[1].componentPath, path.join(showcase, 'doc/vite/SetupDoc.vue'));
    assert.equal(sections[0].description, 'Installation');
    assert.ok(!JSON.stringify(sections).includes('RemovedDoc'));
});

test('reads script setup constants without running component code', () => {
    const source = `<template><DocSectionCode :code="example" /></template>
<script setup>const ignored = throwIfExecuted(); const example = { basic: 'import Button from "pylonvue/button";' };</script>`;

    assert.equal(readDocSource(source).values.ignored, undefined);
    assert.equal(getDocExamples(source).basic, 'import Button from "pylonvue/button";');
});
