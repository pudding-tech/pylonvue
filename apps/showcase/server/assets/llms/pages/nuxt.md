# Install PylonVue with Nuxt

Set up PylonVue in a Nuxt application.

## Create a Project

Use Node.js 22 (22.18 or later), Node.js 24 (24.11 or later), or Node.js 26 and later. These versions satisfy PylonVue's Node.js requirements.

If you already have a Nuxt project, continue with Download. Otherwise, create a project with the [Nuxt installer](https://nuxt.com/docs/4.x/getting-started/installation) and follow its prompts to install dependencies.

The examples below use Nuxt 4's `app/` directory. In a Nuxt 3 project with the classic directory structure, use the root `app.vue` instead of `app/app.vue`.

```sh
npm create nuxt@latest my-app
cd my-app
```

## Download

Install [PylonVue](https://www.npmjs.com/package/pylonvue) using the `primevue` package alias, together with the compatible version 2 theme presets.

This Nuxt integration currently relies on PrimeVue's separate `@primevue/nuxt-module`, which is maintained independently of PylonVue. Use version `4.5.5`; PylonVue has independent version numbers, so its version does not need to match the module's.

**Compatibility:** This setup has been verified with PylonVue `1.0.0`, Nuxt `4.7.1`, and `@primevue/nuxt-module 4.5.5`. Compatibility with future versions of PylonVue, Nuxt, or the upstream module is not guaranteed. Keep the module pinned to the tested version and check compatibility before upgrading.

The package alias preserves `primevue/...` imports while loading PylonVue in your application. Keep the module name and its `primevue` configuration key unchanged.

```sh
# Using npm
npm install primevue@npm:pylonvue@latest @primeuix/themes@2
npm install --save-dev --save-exact @primevue/nuxt-module@4.5.5

# Using yarn
yarn add primevue@npm:pylonvue@latest @primeuix/themes@2
yarn add --dev --exact @primevue/nuxt-module@4.5.5

# Using pnpm
pnpm add primevue@npm:pylonvue@latest @primeuix/themes@2
pnpm add -D -E @primevue/nuxt-module@4.5.5
```

## Module

Add `@primevue/nuxt-module` to the modules array in `nuxt.config.ts`. The module installs the PylonVue plugin and integrates its components, directives, and server-rendered styles with Nuxt.

Continue with Theme for styled components, or use the alternative Unstyled Mode configuration if you are supplying all component styles yourself.

```ts
export default defineNuxtConfig({
    modules: ['@primevue/nuxt-module']
});
```

## Theme

For styled components, configure a preset such as Aura from `@primeuix/themes`. Replace the previous `nuxt.config.ts` example with this configuration.

```ts
import Aura from '@primeuix/themes/aura';

export default defineNuxtConfig({
    modules: ['@primevue/nuxt-module'],
    primevue: {
        options: {
            theme: {
                preset: Aura
            }
        }
    }
});
```

## Unstyled Mode

As an alternative to the themed setup above, enable unstyled mode when providing all component styles yourself. Use the following `nuxt.config.ts` configuration instead of the Theme example.

See [Unstyled mode](/theming/unstyled) for more information.

```ts
export default defineNuxtConfig({
    modules: ['@primevue/nuxt-module'],
    primevue: {
        options: {
            unstyled: true
        }
    }
});
```

## Verify

The module makes PylonVue components available automatically. Replace `app/app.vue` with the following example; no component import or separate Nuxt plugin is needed.

Start Nuxt and open the URL it prints.

```vue
<template>
    <Button label="PylonVue is ready" />
</template>
```

```sh
npm run dev
```

## Configuration

Keep the compatibility key `primevue` in nuxt.config.ts. The following options configure PylonVue through the official v4 module.

### usePrimeVue

The module installs the PylonVue plugin by default. The compatibility option is still named usePrimeVue. Set it to false only when registering the plugin yourself.

```ts
export default defineNuxtConfig({
    primevue: {
        usePrimeVue: true
    }
});
```

### options

Main configuration settings of PylonVue, refer to the [configuration](/configuration) documentation for details.

```ts
import Aura from '@primeuix/themes/aura';

export default defineNuxtConfig({
    modules: ['@primevue/nuxt-module'],
    primevue: {
        options: {
            ripple: true,
            inputVariant: 'filled',
            theme: {
                preset: Aura,
                options: {
                    prefix: 'p',
                    darkModeSelector: 'system',
                    cssLayer: false
                }
            }
        }
    }
});
```

### autoImport

The module enables automatic component and directive imports by default. Set `autoImport` to `false` for explicit registration, using the `components` and `directives` include/exclude options below.

Use the `prefix` option to customize component and directive names.

```ts
export default defineNuxtConfig({
    primevue: {
        autoImport: true
    }
});
```

```ts
export default defineNuxtConfig({
    primevue: {
        autoImport: false,
        components: {
            prefix: 'Pylon',
            include: ['Button']
        },
        directives: {
            prefix: 'p',
            include: ['Ripple', 'Tooltip']
        }
    }
});
```

### importPT

Configures the global pass through import path.

In Nuxt 4, `app/passthrough/mycustompt.js` defines and exports the configuration.

```ts
export default defineNuxtConfig({
    primevue: {
        importPT: { from: '@/passthrough/mycustompt.js' }
    }
});
```

```ts
const MyCustomPT = {
    button: {
        root: 'my-button'
    }
};

export default MyCustomPT;
```

### importTheme

Configures the theme configuration path for the customizations of a theme in styled mode.

In Nuxt 4, `app/themes/mytheme.js` contains the theme configuration.

```ts
export default defineNuxtConfig({
    primevue: {
        importTheme: { from: '@/themes/mytheme.js' }
    }
});
```

```ts
import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

const MyPreset = definePreset(Aura, {
    semantic: {
        primary: {
            50: '{indigo.50}',
            100: '{indigo.100}',
            200: '{indigo.200}',
            300: '{indigo.300}',
            400: '{indigo.400}',
            500: '{indigo.500}',
            600: '{indigo.600}',
            700: '{indigo.700}',
            800: '{indigo.800}',
            900: '{indigo.900}',
            950: '{indigo.950}'
        }
    }
});

export default {
    preset: MyPreset,
    options: {
        darkModeSelector: '.p-dark'
    }
};
```

### components

When `autoImport` is disabled, use the `include` and `exclude` for manual registration.

The components to import and register are defined with the `include` option using a string array. When the value is ignored or set using the `*` alias, all of the components are registered.

In case all components are imported, particular components can still be excluded with the `exclude` option.

By default, for compatibility reasons, Chart and Editor components are excluded. To include them simply set the `exclude` option to an empty list.

Use the `prefix` option to give a prefix to the registered component names.

Component registration can be customized further by implementing the `name` function that gets an object representing the import metadata. `name` is the label of the component, `as` is the default export name and `from` is the import path.

```ts
export default defineNuxtConfig({
    primevue: {
        components: {
            include: ['Button', 'DataTable']
        }
    }
});
```

```ts
export default defineNuxtConfig({
    primevue: {
        components: {
            include: '*',
            exclude: ['Galleria', 'Carousel']
        }
    }
});
```

```ts
export default defineNuxtConfig({
    primevue: {
        components: {
            exclude: []
        }
    }
});
```

```ts
export default defineNuxtConfig({
    primevue: {
        components: {
            prefix: 'Prime',
            include: ['Button', 'DataTable'] /* Used as <PrimeButton /> and <PrimeDataTable /> */
        }
    }
});
```

```ts
export default defineNuxtConfig({
    primevue: {
        components: {
            name: ({ name, as, from }) => {
                return name === 'Button' ? `My${name}` : name;
            },
            include: ['Button', 'DataTable'] /* Used as <MyButton /> and <DataTable /> */
        }
    }
});
```

### directives

When `autoImport` is disabled, use the `include` and `exclude` for manual registration.

The names of the directives to import and register are provided using the `include` property. When the value is ignored or set using the `*` alias, all of the directives are registered.

Similar to components, certain directives can be excluded and name registration can be customized.

```ts
export default defineNuxtConfig({
    primevue: {
        directives: {
            include: ['Ripple', 'Tooltip']
        }
    }
});
```

```ts
export default defineNuxtConfig({
    primevue: {
        directives: {
            include: '*',
            exclude: ['Ripple']
        }
    }
});
```

```ts
export default defineNuxtConfig({
    primevue: {
        directives: {
            prefix: 'p',
            include: ['Ripple', 'Tooltip'] /* Used as v-pripple and v-ptooltip */
        }
    }
});
```

### composables

Determines the composables to use, when default value is ignored or set as `*` all composables are imported.

```ts
export default defineNuxtConfig({
    primevue: {
        composables: {
            include: ['useStyle']
        }
    }
});
```

## Next Steps

With PylonVue running, explore the components and configuration options available in this fork.

- [Browse components and directives](/components)
- [Global configuration](/configuration)
- [Customization of styles](/theming/styled)
- [Pass through attributes](/passthrough)
