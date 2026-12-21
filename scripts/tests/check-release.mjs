import assert from 'node:assert/strict';
import test from 'node:test';
import { assertReleaseAvailable } from '../check-release.mjs';

const release = { repository: 'pudding-tech/pylonvue', tag: 'v1.1.0', version: '1.1.0', token: 'test-token' };

test('accepts an unused version and sends GitHub credentials only to GitHub', async () => {
    const calls = [];

    await assertReleaseAvailable({ ...release, request: async (url, options) => { calls.push({ url, options });

 return { status: 404, ok: false }; } });

    assert.deepEqual(calls.map(({ url }) => url), [
        'https://api.github.com/repos/pudding-tech/pylonvue/git/ref/tags/v1.1.0',
        'https://api.github.com/repos/pudding-tech/pylonvue/releases/tags/v1.1.0',
        'https://registry.npmjs.org/pylonvue/1.1.0'
    ]);
    assert.equal(calls[0].options.headers.Authorization, 'Bearer test-token');
    assert.equal(calls[1].options.headers.Authorization, 'Bearer test-token');
    assert.equal(calls[2].options.headers.Authorization, undefined);
});

for (const [path, message] of [['/git/ref/', 'Git tag'], ['/releases/', 'GitHub release'], ['registry.npmjs.org', 'npm package']]) {
    test(`rejects an existing ${message}`, async () => {
        await assert.rejects(assertReleaseAvailable({ ...release, request: async (url) => ({ status: url.includes(path) ? 200 : 404, ok: url.includes(path) }) }), new RegExp(`${message}.*already exists`));
    });
}

test('authentication, rate-limit and server errors are not treated as available versions', async () => {
    for (const status of [401, 403, 429, 500, 503]) {
        await assert.rejects(assertReleaseAvailable({ ...release, request: async () => ({ status, ok: false }) }), new RegExp(`HTTP ${status}`));
    }
});

test('network failures stop the release check', async () => {
    await assert.rejects(assertReleaseAvailable({ ...release, request: async () => { throw new Error('Connection failed'); } }), /Connection failed/);
});

test('invalid or inconsistent release identifiers fail before any request', async () => {
    const request = async () => assert.fail('No request should be made');

    for (const values of [{ repository: '' }, { tag: 'v1.0.0' }, { version: '1.1.0-beta.1' }]) {
        await assert.rejects(assertReleaseAvailable({ ...release, ...values, request }));
    }
});
