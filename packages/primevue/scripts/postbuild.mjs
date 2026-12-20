import fs from 'fs-extra';
import path from 'path';
import { rewriteModuleImports } from './module-paths.mjs';
import { clearPackageJson, copyDependencies, renameDTSFile, resolvePath } from '../../../scripts/build-helper.mjs';

const { __dirname, __workspace, INPUT_DIR, OUTPUT_DIR } = resolvePath(import.meta.url);

copyDependencies(INPUT_DIR, OUTPUT_DIR, '/style');
await renameDTSFile(OUTPUT_DIR, 'index');

// Keep declarations and copied Vue sources independent of the installed package name.
function rewritePackageImports(directory) {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
        const file = path.join(directory, entry.name);

        if (entry.isDirectory()) {
            rewritePackageImports(file);
        } else if (file.endsWith('.d.ts') || file.endsWith('.vue')) {
            const source = fs.readFileSync(file, 'utf8');
            const rewritten = rewriteModuleImports(source, file, OUTPUT_DIR, file.endsWith('.d.ts') ? 'js' : 'mjs');

            if (rewritten !== source) fs.writeFileSync(file, rewritten);
        }
    }
}

rewritePackageImports(OUTPUT_DIR);

fs.copySync(path.resolve(__dirname, '../package.json'), `${OUTPUT_DIR}/package.json`);
fs.copySync(path.resolve(__dirname, '../README.md'), `${OUTPUT_DIR}/README.md`);
fs.copySync(path.resolve(__workspace, './LICENSE.md'), `${OUTPUT_DIR}/LICENSE.md`);

clearPackageJson(path.resolve(__dirname, `../${OUTPUT_DIR}/package.json`));
