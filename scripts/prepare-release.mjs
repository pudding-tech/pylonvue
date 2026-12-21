import assert from 'node:assert/strict';
import { appendFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export function prepareRelease(tag, rootPackage, libraryPackage, readme) {
    assert.match(tag, /^v(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/, 'Release tags must be stable versions such as v1.1.0.');

    const version = tag.slice(1);

    assert.equal(rootPackage.version, version, 'The tag must match the root package version.');
    assert.equal(libraryPackage.version, version, 'The tag must match the library package version.');
    assert.equal(libraryPackage.name, 'pylonvue', 'The release package must be named pylonvue.');

    const lines = readme.replace(/\r\n/g, '\n').split('\n');
    const heading = lines.indexOf(`## ${tag}`);

    assert.notEqual(heading, -1, `README.md must contain a changelog heading for ${tag}.`);

    const nextSection = lines.findIndex((line, index) => index > heading && (/^## /.test(line) || /^Licensed under /.test(line)));
    const notes = lines
        .slice(heading + 1, nextSection === -1 ? undefined : nextSection)
        .join('\n')
        .trim();

    assert.ok(notes, `The changelog for ${tag} must not be empty.`);

    return { version, notes: notes + '\n' };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const [requestedTag, outputDirectory] = process.argv.slice(2);

    assert.ok(requestedTag && outputDirectory, 'Usage: node scripts/prepare-release.mjs <tag|--from-package> <output-directory>');

    const root = new URL('../', import.meta.url);
    const readJson = (file) => JSON.parse(readFileSync(new URL(file, root), 'utf8'));
    const rootPackage = readJson('package.json');
    const tag = requestedTag === '--from-package' ? `v${rootPackage.version}` : requestedTag;
    const { version, notes } = prepareRelease(tag, rootPackage, readJson('packages/primevue/package.json'), readFileSync(new URL('README.md', root), 'utf8'));

    mkdirSync(outputDirectory, { recursive: true });
    writeFileSync(path.join(outputDirectory, 'release-notes.md'), notes);

    if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `tag=${tag}\nversion=${version}\n`);

    console.log(`Validated pylonvue@${version} and prepared release notes.`);
}
