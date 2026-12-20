<template>
    <DocSectionText v-bind="$attrs">
        <p>If your application uses a Content Security Policy with style nonces, pass the request's nonce through <i>csp.nonce</i>. PylonVue applies it to dynamically generated style elements.</p>
    </DocSectionText>
    <DocSectionCode :code="code" hideToggleCode hideStackBlitz importCode />
</template>

<script>
export default {
    data() {
        return {
            code: {
                basic: `
app.use(PylonVue, {
    csp: {
        nonce: nonceFromServer
    }
});
`
            }
        };
    }
};
</script>
