<template>
    <Head>
        <Title>Install PylonVue with CDN</Title>
        <Meta name="description" content="Setting up PylonVue in a project using CDN" />
    </Head>
    <div class="doc">
        <div class="doc-main">
            <div class="doc-intro">
                <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                    <div class="flex-1">
                        <h1>Install PylonVue with CDN</h1>
                        <p>Setting up PylonVue in a project using CDN.</p>
                    </div>
                    <DocCopyMarkdown docType="page" class="flex-shrink-0" />
                </div>
            </div>
            <DocSections :docs="docs" />
        </div>
        <DocSectionNav :docs="docs" />
    </div>
</template>

<script>
import DocCopyMarkdown from '@/components/doc/DocCopyMarkdown.vue';
import ScriptDoc from '@/doc/cdn/ScriptDoc.vue';
import CreateAppDoc from '@/doc/cdn/CreateAppDoc.vue';
import PluginDoc from '@/doc/cdn/PluginDoc.vue';
import ThemingDoc from '@/doc/cdn/ThemingDoc.vue';
import ExampleDoc from '@/doc/cdn/ExampleDoc.vue';

export default {
    components: { DocCopyMarkdown },
    data() {
        return {
            docs: [
                {
                    id: 'script',
                    label: 'Scripts',
                    component: ScriptDoc
                },
                {
                    id: 'createapp',
                    label: 'Create an App',
                    component: CreateAppDoc
                },
                {
                    id: 'plugin',
                    label: 'Plugin',
                    component: PluginDoc
                },
                {
                    id: 'theming',
                    label: 'Theming',
                    component: ThemingDoc
                },
                {
                    id: 'example',
                    label: 'Example',
                    component: ExampleDoc
                }
            ]
        };
    }
};
</script>
