/** Import information shared with unplugin-vue-components. */
export interface PylonVueImportInfo {
    from: string;
    name?: string;
    as?: string;
}

export interface PylonVueComponentInfo extends PylonVueImportInfo {
    sideEffects?: string | PylonVueImportInfo | Array<string | PylonVueImportInfo>;
}

export type PylonVueResolveResult = string | PylonVueComponentInfo | null | undefined | void;

export interface PylonVueResolverMeta {
    name?: string;
    as?: string;
    from: string;
    use?: { as?: string };
}

export interface PylonVueResolverOptions {
    components?: { prefix?: string };
    directives?: { prefix?: string };
    resolve?: (meta: PylonVueResolverMeta, type: 'component' | 'directive') => PylonVueResolveResult | PromiseLike<PylonVueResolveResult>;
}

export interface PylonVueComponentResolver {
    type: 'component' | 'directive';
    resolve: (name: string) => PylonVueResolveResult | PromiseLike<PylonVueResolveResult>;
}

/**
 * Auto-import components and directives from a direct pylonvue installation.
 * Structural types avoid pulling optional bundler backend typings into applications.
 */
export declare function PylonVueResolver(options?: PylonVueResolverOptions): PylonVueComponentResolver[];
export default PylonVueResolver;
