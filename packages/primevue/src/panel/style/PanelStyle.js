import { style as panelStyle } from '@primeuix/styles/panel';
import BaseStyle from '@primevue/core/base/style';

const style = ({ dt }) => {
    // An unstyled header Button may not register Button design tokens
    const toggleIconSize = dt('button.icon.only.width', `calc(${dt('icon.size')} + 2 * ${dt('form.field.padding.x')})`);

    return `${panelStyle}
    .p-panel-toggle-on-header > .p-panel-header {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto auto;
        column-gap: ${dt('button.gap', '0.5rem')};
        padding: 0;
    }
    .p-panel-header-toggle-button {
        grid-area: 1 / 1 / 2 / 4;
        display: grid;
        grid-template-columns: subgrid;
        align-items: center;
        box-sizing: border-box;
        width: 100%;
        margin: 0;
        border: 0;
        border-radius: ${dt('panel.border.radius')};
        padding: ${dt('panel.toggleable.header.padding')};
        background: transparent;
        color: inherit;
        font: inherit;
        text-align: start;
        cursor: pointer;
        transition: background ${dt('transition.duration')};
    }
    .p-panel-header-toggle-button:not(:disabled):hover,
    .p-panel-header-toggle-button:not(:disabled):active {
        background: ${dt('content.hover.background')};
    }
    .p-panel-header-toggle-button:focus-visible {
        outline-width: ${dt('focus.ring.width')};
        outline-style: ${dt('focus.ring.style')};
        outline-color: ${dt('focus.ring.color')};
        outline-offset: ${dt('focus.ring.offset')};
    }
    .p-panel-header-toggle-button:disabled {
        opacity: ${dt('disabled.opacity')};
        cursor: default;
    }
    .p-panel-header-content {
        grid-column: 1;
        min-width: 0;
    }
    .p-panel-toggle-icon {
        grid-column: 3;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: ${toggleIconSize};
        height: ${toggleIconSize};
    }
    .p-panel-toggle-on-header > .p-panel-header > .p-panel-header-actions {
        grid-area: 1 / 2;
        position: relative;
        z-index: 1;
    }
    .p-panel-toggleable > .p-panel-content-container > .p-panel-content-wrapper > .p-panel-content {
        padding-top: ${dt('panel.toggleable.content.padding.top', '0')};
    }
    .p-panel-toggle-on-header > .p-panel-content-container > .p-panel-content-wrapper > .p-panel-content {
        padding-top: ${dt('panel.toggleable.content.padding.top', '0.5rem')};
    }
    .p-panel-headerless > .p-panel-content-container > .p-panel-content-wrapper > .p-panel-content {
        padding: ${dt('panel.headerless.content.padding', dt('panel.header.padding'))};
    }
`;
};

const classes = {
    root: ({ props, instance }) => [
        'p-panel p-component',
        {
            'p-panel-toggleable': props.toggleable,
            'p-panel-toggle-on-header': props.toggleable && props.toggleOnHeader,
            'p-panel-headerless': !instance.hasHeader()
        }
    ],
    header: 'p-panel-header',
    title: 'p-panel-title',
    headerActions: 'p-panel-header-actions',
    pcHeaderToggleButton: 'p-panel-header-toggle-button',
    headerContent: 'p-panel-header-content',
    toggleIcon: 'p-panel-toggle-icon',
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
