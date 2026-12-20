import assert from 'node:assert/strict';
import path from 'node:path';
import test from 'node:test';
import { relativeModulePath, rewriteModuleImports } from '../module-paths.mjs';

const output = path.resolve('package-output');

test('runtime imports resolve between components and their styles', () => {
    const importer = path.join(output, 'button', 'index.mjs');

    assert.equal(relativeModulePath('primevue/badge', importer, output), '../badge/index.mjs');
    assert.equal(relativeModulePath('primevue/button/style', importer, output), './style/index.mjs');
    assert.equal(relativeModulePath('primevue', importer, output), '../index.mjs');
});

test('root exports and nested styles resolve within the package', () => {
    assert.equal(relativeModulePath('primevue/button', path.join(output, 'index.mjs'), output), './button/index.mjs');
    assert.equal(relativeModulePath('primevue/utils', path.join(output, 'button', 'style', 'index.mjs'), output), '../../utils/index.mjs');
});

test('external dependencies are left unchanged', () => {
    for (const dependency of ['vue', '@primevue/core', '@primevue/icons/spinner', '@primeuix/styled', 'primevue-other/button']) {
        assert.equal(relativeModulePath(dependency, path.join(output, 'index.mjs'), output), dependency);
    }
});

test('declarations rewrite imports, re-exports and dynamic import types', () => {
    const source = [
        "import type { PassThroughOptions } from 'primevue/passthrough';",
        'export { default as Button } from "primevue/button";',
        "type Root = typeof import('primevue');",
        "import 'primevue/config';",
        "import type { DefineComponent } from '@primevue/core';",
        "const example = 'primevue/button';"
    ].join('\n');
    const result = rewriteModuleImports(source, path.join(output, 'index.d.ts'), output);

    assert.ok(result.includes("from './passthrough/index.js'"));
    assert.ok(result.includes('from "./button/index.js"'));
    assert.ok(result.includes("import('./index.js')"));
    assert.ok(result.includes("import './config/index.js'"));
    assert.ok(result.includes("from '@primevue/core'"));
    assert.ok(result.includes("const example = 'primevue/button'"));
});

test('copied Vue sources can reference built ESM components', () => {
    assert.equal(rewriteModuleImports("import Ripple from 'primevue/ripple';", path.join(output, 'button', 'BaseButton.vue'), output, 'mjs'), "import Ripple from '../ripple/index.mjs';");
});
