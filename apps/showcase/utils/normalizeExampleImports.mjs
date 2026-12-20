export function normalizeExampleImports(value) {
    if (typeof value === 'string') {
        return value.replace(/\b(from\s*|import\s*\(\s*|import\s*|require\s*\(\s*)(['"])(primevue(?:\/[^'"]*)?)\2/g, (_match, prefix, quote, specifier) => {
            return prefix + quote + specifier.replace(/^primevue/, 'pylonvue') + quote;
        });
    }

    if (Array.isArray(value)) return value.map(normalizeExampleImports);
    if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, normalizeExampleImports(item)]));

    return value;
}
