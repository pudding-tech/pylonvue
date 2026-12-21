import ComponentTokens from '@primeuix/themes/tokens';

// Include PylonVue additions alongside the upstream theme metadata.
export default {
    ...ComponentTokens,
    panel: {
        ...ComponentTokens.panel,
        tokens: [
            ...Object.values(ComponentTokens.panel.tokens),
            {
                token: 'panel.headerless.content.padding',
                variable: '--p-panel-headerless-content-padding',
                description: 'Padding of headerless panel content. Falls back to panel.header.padding.'
            }
        ]
    }
};
