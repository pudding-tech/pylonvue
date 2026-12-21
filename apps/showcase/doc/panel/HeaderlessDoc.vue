<template>
    <DocSectionText v-bind="$attrs">
        <p>Omit the <i>header</i> property to display a panel without a header. No empty header space is reserved, and the content retains balanced padding.</p>
        <p>A header is still displayed when a <i>header</i> or <i>icons</i> slot is provided, or when <i>toggleable</i> is enabled.</p>
        <p>The <i>headerless.content.padding</i> design token controls padding for headerless panels. It falls back to <i>header.padding</i> to match the active theme. The second example overrides it for one panel using <i>dt</i>.</p>
    </DocSectionText>
    <div class="card flex flex-col gap-4">
        <Panel>
            <p class="m-0">Content without a header.</p>
        </Panel>
        <Panel :dt="{ headerless: { content: { padding: '2rem 1rem' } } }">
            <p class="m-0">Custom headerless padding.</p>
        </Panel>
    </div>
    <DocSectionCode :code="code" />
</template>

<script>
export default {
    data() {
        return {
            code: {
                basic: `
<Panel>
    <p class="m-0">Content without a header.</p>
</Panel>

<Panel :dt="{ headerless: { content: { padding: '2rem 1rem' } } }">
    <p class="m-0">Custom headerless padding.</p>
</Panel>
`,
                options: `
<template>
    <div class="card flex flex-col gap-4">
        <Panel>
            <p class="m-0">Content without a header.</p>
        </Panel>
        <Panel :dt="{ headerless: { content: { padding: '2rem 1rem' } } }">
            <p class="m-0">Custom headerless padding.</p>
        </Panel>
    </div>
</template>
`,
                composition: `
<template>
    <div class="card flex flex-col gap-4">
        <Panel>
            <p class="m-0">Content without a header.</p>
        </Panel>
        <Panel :dt="{ headerless: { content: { padding: '2rem 1rem' } } }">
            <p class="m-0">Custom headerless padding.</p>
        </Panel>
    </div>
</template>
`
            }
        };
    }
};
</script>
