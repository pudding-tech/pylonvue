import PrimeVueService from '@primevue/core/service';
import { mount } from '@vue/test-utils';
import Ripple from './Ripple';

function pointerDown(el, { pointerType = 'touch', isPrimary = true, button = 0 } = {}) {
    const event = new MouseEvent('pointerdown', { bubbles: true, cancelable: true, button, clientX: 25, clientY: 30 });

    // jsdom does not provide PointerEvent in the supported test environment.
    Object.defineProperties(event, { pointerType: { value: pointerType }, isPrimary: { value: isPrimary } });
    el.dispatchEvent(event);

    return event;
}

describe('Ripple', () => {
    let wrapper;

    function mountRipple({ ripple = true, unstyled = false } = {}) {
        wrapper = mount(
            {
                data: () => ({ label: 'Default' }),
                template: '<div class="card p-ripple" v-ripple>{{ label }}</div>'
            },
            {
                global: {
                    mocks: { $primevue: { config: { ripple, unstyled } } },
                    directives: { Ripple }
                }
            }
        );

        return wrapper;
    }

    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        wrapper?.unmount();
        wrapper = undefined;
        vi.clearAllTimers();
        vi.useRealTimers();
        vi.restoreAllMocks();
    });

    it('should create an inactive, decorative ink element', () => {
        mountRipple();

        const ink = wrapper.get('.p-ink');

        expect(ink.attributes('data-p-ink-active')).toBe('false');
        expect(ink.attributes('aria-hidden')).toBe('true');
        expect(ink.attributes('role')).toBe('presentation');
    });

    it.each(['touch', 'mouse', 'pen'])('should start immediately on %s pointerdown without waiting for release', (pointerType) => {
        mountRipple();

        const event = pointerDown(wrapper.element, { pointerType });
        const ink = wrapper.get('.p-ink');

        expect(ink.classes()).toContain('p-ink-active');
        expect(ink.attributes('data-p-ink-active')).toBe('true');
        expect(event.defaultPrevented).toBe(false);
    });

    it.each([{ button: 1 }, { button: 2 }, { isPrimary: false }])('should ignore non-primary input %j', (options) => {
        mountRipple();
        pointerDown(wrapper.element, options);

        expect(wrapper.get('.p-ink').attributes('data-p-ink-active')).toBe('false');
        expect(vi.getTimerCount()).toBe(0);
    });

    it('should not restart for compatibility mouse events following a touch', () => {
        mountRipple();
        pointerDown(wrapper.element);
        vi.advanceTimersByTime(200);
        wrapper.element.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
        vi.advanceTimersByTime(201);

        expect(wrapper.get('.p-ink').attributes('data-p-ink-active')).toBe('false');
        expect(vi.getTimerCount()).toBe(0);
    });

    it('should end the ripple and clear its fallback timeout on animationend', async () => {
        mountRipple();
        pointerDown(wrapper.element);

        const ink = wrapper.get('.p-ink');

        await ink.trigger('animationend');

        expect(ink.classes()).not.toContain('p-ink-active');
        expect(ink.attributes('data-p-ink-active')).toBe('false');
        expect(vi.getTimerCount()).toBe(0);
    });

    it('should give repeated presses a fresh timeout', () => {
        mountRipple();
        pointerDown(wrapper.element);
        vi.advanceTimersByTime(200);
        pointerDown(wrapper.element);
        vi.advanceTimersByTime(201);

        expect(wrapper.get('.p-ink').attributes('data-p-ink-active')).toBe('true');
        expect(vi.getTimerCount()).toBe(1);

        vi.advanceTimersByTime(200);

        expect(wrapper.get('.p-ink').attributes('data-p-ink-active')).toBe('false');
        expect(vi.getTimerCount()).toBe(0);
    });

    it('should not create a ripple while disabled', () => {
        mountRipple({ ripple: false });
        pointerDown(wrapper.element);

        expect(wrapper.find('[data-p-ink]').exists()).toBe(false);
        expect(vi.getTimerCount()).toBe(0);
    });

    it('should remove listeners and active timeouts when disabled, then bind once when re-enabled', () => {
        mountRipple();
        pointerDown(wrapper.element);

        const oldInk = wrapper.get('.p-ink').element;
        const setOldAttribute = vi.spyOn(oldInk, 'setAttribute');

        PrimeVueService.emit('config:ripple:change', { newValue: false, oldValue: true });
        oldInk.dispatchEvent(new Event('animationend'));
        pointerDown(wrapper.element);

        expect(wrapper.find('.p-ink').exists()).toBe(false);
        expect(wrapper.attributes('data-pd-ripple')).toBeUndefined();
        expect(vi.getTimerCount()).toBe(0);
        expect(setOldAttribute).not.toHaveBeenCalled();

        PrimeVueService.emit('config:ripple:change', { newValue: true, oldValue: false });
        PrimeVueService.emit('config:ripple:change', { newValue: true, oldValue: true });

        const ink = wrapper.get('.p-ink').element;
        const setAttribute = vi.spyOn(ink, 'setAttribute');

        pointerDown(wrapper.element);

        expect(setAttribute.mock.calls.filter(([name, value]) => name === 'data-p-ink-active' && value === 'true')).toHaveLength(1);
        expect(vi.getTimerCount()).toBe(1);
    });

    it('should remove both listeners and active timeouts on unmount, including after a component update', async () => {
        mountRipple();
        pointerDown(wrapper.element);
        await wrapper.setData({ label: 'Updated' });

        const host = wrapper.element;
        const ink = wrapper.get('.p-ink').element;
        const removeHostListener = vi.spyOn(host, 'removeEventListener');
        const removeInkListener = vi.spyOn(ink, 'removeEventListener');
        const setAttribute = vi.spyOn(ink, 'setAttribute');

        wrapper.unmount();
        wrapper = undefined;
        ink.dispatchEvent(new Event('animationend'));
        pointerDown(host);

        expect(removeHostListener).toHaveBeenCalledWith('pointerdown', expect.any(Function));
        expect(removeInkListener).toHaveBeenCalledWith('animationend', expect.any(Function));
        expect(setAttribute).not.toHaveBeenCalled();
        expect(host.querySelector('[data-p-ink]')).toBeNull();
        expect(vi.getTimerCount()).toBe(0);
    });

    it('should preserve unstyled mode while activating the ink on touch', () => {
        mountRipple({ unstyled: true });
        pointerDown(wrapper.element);

        const ink = wrapper.get('[data-p-ink]');

        expect(ink.attributes('data-p-ink-active')).toBe('true');
        expect(ink.classes()).not.toContain('p-ink');
        expect(ink.classes()).not.toContain('p-ink-active');
    });
});
