import eslint from '@eslint/js';
import typescriptParser from '@typescript-eslint/parser';
import eslintPluginVue from 'eslint-plugin-vue';
import globals from 'globals';
import vueParser from 'vue-eslint-parser';

export default [
    eslint.configs.recommended,
    ...eslintPluginVue.configs['flat/base'],
    {
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.node,
                ...globals.jest,
                vi: 'readonly',
                defineNuxtConfig: 'readonly',
                defineNuxtPlugin: 'readonly',
                defineNuxtLink: 'readonly',
                defineNuxtRouteMiddleware: 'readonly',
                defineEventHandler: 'readonly',
                useRuntimeConfig: 'readonly',
                useNuxtApp: 'readonly'
            }
        },
        rules: {
            'no-empty': 'off',
            'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
            'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
            'no-fallthrough': ['error', { allowEmptyCase: true }],
            'no-unused-vars': [
                'warn',
                {
                    varsIgnorePattern: '^_'
                }
            ]
        }
    },
    {
        files: ['**/*.vue'],
        languageOptions: {
            parser: vueParser,
            parserOptions: {
                lib: ['dom', 'esnext'],
                parser: { ts: typescriptParser, tsx: typescriptParser }
            }
        },
        plugins: {
            vue: eslintPluginVue
        },
        rules: {
            'vue/valid-template-root': 'error',
            'vue/no-multiple-template-root': 'off',
            'vue/this-in-template': ['error', 'never'],
            'vue/multi-word-component-names': 'off',
            'vue/no-reserved-component-names': 'off',
            'vue/block-order': [
                'error',
                {
                    order: ['template', 'script', 'style']
                }
            ],
            'vue/require-explicit-emits': [
                'error',
                {
                    allowProps: false
                }
            ],
            'vue/attributes-order': [
                'error',
                {
                    order: ['CONDITIONALS', 'LIST_RENDERING', 'DEFINITION', ['UNIQUE', 'SLOT'], 'RENDER_MODIFIERS', 'GLOBAL', 'TWO_WAY_BINDING', 'OTHER_DIRECTIVES', ['OTHER_ATTR', 'EVENTS'], 'CONTENT'],
                    alphabetical: false
                }
            ],
            'vue/order-in-components': [
                'error',
                {
                    order: [
                        'el',
                        'name',
                        'key',
                        'parent',
                        'functional',
                        'extends',
                        'mixins',
                        ['delimiters', 'comments'],
                        'ROUTER_GUARDS',
                        'layout',
                        'middleware',
                        'validate',
                        'scrollToTop',
                        'transition',
                        'loading',
                        'inheritAttrs',
                        'model',
                        'emits',
                        'setup',
                        'fetch',
                        'head',
                        ['props', 'propsData'],
                        ['provide', 'inject'],
                        'asyncData',
                        'data',
                        'watch',
                        'watchQuery',
                        'LIFECYCLE_HOOKS',
                        'methods',
                        'computed',
                        ['components', 'directives', 'filters'],
                        ['template', 'render'],
                        'renderError'
                    ]
                }
            ]
        }
    },
    {
        files: ['**/*.{js,mjs,cjs,ts,mts,cts}'],
        plugins: {
            vue: eslintPluginVue
        },
        languageOptions: {
            parserOptions: {
                ecmaVersion: 'latest',
                sourceType: 'module'
            }
        }
    },
    {
        files: ['**/*.{ts,mts,cts}'],
        languageOptions: {
            parser: typescriptParser
        },
        rules: {
            'no-undef': 'off',
            'no-redeclare': 'off'
        }
    },
    {
        files: ['apps/**/*.{js,ts,vue}'],
        languageOptions: {
            globals: {
                $fetch: 'readonly',
                computed: 'readonly',
                definePageMeta: 'readonly',
                onUnmounted: 'readonly',
                provide: 'readonly',
                ref: 'readonly',
                useHead: 'readonly',
                useLayout: 'readonly',
                useRoute: 'readonly'
            }
        }
    },
    {
        files: ['apps/*/doc/**/*.vue'],
        rules: {
            // Embedded examples must escape closing script tags to remain valid Vue files
            'no-useless-escape': 'off'
        }
    },
    {
        ignores: ['**/dist/**', '**/node_modules/**', '**/.nuxt/**', '**/.output/**', 'build/**', '**/prism.js', '**/*.d.ts', '**/.cache/**', '**/coverage/**']
    }
];
