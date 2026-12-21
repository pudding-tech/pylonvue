import { mount } from '@vue/test-utils';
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
});
