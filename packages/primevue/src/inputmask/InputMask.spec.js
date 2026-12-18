import { mount } from '@vue/test-utils';
import InputMask from './InputMask.vue';

describe('InputMask.vue', () => {
    it('should exist', async () => {
        const wrapper = mount(InputMask, {
            props: {
                modelValue: null,
                mask: '99-999999',
                placeholder: '99-999999'
            }
        });

        expect(wrapper.find('.p-inputmask.p-component').exists()).toBe(true);
        expect(wrapper.find('.p-inputmask.p-component').attributes().placeholder).toBe('99-999999');

        const event = { target: { value: '1' } };

        await wrapper.vm.onInput(event);

        expect(wrapper.emitted()['update:modelValue'][0]).toEqual(['1']);
    });

    it('keydown event', async () => {
        const wrapper = mount(InputMask, {
            props: {
                modelValue: null,
                mask: '99/99/9999'
            }
        });

        const event = { target: { value: '1' } };

        await wrapper.vm.onKeyDown(event);

        expect(wrapper.emitted().keydown[0]).toEqual([event]);
    });
});

describe('InputMask Enter keys', () => {
    it.each(['Enter', 'NumpadEnter'])('should commit and blur without filtering %s as input', async (code) => {
        const wrapper = mount(InputMask, { props: { modelValue: '12-34', mask: '99-99' } });

        try {
            const input = wrapper.find('input');
            const blur = vi.spyOn(input.element, 'blur').mockImplementation(() => {});
            const update = vi.spyOn(wrapper.vm, 'updateModelValue');
            const keydown = new KeyboardEvent('keydown', { key: 'Enter', code, bubbles: true, cancelable: true });
            const keypress = new KeyboardEvent('keypress', { key: 'Enter', code, bubbles: true, cancelable: true });

            input.element.setSelectionRange(0, 2);
            input.element.dispatchEvent(keydown);
            input.element.dispatchEvent(keypress);

            expect(blur).toHaveBeenCalledOnce();
            expect(update).toHaveBeenCalledWith('12-34');
            expect(keydown.defaultPrevented).toBe(false);
            expect(keypress.defaultPrevented).toBe(false);
            expect(input.element.value).toBe('12-34');
            expect(input.element.selectionStart).toBe(0);
            expect(input.element.selectionEnd).toBe(2);
        } finally {
            wrapper.unmount();
        }
    });
});
