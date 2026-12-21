import { style as panelStyle } from '@primeuix/styles/panel';
import BaseStyle from '@primevue/core/base/style';

const style = ({ dt }) => `${panelStyle}
    .p-panel-headerless > .p-panel-content-container > .p-panel-content-wrapper > .p-panel-content {
        padding: ${dt('panel.headerless.content.padding', dt('panel.header.padding'))};
    }
`;

const classes = {
    root: ({ props, instance }) => [
        'p-panel p-component',
        {
            'p-panel-toggleable': props.toggleable,
            'p-panel-headerless': !instance.hasHeader()
        }
    ],
    header: 'p-panel-header',
    title: 'p-panel-title',
    headerActions: 'p-panel-header-actions',
    pcToggleButton: 'p-panel-toggle-button',
    contentContainer: 'p-panel-content-container',
    contentWrapper: 'p-panel-content-wrapper',
    content: 'p-panel-content',
    footer: 'p-panel-footer'
};

export default BaseStyle.extend({
    name: 'panel',
    style,
    classes
});
