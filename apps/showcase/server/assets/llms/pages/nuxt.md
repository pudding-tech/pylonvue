# Install PylonVue with Nuxt

Set up PylonVue in a Nuxt application.

## Create a Project

Use Node.js 22 (22.18 or later), Node.js 24 (24.11 or later), or Node.js 26 and later. These versions satisfy PylonVue's Node.js requirements.

If you already have a Nuxt project, continue with Download. Otherwise, create a project with the [Nuxt installer](https://nuxt.com/docs/4.x/getting-started/installation) and follow its
prompts to install dependencies.

```sh
npm create nuxt@latest my-app
cd my-app
```

The examples below use Nuxt 4's `app/` directory. In a Nuxt 3 project with the classic directory structure, use the root `app.vue` instead of `app/app.vue`.

## Download

Install [PylonVue](https://www.npmjs.com/package/pylonvue), the version 2 theme presets, and the upstream Nuxt module used by the `pylonvue/nuxt` adapter.

The adapter directs the module's generated component, directive, service, and style imports to this PylonVue installation. The Nuxt configuration key remains `primevue`.

The upstream `@primevue/nuxt-module` is maintained independently. Keep it pinned to `4.5.5`; compatibility with future upstream versions is not guaranteed. PylonVue and the module have independent version numbers.

```sh
# Using npm
npm install pylonvue @primeuix/themes@2
npm install --save-dev --save-exact @primevue/nuxt-module@4.5.5

# Using yarn
yarn add pylonvue @primeuix/themes@2
yarn add --dev --exact @primevue/nuxt-module@4.5.5

# Using pnpm
pnpm add pylonvue @primeuix/themes@2
pnpm add -D -E @primevue/nuxt-module@4.5.5
```

For an existing PrimeVue v4 application, you can instead install PylonVue with the `primevue` alias. Existing `primevue/...` imports, plugin configuration, and compatible PrimeVue auto-import or Nuxt setup can stay unchanged, so you do not need to rewrite your application.

With an alias installation, keep your existing `@primevue/nuxt-module` entry and `primevue` options. The examples below show the normal installation using `pylonvue/nuxt`.

```sh
npm install primevue@npm:pylonvue@latest @primeuix/themes@2
npm install --save-dev --save-exact @primevue/nuxt-module@4.5.5
```

## Module

Add `pylonvue/nuxt` to the modules array in `nuxt.config.ts`. It wraps the installed upstream module and ensures its imports use PylonVue, including server-rendered styles. The module installs the plugin and integrates components and directives with Nuxt.

Continue with Theme for styled components, or use the alternative Unstyled Mode configuration if you are supplying all component styles yourself.

```js
export default defineNuxtConfig({
    modules: ['pylonvue/nuxt']
});
```

## Theme

For styled components, configure a preset such as Aura from `@primeuix/themes`. Replace the previous `nuxt.config.ts` example with this configuration.

```js
import Aura from '@primeuix/themes/aura';

export default defineNuxtConfig({
    modules: ['pylonvue/nuxt'],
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

```js
export default defineNuxtConfig({
    modules: ['pylonvue/nuxt'],
    primevue: {
        options: {
            unstyled: true
        }
    }
});
```

## Verify

The module makes PylonVue components available automatically. Replace `app/app.vue` with the following example; no component import or separate Nuxt plugin is needed.

```vue
<template>
    <Button label="PylonVue is ready" />
</template>
```

Start Nuxt and open the URL it prints.

```sh
npm run dev
```

## Configuration

### usePrimeVue

The module installs the PylonVue plugin by default. The compatibility option is still named usePrimeVue. Set it to false only when registering the plugin yourself.

```js
export default defineNuxtConfig({
    primevue: {
        usePrimeVue: true
    }
});
```

### options

Main configuration settings of PylonVue, refer to the configuration documentation for details.

```js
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

```js
export default defineNuxtConfig({
    primevue: {
        autoImport: true
    }
});
```

Use the `prefix` option to customize component and directive names.

```js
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

```js
export default defineNuxtConfig({
    primevue: {
        importPT: { from: '@/passthrough/mycustompt.js' }
    }
});
```

In Nuxt 4, `app/passthrough/mycustompt.js` defines and exports the configuration.

```js
const MyCustomPT = {
    button: {
        root: 'my-button'
    }
};

export default MyCustomPT;
```

### importTheme

Configures the theme configuration path for the customizations of a theme in styled mode.

```js
export default defineNuxtConfig({
    primevue: {
        importTheme: { from: '@/themes/mytheme.js' }
    }
});
```

In Nuxt 4, `app/themes/mytheme.js` contains the theme configuration.

```js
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

```js
export default defineNuxtConfig({
    primevue: {
        components: {
            include: ['Button', 'DataTable']
        }
    }
});
```

In case all components are imported, particular components can still be excluded with the `exclude` option.

```js
export default defineNuxtConfig({
    primevue: {
        components: {
            include: '*',
            exclude: ['Galleria', 'Carousel']
        }
    }
});
```

By default, for compatibility reasons, Chart and Editor components are excluded. To include them simply set the `exclude` option to an empty list.

```js
export default defineNuxtConfig({
    primevue: {
        components: {
            exclude: []
        }
    }
});
```

Use the `prefix` option to give a prefix to the registered component names.

```js
export default defineNuxtConfig({
    primevue: {
        components: {
            prefix: 'Prime',
            include: ['Button', 'DataTable'] /* Used as <PrimeButton /> and <PrimeDataTable /> */
        }
    }
});
```

Component registration can be customized further by implementing the `name` function that gets an object representing the import metadata. `name` is the label of the component, `as` is the default export name and
`from` is the import path.

```js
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

```js
export default defineNuxtConfig({
    primevue: {
        directives: {
            include: ['Ripple', 'Tooltip']
        }
    }
});
```

Similar to components, certain directives can be excluded and name registration can be customized.

```js
export default defineNuxtConfig({
    primevue: {
        directives: {
            include: '*',
            exclude: ['Ripple']
        }
    }
});
```

```js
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

```js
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
