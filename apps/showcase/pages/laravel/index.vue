<template>
    <Head>
        <Title>Install PylonVue with Laravel</Title>
        <Meta name="description" content="Setting up PylonVue in a Laravel project" />
    </Head>
    <div class="doc">
        <div class="doc-main">
            <div class="doc-intro">
                <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                    <div class="flex-1">
                        <h1>Install PylonVue with Laravel</h1>
                        <p>Setting up PylonVue in a Laravel project.</p>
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
import PrerequisitesDoc from '@/doc/laravel/PrerequisitesDoc.vue';
import DownloadDoc from '@/doc/laravel/DownloadDoc.vue';
import PluginDoc from '@/doc/laravel/PluginDoc.vue';
import VueDoc from '@/doc/laravel/VueDoc.vue';
import InertiaDoc from '@/doc/laravel/InertiaDoc.vue';
import VerifyDoc from '@/doc/laravel/VerifyDoc.vue';
import NextStepsDoc from '@/doc/laravel/NextStepsDoc.vue';

export default {
    components: { DocCopyMarkdown },
    data() {
        return {
            docs: [
                {
                    id: 'prerequisites',
                    label: 'Prerequisites',
                    component: PrerequisitesDoc
                },
                {
                    id: 'download',
                    label: 'Download',
                    component: DownloadDoc
                },
                {
                    id: 'plugin',
                    label: 'Plugin and Theme',
                    component: PluginDoc
                },
                {
                    id: 'vue',
                    label: 'Vue with Blade',
                    component: VueDoc
                },
                {
                    id: 'inertia',
                    label: 'Inertia',
                    component: InertiaDoc
                },
                {
                    id: 'verify',
                    label: 'Verify',
                    component: VerifyDoc
                },
                {
                    id: 'nextsteps',
                    label: 'Next Steps',
                    component: NextStepsDoc
                }
            ]
        };
    }
};
</script>
