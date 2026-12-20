import path from 'node:path';

export function relativeModulePath(specifier, importer, outputRoot, extension = 'mjs') {
    if (specifier !== 'primevue' && !specifier.startsWith('primevue/')) return specifier;

    const subpath = specifier === 'primevue' ? '' : specifier.slice('primevue/'.length);
    const target = path.resolve(outputRoot, subpath, 'index.' + extension);
    const relative = path
        .relative(path.dirname(path.resolve(importer)), target)
        .split(path.sep)
        .join('/');

    return relative.startsWith('.') ? relative : './' + relative;
}

// Declarations use .js specifiers so TypeScript resolves the sibling index.d.ts files.
export function rewriteModuleImports(source, importer, outputRoot, extension = 'js') {
    return source.replace(/\b(from\s*|import\s*\(\s*|import\s*)(['"])(primevue(?:\/[^'"]*)?)\2/g, (_match, prefix, quote, specifier) => {
        return prefix + quote + relativeModulePath(specifier, importer, outputRoot, extension) + quote;
    });
}
