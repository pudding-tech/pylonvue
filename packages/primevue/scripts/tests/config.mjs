import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdtempSync, writeFileSync, unlinkSync, rmdirSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { createSSRApp, getCurrentInstance, h, isReactive } from 'vue';
import { renderToString } from 'vue/server-renderer';
import ts from 'typescript';
import PylonVue, { usePrimeVue, usePylonVue } from '../../src/config/Config.js';

test('both configuration names and composables share the installed reactive state', async () => {
    let current;
    let legacy;
    let fromProxy;
    const app = createSSRApp({
        setup() {
            current = usePylonVue();
            legacy = usePrimeVue();
            fromProxy = getCurrentInstance().proxy.$pylonvue;

            return () => h('span', current.config.locale.accept);
        }
    });

    app.use(PylonVue, { unstyled: true, ripple: false, locale: { accept: 'Continue' } });

    const { $pylonvue, $primevue } = app.config.globalProperties;

    assert.equal(usePylonVue, usePrimeVue);
    assert.equal($pylonvue, $primevue);
    assert.ok(isReactive($pylonvue.config));
    assert.equal($pylonvue.config.ripple, false);
    assert.equal(await renderToString(app), '<span>Continue</span>');
    assert.equal(current, $pylonvue);
    assert.equal(legacy, current);
    assert.equal(fromProxy, current);

    $pylonvue.config.ripple = true;
    assert.equal($primevue.config.ripple, true);
    $primevue.config.locale.accept = 'Proceed';
    assert.equal(current.config.locale.accept, 'Proceed');
});

test('configuration aliases remain local to each Vue app', () => {
    const first = createSSRApp({ render: () => h('span') });
    const second = createSSRApp({ render: () => h('span') });

    first.use(PylonVue, { unstyled: true, ripple: true });
    second.use(PylonVue, { unstyled: true, ripple: false });

    assert.notEqual(first.config.globalProperties.$pylonvue, second.config.globalProperties.$pylonvue);
    assert.equal(first.config.globalProperties.$pylonvue, first.config.globalProperties.$primevue);
    assert.equal(second.config.globalProperties.$pylonvue, second.config.globalProperties.$primevue);
    assert.equal(first.config.globalProperties.$pylonvue.config.ripple, true);
    assert.equal(second.config.globalProperties.$pylonvue.config.ripple, false);
});

test('new and legacy configuration APIs have compatible strict TypeScript declarations', () => {
    const require = createRequire(import.meta.url);
    const sourceRoot = fileURLToPath(new URL('../../src/', import.meta.url));
    const directory = mkdtempSync(path.join(os.tmpdir(), 'pylonvue-config-types-'));
    const file = path.join(directory, 'config.ts');

    try {
        writeFileSync(
            file,
            `
import PylonVue, { usePylonVue, usePrimeVue } from 'pylonvue/config';
import LegacyPlugin, { usePylonVue as aliasedComposable } from 'primevue/config';
import { createApp, defineComponent } from 'vue';

const legacy: typeof usePrimeVue = usePylonVue;
const current: typeof usePylonVue = aliasedComposable;
const plugin: typeof PylonVue = LegacyPlugin;
createApp({}).use(plugin, { ripple: true });
defineComponent({
    mounted() {
        this.$pylonvue.config.ripple = true;
        this.$primevue.config.ripple = false;
        const same: typeof this.$primevue = this.$pylonvue;
        // @ts-expect-error Ripple must be a boolean.
        same.config.ripple = 'yes';
    }
});
// @ts-expect-error The composable retains typed configuration options.
usePylonVue().config.ripple = 'yes';
`
        );
        const program = ts.createProgram([file], {
            target: ts.ScriptTarget.ES2022,
            module: ts.ModuleKind.ESNext,
            moduleResolution: ts.ModuleResolutionKind.Bundler,
            strict: true,
            skipLibCheck: false,
            noEmit: true,
            types: [],
            paths: {
                'pylonvue/*': [path.join(sourceRoot, '*')],
                'primevue/*': [path.join(sourceRoot, '*')],
                vue: [require.resolve('vue/dist/vue.d.ts')]
            }
        });
        const diagnostics = ts.getPreEmitDiagnostics(program);

        assert.equal(
            diagnostics.length,
            0,
            ts.formatDiagnosticsWithColorAndContext(diagnostics, {
                getCanonicalFileName: (file) => file,
                getCurrentDirectory: () => directory,
                getNewLine: () => '\n'
            })
        );
    } finally {
        unlinkSync(file);
        rmdirSync(directory);
    }
});
