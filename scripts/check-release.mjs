import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export async function assertReleaseAvailable({ repository, tag, version, token, request = fetch }) {
    assert.match(repository || '', /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/, 'A GitHub owner/repository is required.');
    assert.match(version || '', /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/, 'A stable release version is required.');
    assert.equal(tag, `v${version}`, 'The release tag must match the package version.');

    const githubHeaders = {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'pylonvue-release',
        ...(token ? { Authorization: `Bearer ${token}` } : {})
    };
    const checks = [
        { url: `https://api.github.com/repos/${repository}/git/ref/tags/${encodeURIComponent(tag)}`, headers: githubHeaders, name: `Git tag ${tag}` },
        { url: `https://api.github.com/repos/${repository}/releases/tags/${encodeURIComponent(tag)}`, headers: githubHeaders, name: `GitHub release ${tag}` },
        { url: `https://registry.npmjs.org/pylonvue/${encodeURIComponent(version)}`, headers: { Accept: 'application/json' }, name: `npm package pylonvue@${version}` }
    ];

    for (const { url, headers, name } of checks) {
        const response = await request(url, { headers, signal: AbortSignal.timeout(30000) });

        if (response.status === 404) continue;
        if (response.ok) throw new Error(`${name} already exists. Choose an unused release version.`);

        throw new Error(`Could not check ${name}: HTTP ${response.status}. Publishing must wait until this check succeeds.`);
    }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    await assertReleaseAvailable({ repository: process.env.GITHUB_REPOSITORY, tag: process.env.RELEASE_TAG, version: process.env.RELEASE_VERSION, token: process.env.GH_TOKEN });
    console.log(`Git tag, GitHub release and npm version are available for ${process.env.RELEASE_TAG}.`);
}
