<template>
    <Head>
        <Title>PrimeCLT Reference - PylonVue</Title>
        <Meta name="description" content="Upstream PrimeCLT reference for PylonVue users." />
    </Head>
    <div class="doc">
        <div class="doc-main">
            <div class="doc-intro">
                <h1>Upstream PrimeCLT Reference</h1>
                <p>PrimeCLT is a command line utility for Prime UI libraries. It is currently in beta state.</p>
                <p>This upstream tool installs PrimeVue. To install PylonVue, use the <NuxtLink to="/setup">PylonVue installation guides</NuxtLink>.</p>
            </div>
            <DocSections :docs="docs" />
        </div>
        <DocSectionNav :docs="docs" />
    </div>
</template>

<script>
import CreateDoc from '@/doc/clt/CreateDoc.vue';
import DownloadDoc from '@/doc/clt/DownloadDoc.vue';
import InstallDoc from '@/doc/clt/InstallDoc.vue';
import PF2TWDoc from '@/doc/clt/PF2TWDoc.vue';
import UninstallDoc from '@/doc/clt/UninstallDoc.vue';

export default {
    data() {
        return {
            docs: [
                {
                    id: 'download',
                    label: 'Download',
                    component: DownloadDoc
                },
                {
                    id: 'install',
                    label: 'Install',
                    component: InstallDoc
                },
                {
                    id: 'create',
                    label: 'Create',
                    component: CreateDoc
                },
                {
                    id: 'pf2tw',
                    label: 'pf2tw',
                    component: PF2TWDoc
                },
                {
                    id: 'uninstall',
                    label: 'uninstall',
                    component: UninstallDoc
                }
            ]
        };
    }
};
</script>
