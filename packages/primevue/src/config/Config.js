import PrimeVue from '@primevue/core/config';

export * from '@primevue/core/config';
export { usePrimeVue as usePylonVue } from '@primevue/core/config';

export default {
    install(app, options) {
        app.use(PrimeVue, options);
        app.config.globalProperties.$pylonvue = app.config.globalProperties.$primevue;
    }
};
