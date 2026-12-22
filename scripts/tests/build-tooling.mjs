import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import path from 'node:path';
import test from 'node:test';
import { pathToFileURL } from 'node:url';
import { babel } from '@rollup/plugin-babel';
import { rollup, VERSION } from 'rollup';
import vue from 'rollup-plugin-vue';
import { BABEL_PLUGIN_OPTIONS } from '../babel-options.mjs';

async function compile(source, extension) {
    const entry = path.resolve(`scripts/tests/virtual-fixture.${extension}`).replaceAll('\\', '/');
    const bundle = await rollup({
        input: entry,
        external: ['vue'],
        plugins: [
            {
                name: 'virtual-build-fixture',
                resolveId(id) {
                    return id === entry ? entry : null;
                },
                load(id) {
                    return id === entry ? source : null;
                }
            },
            ...(extension === 'vue' ? [vue()] : []),
            babel(BABEL_PLUGIN_OPTIONS)
        ]
    });

    try {
        const { output } = await bundle.generate({ format: 'es', sourcemap: true });

        return output[0];
    } finally {
        await bundle.close();
    }
}

test('the Rollup Babel plugin resolves Babel 8 alongside Rollup 5', async () => {
    const pluginRequire = createRequire(import.meta.resolve('@rollup/plugin-babel'));
    const core = await import(pathToFileURL(pluginRequire.resolve('@babel/core')).href);

    assert.match(VERSION, /^5\./);
    assert.match(core.version, /^8\./);
});

test('the shared Babel configuration preserves executable ESM, source maps, and legacy syntax transforms', async () => {
    const output = await compile('export default class Example { value = 1; read(input) { return input?.value ?? this.value; } }', 'js');
    const { default: Example } = await import(`data:text/javascript;base64,${Buffer.from(output.code).toString('base64')}`);

    assert.equal(new Example().read({ value: 7 }), 7);
    assert.equal(new Example().read(null), 1);
    assert.ok(!output.code.includes('?.'));
    assert.ok(!output.code.includes('??'));
    assert.deepEqual(output.imports, []);
    assert.equal(output.map.version, 3);
});

test('Vue single-file components compile through Rollup 5 and Babel 8', async () => {
    const output = await compile('<template><button>{{ label }}</button></template>\n<script>export default { props: ["label"], methods: { text() { return this.label?.trim() ?? "fallback"; } } };</script>', 'vue');

    assert.ok(output.code.includes('render'));
    assert.ok(!output.code.includes('?.'));
    assert.deepEqual(output.imports, ['vue']);
    assert.equal(output.map.version, 3);
});
