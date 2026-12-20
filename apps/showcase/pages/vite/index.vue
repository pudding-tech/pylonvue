<template>
    <Head>
        <Title>Install PylonVue with Vite</Title>
        <Meta name="description" content="Set up PylonVue in a Vue 3 application with Vite." />
    </Head>
    <div class="doc">
        <div class="doc-main">
            <div class="doc-intro">
                <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                    <div class="flex-1">
                        <h1>Install PylonVue with Vite</h1>
                        <p>Set up PylonVue in a Vue 3 application with Vite.</p>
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
import CreateProjectDoc from '@/doc/vite/CreateProjectDoc.vue';
import DownloadDoc from '@/doc/vite/DownloadDoc.vue';
import NextStepsDoc from '@/doc/vite/NextStepsDoc.vue';
import PluginDoc from '@/doc/vite/PluginDoc.vue';
import ThemeDoc from '@/doc/vite/ThemeDoc.vue';
import VerifyDoc from '@/doc/vite/VerifyDoc.vue';

export default {
    components: { DocCopyMarkdown },
    data() {
        return {
            docs: [
                { id: 'createproject', label: 'Create a Project', component: CreateProjectDoc },
                { id: 'download', label: 'Download', component: DownloadDoc },
                { id: 'plugin', label: 'Plugin', component: PluginDoc },
                { id: 'theme', label: 'Theme', component: ThemeDoc },
                { id: 'verify', label: 'Verify', component: VerifyDoc },
                { id: 'nextsteps', label: 'Next Steps', component: NextStepsDoc }
            ]
        };
    }
};
</script>
