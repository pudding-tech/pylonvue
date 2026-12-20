<template>
    <div :ref="containerRef" class="layout-topbar">
        <div class="layout-topbar-inner">
            <div class="layout-topbar-logo-container">
                <PrimeVueNuxtLink to="/" class="layout-topbar-logo" aria-label="PylonVue home">
                    <span class="text-xl font-bold tracking-tight text-surface-900 dark:text-surface-0">PylonVue</span>
                </PrimeVueNuxtLink>
                <PrimeVueNuxtLink to="/" class="layout-topbar-icon" aria-label="PylonVue home">
                    <span class="text-xl font-bold tracking-tight text-surface-900 dark:text-surface-0">PV</span>
                </PrimeVueNuxtLink>
            </div>

            <ul class="topbar-items">
                <li>
                    <div class="topbar-search-desktop">
                        <AppComponentSearch inputId="header-component-search" compact />
                    </div>
                    <div class="topbar-search-mobile">
                        <button type="button" class="topbar-item" aria-label="Search components" aria-haspopup="dialog" :aria-expanded="searchVisible" @click="searchVisible = true">
                            <i class="pi pi-search" aria-hidden="true"></i>
                        </button>
                    </div>
                    <Dialog v-model:visible="searchVisible" header="Search components" modal dismissableMask :draggable="false" :style="{ width: '32rem', maxWidth: 'calc(100vw - 2rem)' }">
                        <AppComponentSearch v-if="searchVisible" inputId="header-component-search-mobile" autofocus appendTo="body" @navigate="searchVisible = false" />
                    </Dialog>
                </li>
                <li>
                    <a href="https://github.com/pudding-tech/pylonvue" target="_blank" rel="noopener noreferrer" class="topbar-item">
                        <i class="pi pi-github"></i>
                    </a>
                </li>
                <li>
                    <button type="button" class="topbar-item" @click="toggleDarkMode">
                        <i :class="['pi', { 'pi-moon': $appState.darkTheme, 'pi-sun': !$appState.darkTheme }]"></i>
                    </button>
                </li>
                <li>
                    <button
                        v-styleclass="{ selector: '@next', enterFromClass: 'hidden', enterActiveClass: 'px-overlay-enter-active', leaveToClass: 'hidden', leaveActiveClass: 'px-overlay-leave-active', hideOnOutsideClick: true }"
                        type="button"
                        class="topbar-item config-item"
                    >
                        <i class="pi pi-palette"></i>
                    </button>
                    <AppConfigurator />
                </li>
                <li v-if="false">
                    <button type="button" class="topbar-item relative group overflow-hidden !border-transparent" @click="toggleDesigner">
                        <span
                            style="animation-duration: 2s; background: conic-gradient(from 90deg, #f97316, #f59e0b, #eab308, #84cc16, #22c55e, #10b981, #14b8a6, #06b6d4, #0ea5e9, #3b82f6, #6366f1, #8b5cf6, #a855f7, #d946ef, #ec4899, #f43f5e)"
                            class="absolute -top-5 -left-5 w-20 h-20 animate-spin"
                        ></span>
                        <span style="inset: 1px; border-radius: 4px" class="absolute z-2 bg-surface-0 dark:bg-surface-900 transition-all"></span>
                        <i class="pi pi-cog z-10"></i>
                    </button>
                </li>
                <li>
                    <button
                        v-styleclass="{ selector: '@next', enterFromClass: 'hidden', enterActiveClass: 'px-overlay-enter-active', leaveToClass: 'hidden', leaveActiveClass: 'px-overlay-leave-active', hideOnOutsideClick: true }"
                        type="button"
                        style="max-width: 8rem"
                        class="topbar-item version-item"
                    >
                        <span class="version-text">{{ versions[0].name }}</span>
                        <span class="version-icon pi pi-angle-down"></span>
                    </button>

                    <div class="versions-panel hidden">
                        <ul>
                            <li v-for="version in versions" :key="version.version" role="none">
                                <a :href="version.url">
                                    <span>PylonVue {{ version.name }}</span>
                                </a>
                            </li>
                        </ul>
                    </div>
                </li>
                <li v-if="showMenuButton" class="menu-button">
                    <button type="button" class="topbar-item menu-button" @click="onMenuButtonClick" aria-haspopup aria-label="Menu">
                        <i class="pi pi-bars"></i>
                    </button>
                </li>
            </ul>
        </div>
    </div>
</template>

<script>
import EventBus from '@/app/AppEventBus';
import pkg from '@/package.json';
import AppComponentSearch from './AppComponentSearch.vue';

export default {
    components: { AppComponentSearch },
    emits: ['menubutton-click'],
    outsideClickListener: null,
    props: {
        showMenuButton: {
            type: Boolean,
            default: true
        }
    },
    data() {
        return {
            searchVisible: false,
            versions: [{ name: `v${pkg.version}`, url: 'https://www.npmjs.com/package/pylonvue' }]
        };
    },
    scrollListener: null,
    container: null,
    mounted() {
        this.bindScrollListener();
    },
    beforeUnmount() {
        if (this.scrollListener) {
            this.unbindScrollListener();
        }
    },
    methods: {
        onMenuButtonClick(event) {
            this.$emit('menubutton-click', event);
        },
        toggleDarkMode() {
            EventBus.emit('dark-mode-toggle', { dark: !this.$appState.darkTheme });
        },
        bindScrollListener() {
            if (!this.scrollListener) {
                if (this.container) {
                    this.scrollListener = () => {
                        if (window.scrollY > 0) this.container.classList.add('layout-topbar-sticky');
                        else this.container.classList.remove('layout-topbar-sticky');
                    };
                }
            }

            window.addEventListener('scroll', this.scrollListener);
        },
        unbindScrollListener() {
            if (this.scrollListener) {
                window.removeEventListener('scroll', this.scrollListener);
                this.scrollListener = null;
            }
        },
        bindOutsideClickListener() {
            if (!this.outsideClickListener) {
                this.outsideClickListener = (event) => {
                    if (this.isOutsideTopbarMenuClicked(event)) {
                        this.unbindOutsideClickListener();
                    }
                };

                document.addEventListener('click', this.outsideClickListener);
            }
        },
        unbindOutsideClickListener() {
            if (this.outsideClickListener) {
                document.removeEventListener('click', this.outsideClickListener);
                this.outsideClickListener = null;
            }
        },
        isOutsideTopbarMenuClicked(event) {
            return !(this.$refs.topbarMenu.isSameNode(event.target) || this.$refs.topbarMenu.contains(event.target));
        },
        containerRef(el) {
            this.container = el;
        },
        toggleDesigner() {
            this.$appState.designer.active = !this.$appState.designer.active;
        }
    }
};
</script>

<style scoped>
.topbar-search-desktop {
    width: 16rem;
}

.topbar-search-mobile {
    display: none;
}

@media (max-width: 767px) {
    .topbar-search-desktop {
        display: none;
    }

    .topbar-search-mobile {
        display: block;
    }
}
</style>
