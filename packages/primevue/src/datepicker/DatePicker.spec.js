import { mount } from '@vue/test-utils';
import PrimeVue from 'primevue/config';
import DatePicker from './DatePicker.vue';

describe('DatePicker.vue', () => {
    let wrapper;

    beforeEach(() => {
        wrapper = mount(DatePicker, {
            global: {
                plugins: [PrimeVue],
                stubs: {
                    teleport: true
                }
            },
            props: {
                modelValue: ''
            }
        });
    });

    afterEach(() => {
        wrapper.unmount();
    });

    it.each([
        { code: 'Enter', valid: true },
        { code: 'NumpadEnter', valid: true },
        { code: 'Enter', valid: false },
        { code: 'NumpadEnter', valid: false }
    ])('should validate typed dates consistently with $code (valid: $valid)', async ({ code, valid }) => {
        await wrapper.setProps({ dateFormat: 'dd-mm-yy', showTime: true, hourFormat: '24' });

        const input = wrapper.find('input');

        await input.trigger('focus');
        expect(wrapper.vm.overlayVisible).toBe(true);

        input.element.value = valid ? '18-12-2026 14:30' : 'invalid';
        await input.trigger('keydown', { key: 'Enter', code });

        expect(wrapper.vm.overlayVisible).toBe(!valid);
        expect(wrapper.emitted('keydown').at(-1)[0].code).toBe(code);
    });

    it('should exist', async () => {
        expect(wrapper.find('.p-datepicker.p-component').exists()).toBe(true);
        expect(wrapper.find('.p-datepicker-input').exists()).toBe(true);

        let input = wrapper.find('.p-datepicker-input');

        await input.trigger('focus');

        expect(wrapper.find('.p-datepicker.p-component').exists()).toBe(true);
        expect(wrapper.find('.p-datepicker-today').exists()).toBe(true);
        expect(wrapper.find('.p-datepicker-prev-button').exists()).toBe(true);
        expect(wrapper.find('.p-datepicker-prev-next').exists()).toBe(false);
        expect(wrapper.find('.p-datepicker-today').text()).toEqual(new Date().getDate().toString());
    });

    it('should select a date', async () => {
        await wrapper.setProps({ inline: true });

        const event = { day: 8, month: 2, year: 2022, today: false, selectable: true };

        const onDateSelect = vi.spyOn(wrapper.vm, 'onDateSelect');

        await wrapper.vm.onDateSelect({ currentTarget: { focus: () => {} } }, event);
        expect(onDateSelect).toHaveBeenCalled();
    });

    it('should calculate the correct view date when in range mode', async () => {
        const dateOne = new Date();
        const dateTwo = new Date();

        dateTwo.setFullYear(dateOne.getFullYear(), dateOne.getMonth() + 2, dateOne.getDate());
        await wrapper.setProps({ selectionMode: 'range', showTime: true, modelValue: [dateOne, dateTwo] });

        const expectedViewDate = new Date(dateTwo.getFullYear(), dateTwo.getMonth(), 1);

        expect(wrapper.vm.viewDate.getFullYear()).toEqual(expectedViewDate.getFullYear());
        expect(wrapper.vm.viewDate.getMonth()).toEqual(expectedViewDate.getMonth());
    });

    it('should open a year view when there is selected date (fix: #6203)', async () => {
        const dateOne = new Date();

        dateOne.setFullYear(1988, 9, 10);

        await wrapper.setProps({ modelValue: dateOne });

        const input = wrapper.find('.p-datepicker-input');

        await input.trigger('focus');

        const yearSelectButton = wrapper.find('.p-datepicker .p-datepicker-select-year');

        expect(yearSelectButton.exists()).toBe(true);
        expect(yearSelectButton.text()).toBe('1988');

        await yearSelectButton.trigger('click');

        expect(wrapper.find('.p-datepicker-decade').exists()).toBe(true);
        expect(wrapper.find('.p-datepicker-decade').text()).toBe('1980 - 1989');
    });

    it('should not show other months when showOtherMonths is false', async () => {
        const dateOne = new Date();

        dateOne.setFullYear(1988, 5, 15);

        await wrapper.setProps({ modelValue: dateOne, showOtherMonths: false });

        const input = wrapper.find('.p-datepicker-input');

        await input.trigger('focus');

        expect(wrapper.find('.p-datepicker-other-month span').exists()).toBe(false);

        await input.trigger('blur');

        await wrapper.setProps({ showOtherMonths: true });

        await input.trigger('focus');

        expect(wrapper.find('.p-datepicker-other-month span').exists()).toBe(true);
    });

    it('should correctly set the year when view="year" and value is set via the input', async () => {
        const dateOne = new Date();
        const dateTwo = new Date();

        dateTwo.setFullYear(1988, 5, 15);

        await wrapper.setProps({ view: 'year', dateFormat: 'yy', modelValue: dateOne });

        const input = wrapper.find('.p-datepicker-input');

        await input.trigger('focus');

        expect(wrapper.find('.p-datepicker-decade').exists()).toBe(true);
        expect(wrapper.find('.p-datepicker-decade').text()).toBe('2020 - 2029');

        await wrapper.setProps({ modelValue: dateTwo });

        expect(wrapper.find('.p-datepicker-decade').text()).toBe('1980 - 1989');
    });

    it.each([false, true])('should initialize an empty clock without selecting a date (timeOnly: %s)', async (timeOnly) => {
        const defaultTime = new Date(2000, 0, 1, 0, 0, 0);
        const timestamp = defaultTime.getTime();

        await wrapper.setProps({ modelValue: null, showTime: !timeOnly, timeOnly, defaultTime });
        await wrapper.find('input').trigger('focus');

        expect(wrapper.vm.currentHour).toBe(0);
        expect(wrapper.vm.currentMinute).toBe(0);
        expect(wrapper.vm.currentSecond).toBe(0);
        expect(wrapper.vm.currentYear).toBe(new Date().getFullYear());
        expect(wrapper.find('input').element.value).toBe('');
        expect(wrapper.emitted('update:modelValue')).toBeUndefined();
        expect(defaultTime.getTime()).toBe(timestamp);
    });

    it('should apply the default time when selecting a date', async () => {
        await wrapper.setProps({ modelValue: null, showTime: true, defaultTime: new Date(2000, 0, 1, 8, 15, 30), showSeconds: true });
        await wrapper.vm.onDateSelect({ currentTarget: { focus: () => {} } }, { day: 8, month: 3, year: 2026, selectable: true });

        const value = wrapper.emitted('update:modelValue').at(-1)[0];

        expect([value.getFullYear(), value.getMonth(), value.getDate()]).toEqual([2026, 3, 8]);
        expect([value.getHours(), value.getMinutes(), value.getSeconds()]).toEqual([8, 15, 30]);
    });

    it('should preserve selected times and restore the default after clearing', async () => {
        const value = new Date(2026, 3, 8, 14, 35, 45);

        await wrapper.setProps({ modelValue: value, showTime: true, defaultTime: new Date(2000, 0, 1, 0, 0, 0) });
        expect([wrapper.vm.currentHour, wrapper.vm.currentMinute, wrapper.vm.currentSecond]).toEqual([14, 35, 45]);
        await wrapper.setProps({ defaultTime: new Date(2000, 0, 1, 9, 10, 20) });
        expect([wrapper.vm.currentHour, wrapper.vm.currentMinute, wrapper.vm.currentSecond]).toEqual([14, 35, 45]);
        expect(value.getHours()).toBe(14);
        await wrapper.setProps({ modelValue: null });
        expect([wrapper.vm.currentHour, wrapper.vm.currentMinute, wrapper.vm.currentSecond]).toEqual([9, 10, 20]);
    });

    it.each([
        { hour: 0, displayed: 0, pm: false },
        { hour: 14, displayed: 2, pm: true }
    ])('should support a 12-hour default time ($hour)', async ({ hour, displayed, pm }) => {
        await wrapper.setProps({ showTime: true, hourFormat: '12', defaultTime: new Date(2000, 0, 1, hour, 30) });

        expect(wrapper.vm.currentHour).toBe(displayed);
        expect(wrapper.vm.pm).toBe(pm);
        expect(wrapper.vm.formattedCurrentHour).toBe(hour === 0 ? 12 : '02');
    });

    it('should respect time steps and update the default for an empty picker', async () => {
        await wrapper.setProps({ showTime: true, stepMinute: 15, stepSecond: 10, defaultTime: new Date(2000, 0, 1, 9, 37, 28) });
        expect([wrapper.vm.currentHour, wrapper.vm.currentMinute, wrapper.vm.currentSecond]).toEqual([9, 30, 20]);
        await wrapper.setProps({ defaultTime: new Date(2000, 0, 1, 10, 17, 48) });
        expect([wrapper.vm.currentHour, wrapper.vm.currentMinute, wrapper.vm.currentSecond]).toEqual([10, 15, 40]);
    });

    it.each([null, new Date(NaN)])('should preserve the original clock fallback without a valid default time (%s)', async (defaultTime) => {
        await wrapper.setProps({ showTime: true, defaultTime });
        const viewDate = wrapper.vm.viewDate;

        expect([wrapper.vm.currentHour, wrapper.vm.currentMinute, wrapper.vm.currentSecond]).toEqual([viewDate.getHours(), viewDate.getMinutes(), viewDate.getSeconds()]);
    });

    it.each([
        { timeOnly: false, showSeconds: false, text: '08-04-2026 14:30', second: 0 },
        { timeOnly: false, showSeconds: true, text: '08-04-2026 14:30:45', second: 45 },
        { timeOnly: true, showSeconds: false, text: '14:30', second: 0 },
        { timeOnly: true, showSeconds: true, text: '14:30:45', second: 45 }
    ])('should retain typed 24-hour input on blur (timeOnly: $timeOnly, showSeconds: $showSeconds)', async ({ timeOnly, showSeconds, text, second }) => {
        await wrapper.setProps({
            modelValue: new Date(2026, 3, 8, 9, 0, 0),
            'onUpdate:modelValue': (value) => wrapper.setProps({ modelValue: value }),
            dateFormat: 'dd-mm-yy',
            hourFormat: '24',
            showTime: !timeOnly,
            timeOnly,
            showSeconds
        });

        const input = wrapper.find('.p-datepicker-input');

        await input.setValue(text);

        const updates = wrapper.emitted('update:modelValue');

        expect(updates).toBeDefined();

        const value = updates[updates.length - 1][0];

        expect(value).toBeInstanceOf(Date);
        expect(value.getHours()).toBe(14);
        expect(value.getMinutes()).toBe(30);
        expect(value.getSeconds()).toBe(second);

        if (!timeOnly) {
            expect(value.getFullYear()).toBe(2026);
            expect(value.getMonth()).toBe(3);
            expect(value.getDate()).toBe(8);
        }

        await input.trigger('blur');

        expect(input.element.value).toBe(text);

        await input.trigger('focus');

        expect(wrapper.vm.currentHour).toBe(14);
        expect(wrapper.vm.currentMinute).toBe(30);
        expect(wrapper.vm.currentSecond).toBe(second);
    });

    it.each([
        { text: '08-04-2026 12:30 AM', hour: 0 },
        { text: '08-04-2026 12:30 PM', hour: 12 },
        { text: '08-04-2026 02:30 pm', hour: 14 }
    ])('should continue parsing 12-hour input: $text', async ({ text, hour }) => {
        await wrapper.setProps({ dateFormat: 'dd-mm-yy', hourFormat: '12', showTime: true });

        const value = wrapper.vm.parseDateTime(text);

        expect(value.getHours()).toBe(hour);
        expect(value.getMinutes()).toBe(30);
    });

    it('should continue parsing localized AM/PM labels', async () => {
        await wrapper.setProps({ dateFormat: 'dd-mm-yy', hourFormat: '12', showTime: true });

        const locale = wrapper.vm.$primevue.config.locale;
        const previousPm = locale.pm;

        try {
            locale.pm = 'nachm.';

            const value = wrapper.vm.parseDateTime('08-04-2026 02:30 NACHM.');

            expect(value.getHours()).toBe(14);
            expect(value.getMinutes()).toBe(30);
        } finally {
            locale.pm = previousPm;
        }
    });

    it('should still require an AM/PM label for 12-hour input', async () => {
        await wrapper.setProps({ dateFormat: 'dd-mm-yy', hourFormat: '12', showTime: true });

        expect(() => wrapper.vm.parseDateTime('08-04-2026 02:30')).toThrow('Invalid Time');
    });
});
