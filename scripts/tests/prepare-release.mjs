import assert from 'node:assert/strict';
import test from 'node:test';
import { prepareRelease } from '../prepare-release.mjs';

const root = { version: '1.1.0' };
const library = { name: 'pylonvue', version: '1.1.0' };
const readme = '# PylonVue\n\n## v1.1.0\n\n- Fix Panel spacing.\n\n## v1.0.0\n\n- Initial release.\n';

test('extracts only the matching release notes, including Windows line endings', () => {
    for (const source of [readme, readme.replaceAll('\n', '\r\n')]) {
        assert.deepEqual(prepareRelease('v1.1.0', root, library, source), { version: '1.1.0', notes: '- Fix Panel spacing.\n' });
    }
});

test('rejects prereleases, incomplete versions and leading zeroes', () => {
    for (const tag of ['1.1.0', 'v1.1', 'v01.1.0', 'v1.1.0-beta.1', 'v1.1.0+build']) {
        assert.throws(() => prepareRelease(tag, root, library, readme), /stable versions/);
    }
});

test('rejects mismatched root or library versions', () => {
    assert.throws(() => prepareRelease('v1.1.0', { version: '1.0.0' }, library, readme), /root package version/);
    assert.throws(() => prepareRelease('v1.1.0', root, { ...library, version: '1.0.0' }, readme), /library package version/);
});

test('rejects the wrong package name', () => {
    assert.throws(() => prepareRelease('v1.1.0', root, { ...library, name: 'primevue' }, readme), /named pylonvue/);
});

test('rejects missing or empty release notes', () => {
    assert.throws(() => prepareRelease('v1.1.0', root, library, '## v1.0.0\n- Initial release.'), /changelog heading/);
    assert.throws(() => prepareRelease('v1.1.0', root, library, '## v1.1.0\n\n## v1.0.0\n- Initial release.'), /must not be empty/);
});

test('excludes the README licence footer from the final changelog section', () => {
    assert.deepEqual(prepareRelease('v1.1.0', root, library, '## v1.1.0\n\n- Fix Panel spacing.\n\nLicensed under the MIT licence.\n'), { version: '1.1.0', notes: '- Fix Panel spacing.\n' });
});
