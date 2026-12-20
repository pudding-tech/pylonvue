import { PrimeVueResolver } from '@primevue/auto-import-resolver';

export function PylonVueResolver(options = {}) {
    return PrimeVueResolver({
        ...options,
        resolve(meta, type) {
            const resolved = { ...meta, from: meta.from.replace(/^primevue(?=\/|$)/, 'pylonvue') };

            return (
                options.resolve?.(resolved, type) ?? {
                    from: resolved.from,
                    ...(type === 'directive' ? { as: resolved.as } : {})
                }
            );
        }
    });
}

export default PylonVueResolver;
