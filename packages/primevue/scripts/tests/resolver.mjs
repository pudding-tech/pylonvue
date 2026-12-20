import assert from 'node:assert/strict';
import test from 'node:test';
import { PrimeVueResolver } from '@primevue/auto-import-resolver';
import { PylonVueResolver } from '../../src/resolver/Resolver.js';

test('resolves components and directives using pylonvue without changing upstream metadata', async () => {
    const [component, directive] = PylonVueResolver();

    assert.equal((await component.resolve('Button')).from, 'pylonvue/button');
    assert.deepEqual(await directive.resolve('Tooltip'), { from: 'pylonvue/tooltip', as: 'Tooltip' });
    assert.equal(await component.resolve('NotAComponent'), undefined);
    assert.equal((await component.resolve('Form')).from, '@primevue/forms/form');
    assert.equal((await PrimeVueResolver()[0].resolve('Button')).from, 'primevue/button');
});

test('preserves prefixes and custom resolver callbacks', async () => {
    const seen = [];
    const [component, directive] = PylonVueResolver({
        components: { prefix: 'P' },
        directives: { prefix: 'P' },
        resolve(meta, type) {
            seen.push([meta.from, type]);
            if (type === 'component') return { from: 'custom/button' };
        }
    });

    assert.equal((await component.resolve('PButton')).from, 'custom/button');
    assert.deepEqual(await directive.resolve('PTooltip'), { from: 'pylonvue/tooltip', as: 'Tooltip' });
    assert.deepEqual(seen, [
        ['pylonvue/button', 'component'],
        ['pylonvue/tooltip', 'directive']
    ]);
});
