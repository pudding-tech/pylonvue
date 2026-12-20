import assert from 'node:assert/strict';
import test from 'node:test';
import { normalizeExampleImports } from '../normalizeExampleImports.mjs';

test('normalizes example module imports, exports and dynamic imports', () => {
    const examples = { basic: "import Button from 'primevue/button';", composition: 'export * from "primevue";', pages: ["const x = import('primevue/datepicker');", "require('primevue/config');"] };
    const result = normalizeExampleImports(examples);

    assert.equal(result.basic, "import Button from 'pylonvue/button';");
    assert.equal(result.composition, 'export * from "pylonvue";');
    assert.equal(result.pages[0], "const x = import('pylonvue/datepicker');");
    assert.equal(result.pages[1], "require('pylonvue/config');");
    assert.equal(examples.basic, "import Button from 'primevue/button';");
});

test('keeps alias commands, companion packages and configuration keys intact', () => {
    for (const value of ['npm install primevue@npm:pylonvue@latest', "import { usePrimeVue } from '@primevue/core/config';", "{ 'primevue': { options: {} } }", null, false]) assert.equal(normalizeExampleImports(value), value);
});
