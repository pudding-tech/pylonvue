import PrimeVueNuxt from '@primevue/nuxt-module';
import { fileURLToPath } from 'node:url';

// The upstream module generates primevue imports. Resolve them to this package,
// including its SSR styles and services, rather than the upstream dependency.
const PylonVueNuxt = Object.assign(function PylonVueNuxt(options, nuxt) {
    nuxt.options.alias.primevue = fileURLToPath(new URL('../', import.meta.url));

    return PrimeVueNuxt(options, nuxt);
}, PrimeVueNuxt);

export default PylonVueNuxt;
