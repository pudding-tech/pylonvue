import { mount } from '@vue/test-utils';
import { h } from 'vue';
import Panel from './Panel.vue';

describe('Panel.vue', () => {
    let wrapper;

    beforeEach(() => {
        wrapper = mount(Panel, {
            props: {
                header: 'PrimeVue'
            },
            slots: {
                default: '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt</p>'
            }
        });
    });

    afterEach(() => wrapper.unmount());

    it('should exist', () => {
        expect(wrapper.find('.p-panel.p-component').exists()).toBe(true);
        expect(wrapper.find('.p-panel-content').text()).toBe('Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt');
        expect(wrapper.find('.p-panel-title').text()).toBe('PrimeVue');
    });

    it('should be toggleable', async () => {
        await wrapper.setProps({ toggleable: true });

        expect(wrapper.find('.p-panel.p-component').classes()).toContain('p-panel-toggleable');

        await wrapper.vm.toggle({});

        expect(wrapper.emitted().toggle[0]).toEqual([{ originalEvent: {}, value: true }]);
    });
    it.each([undefined, '', '   '])('omits an empty header for %s', async (header) => {
        await wrapper.setProps({ header });

        expect(wrapper.find('.p-panel-header').exists()).toBe(false);
        expect(wrapper.classes()).toContain('p-panel-headerless');
        expect(wrapper.find('.p-panel-content').text()).toContain('Lorem ipsum');
        expect(wrapper.find('.p-panel-content-container').attributes('aria-labelledby')).toBeUndefined();
        expect(wrapper.find('.p-panel-content-container').attributes('role')).toBeUndefined();
    });

    it('updates header rendering when the header prop changes', async () => {
        await wrapper.setProps({ header: undefined });
        expect(wrapper.find('.p-panel-header').exists()).toBe(false);

        await wrapper.setProps({ header: 'Details' });
        expect(wrapper.find('.p-panel-title').text()).toBe('Details');
        expect(wrapper.classes()).not.toContain('p-panel-headerless');
        const content = wrapper.find('.p-panel-content-container');

        expect(content.attributes('role')).toBe('region');
        expect(wrapper.find(`[id="${content.attributes('aria-labelledby')}"]`).exists()).toBe(true);

        await wrapper.setProps({ header: '' });
        expect(wrapper.find('.p-panel-header').exists()).toBe(false);
    });

    it('keeps a custom header without a header prop', () => {
        wrapper.unmount();
        wrapper = mount(Panel, { slots: { header: '<h2>Custom header</h2>', default: '<p>Content</p>' } });

        expect(wrapper.find('.p-panel-header h2').text()).toBe('Custom header');
        expect(wrapper.classes()).not.toContain('p-panel-headerless');
    });

    it('keeps icon actions without a title', () => {
        wrapper.unmount();
        wrapper = mount(Panel, { slots: { icons: '<button type="button">Settings</button>', default: '<p>Content</p>' } });

        expect(wrapper.find('.p-panel-header button').text()).toBe('Settings');
        expect(wrapper.classes()).not.toContain('p-panel-headerless');
    });

    it('keeps toggle controls without a title and preserves keyboard toggling', async () => {
        await wrapper.setProps({ header: undefined, toggleable: true, toggleButtonProps: { 'aria-label': 'Toggle details' } });

        expect(wrapper.find('.p-panel-header').exists()).toBe(true);
        expect(wrapper.classes()).not.toContain('p-panel-headerless');
        const button = wrapper.find('.p-panel-toggle-button');

        expect(button.attributes('aria-label')).toBe('Toggle details');
        expect(button.attributes('aria-expanded')).toBe('true');

        await button.trigger('keydown', { code: 'NumpadEnter' });
        expect(button.attributes('aria-expanded')).toBe('false');
        expect(wrapper.emitted()['update:collapsed'][0]).toEqual([true]);
    });

    it('updates a conditional header slot without stale headerless styling', async () => {
        wrapper.unmount();
        wrapper = mount({
            components: { Panel },
            data: () => ({ showHeader: false }),
            template: '<Panel><template v-if="showHeader" #header>Conditional header</template><p>Content</p></Panel>'
        });

        expect(wrapper.find('.p-panel-header').exists()).toBe(false);
        expect(wrapper.find('.p-panel').classes()).toContain('p-panel-headerless');
        await wrapper.setData({ showHeader: true });
        expect(wrapper.find('.p-panel-header').text()).toBe('Conditional header');
        expect(wrapper.find('.p-panel').classes()).not.toContain('p-panel-headerless');
        await wrapper.setData({ showHeader: false });
        expect(wrapper.find('.p-panel-header').exists()).toBe(false);
        expect(wrapper.find('.p-panel').classes()).toContain('p-panel-headerless');
    });

    it('retains a footer without creating an empty header', () => {
        wrapper.unmount();
        wrapper = mount(Panel, { slots: { default: '<p>Content</p>', footer: '<button>Save</button>' } });

        expect(wrapper.find('.p-panel-header').exists()).toBe(false);
        expect(wrapper.find('.p-panel-footer button').text()).toBe('Save');
    });

    it('does not add styled classes or inline padding in unstyled mode', async () => {
        await wrapper.setProps({ header: undefined, unstyled: true });

        expect(wrapper.find('[data-pc-section="header"]').exists()).toBe(false);
        expect(wrapper.classes()).not.toContain('p-panel-headerless');
        expect(wrapper.find('[data-pc-section="content"]').attributes('style')).toBeUndefined();
    });

    it('preserves the separate toggle button by default', async () => {
        await wrapper.setProps({ toggleable: true });
        await wrapper.find('.p-panel-title').trigger('click');

        expect(wrapper.emitted().toggle).toBeUndefined();
        expect(wrapper.find('.p-panel-header-toggle-button').exists()).toBe(false);
        await wrapper.find('.p-panel-toggle-button').trigger('click');
        expect(wrapper.emitted()['update:collapsed']).toEqual([[true]]);
    });

    it('requires toggleable for the header button', async () => {
        await wrapper.setProps({ toggleOnHeader: true });

        expect(wrapper.find('.p-panel-header-toggle-button').exists()).toBe(false);
        expect(wrapper.classes()).not.toContain('p-panel-toggle-on-header');
    });

    it.each([false, true])('renders one header button for collapsed=%s and toggles it from its title', async (collapsed) => {
        await wrapper.setProps({ header: 'Details', toggleable: true, toggleOnHeader: true, collapsed });
        const button = wrapper.find('.p-panel-header-toggle-button');
        const content = wrapper.find('.p-panel-content-container');

        expect(button.element.tagName).toBe('BUTTON');
        expect(button.attributes('type')).toBe('button');
        expect(button.attributes('aria-label')).toBe('Details');
        expect(button.attributes('aria-controls')).toBe(content.attributes('id'));
        expect(button.attributes('aria-expanded')).toBe(String(!collapsed));
        expect(content.attributes('aria-labelledby')).toBe(button.attributes('id'));
        expect(wrapper.findAll('button')).toHaveLength(1);
        expect(wrapper.find('.p-panel-toggle-button').exists()).toBe(false);

        const event = new MouseEvent('click', { bubbles: true });

        wrapper.find('.p-panel-title').element.dispatchEvent(event);
        await wrapper.vm.$nextTick();
        expect(wrapper.emitted()['update:collapsed']).toEqual([[!collapsed]]);
        expect(wrapper.emitted().toggle).toEqual([[{ originalEvent: event, value: !collapsed }]]);
        expect(button.attributes('aria-expanded')).toBe(String(collapsed));
        expect(content.element.style.display).toBe(collapsed ? '' : 'none');
    });

    it('keeps the plus/minus decorative and toggles once when clicking the icon', async () => {
        await wrapper.setProps({ toggleable: true, toggleOnHeader: true });
        const icon = wrapper.find('.p-panel-toggle-icon');

        expect(icon.attributes('aria-hidden')).toBe('true');
        expect(icon.attributes('tabindex')).toBeUndefined();
        expect(icon.find('button').exists()).toBe(false);
        await icon.find('svg path').trigger('click');
        expect(wrapper.emitted()['update:collapsed']).toEqual([[true]]);
        expect(wrapper.findAll('button')).toHaveLength(1);
    });

    it.each(['Enter', 'NumpadEnter', 'Space'])('toggles the header once with %s', async (code) => {
        await wrapper.setProps({ toggleable: true, toggleOnHeader: true });
        const button = wrapper.find('.p-panel-header-toggle-button');
        const event = new KeyboardEvent('keydown', { code, bubbles: true, cancelable: true });

        button.element.dispatchEvent(event);
        await wrapper.vm.$nextTick();
        expect(event.defaultPrevented).toBe(true);
        expect(wrapper.emitted()['update:collapsed']).toEqual([[true]]);
        expect(button.attributes('aria-expanded')).toBe('false');
    });

    it('synchronizes collapsed updates and restores the original button when opted out', async () => {
        await wrapper.setProps({ toggleable: true, toggleOnHeader: true, collapsed: true });
        await wrapper.find('.p-panel-header-toggle-button').trigger('click');
        expect(wrapper.emitted()['update:collapsed']).toEqual([[false]]);

        await wrapper.setProps({ collapsed: false });
        await wrapper.setProps({ collapsed: true });
        expect(wrapper.find('.p-panel-header-toggle-button').attributes('aria-expanded')).toBe('false');
        await wrapper.setProps({ toggleOnHeader: false });
        expect(wrapper.find('.p-panel-header-toggle-button').exists()).toBe(false);
        expect(wrapper.find('.p-panel-toggle-button').exists()).toBe(true);
        expect(wrapper.classes()).not.toContain('p-panel-toggle-on-header');
    });

    it('keeps custom action controls outside the header button', async () => {
        let actionCount = 0;

        wrapper.unmount();
        wrapper = mount(Panel, {
            props: { toggleable: true, toggleOnHeader: true },
            slots: {
                header: '<strong>Project details</strong>',
                icons: () => [h('button', { class: 'header-action', onClick: () => actionCount++ }, [h('span', 'Settings')]), h('input', { class: 'header-input' })]
            }
        });

        const button = wrapper.find('.p-panel-header-toggle-button');

        expect(button.text()).toBe('Project details');
        expect(button.find('button, input').exists()).toBe(false);
        expect(button.attributes('aria-label')).toBeUndefined();
        expect(wrapper.find('.p-panel-header-actions').element.parentElement).toBe(wrapper.find('.p-panel-header').element);
        await wrapper.find('.header-action span').trigger('click');
        await wrapper.find('.header-input').trigger('click');
        expect(actionCount).toBe(1);
        expect(wrapper.emitted().toggle).toBeUndefined();
    });

    it('uses the icon slot in header mode and keeps custom toggle buttons for the original mode', async () => {
        wrapper.unmount();
        wrapper = mount(Panel, {
            props: { header: 'Details', toggleable: true, toggleOnHeader: true },
            slots: {
                toggleicon: ({ collapsed }) => h('span', { class: 'custom-icon' }, collapsed ? 'Expand' : 'Collapse'),
                togglebutton: ({ toggleCallback }) => h('button', { class: 'custom-toggle', onClick: toggleCallback }, 'Toggle')
            }
        });

        expect(wrapper.find('.custom-icon').text()).toBe('Collapse');
        expect(wrapper.find('.custom-toggle').exists()).toBe(false);
        await wrapper.find('.custom-icon').trigger('click');
        expect(wrapper.find('.custom-icon').text()).toBe('Expand');
        expect(wrapper.emitted()['update:collapsed']).toEqual([[true]]);

        await wrapper.setProps({ toggleOnHeader: false });
        await wrapper.find('.custom-toggle').trigger('click');
        expect(wrapper.emitted()['update:collapsed']).toEqual([[true], [false]]);
    });

    it('respects disabled header buttons, custom labels, and prevented clicks', async () => {
        await wrapper.setProps({ toggleable: true, toggleOnHeader: true, toggleButtonProps: { disabled: true, 'aria-label': 'Toggle details' } });
        let button = wrapper.find('.p-panel-header-toggle-button');

        expect(button.attributes('disabled')).toBeDefined();
        expect(button.attributes('aria-label')).toBe('Toggle details');
        await wrapper.find('.p-panel-title').trigger('click');
        await button.trigger('keydown', { code: 'Enter' });
        expect(wrapper.emitted().toggle).toBeUndefined();

        await wrapper.setProps({ toggleButtonProps: { disabled: false } });
        button = wrapper.find('.p-panel-header-toggle-button');
        const event = new MouseEvent('click', { bubbles: true, cancelable: true });

        event.preventDefault();
        button.element.dispatchEvent(event);
        await wrapper.vm.$nextTick();
        expect(wrapper.emitted().toggle).toBeUndefined();
    });

    it('retains a usable native header button in unstyled mode', async () => {
        await wrapper.setProps({ toggleable: true, toggleOnHeader: true, unstyled: true });
        const button = wrapper.find('button');

        expect(button.text()).toBe('PrimeVue');
        expect(wrapper.findAll('button')).toHaveLength(1);
        expect(button.attributes('style')).toBeUndefined();
        await button.trigger('click');
        expect(wrapper.emitted()['update:collapsed']).toEqual([[true]]);
    });
});
