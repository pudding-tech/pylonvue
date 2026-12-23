<template>
    <div :class="cx('root')" :data-p="dataP" v-bind="ptmi('root')">
        <div v-if="hasHeader()" :class="cx('header')" :data-p="dataP" v-bind="ptm('header')">
            <template v-if="isHeaderToggle">
                <Button
                    :id="$id + '_header'"
                    :class="cx('pcHeaderToggleButton')"
                    :aria-label="buttonAriaLabel"
                    :aria-controls="$id + '_content'"
                    :aria-expanded="!d_collapsed"
                    @click="onHeaderToggle"
                    @keydown="onKeyDown"
                    v-bind="toggleButtonProps"
                    :unstyled="true"
                    :pt="ptm('pcHeaderToggleButton')"
                >
                    <span :class="cx('headerContent')" v-bind="ptm('headerContent')">
                        <slot :id="$id + '_title'" name="header" :class="cx('title')" :collapsed="d_collapsed">
                            <span v-if="header" :id="$id + '_title'" :class="cx('title')" v-bind="ptm('title')">{{ header }}</span>
                        </slot>
                    </span>
                    <span :class="cx('toggleIcon')" aria-hidden="true" v-bind="ptm('toggleIcon')">
                        <slot :name="$slots.toggleicon ? 'toggleicon' : 'togglericon'" :collapsed="d_collapsed">
                            <component :is="d_collapsed ? 'PlusIcon' : 'MinusIcon'" />
                        </slot>
                    </span>
                </Button>
                <div v-if="$slots.icons" :class="cx('headerActions')" v-bind="ptm('headerActions')">
                    <slot name="icons"></slot>
                </div>
            </template>
            <template v-else>
                <slot :id="$id + '_header'" name="header" :class="cx('title')" :collapsed="d_collapsed">
                    <span v-if="header" :id="$id + '_header'" :class="cx('title')" v-bind="ptm('title')">{{ header }}</span>
                </slot>
                <div :class="cx('headerActions')" v-bind="ptm('headerActions')">
                    <slot name="icons"></slot>
                    <slot v-if="toggleable" name="togglebutton" :collapsed="d_collapsed" :toggleCallback="(event) => toggle(event)" :keydownCallback="(event) => onKeyDown(event)">
                        <Button
                            :id="$id + '_header'"
                            :class="cx('pcToggleButton')"
                            :aria-label="buttonAriaLabel"
                            :aria-controls="$id + '_content'"
                            :aria-expanded="!d_collapsed"
                            :unstyled="unstyled"
                            @click="toggle($event)"
                            @keydown="onKeyDown($event)"
                            v-bind="toggleButtonProps"
                            :pt="ptm('pcToggleButton')"
                        >
                            <template #icon="slotProps">
                                <!--TODO: togglericon deprecated since v4.0-->
                                <slot :name="$slots.toggleicon ? 'toggleicon' : 'togglericon'" :collapsed="d_collapsed">
                                    <component :is="d_collapsed ? 'PlusIcon' : 'MinusIcon'" :class="slotProps.class" v-bind="ptm('pcToggleButton')['icon']" />
                                </slot>
                            </template>
                        </Button>
                    </slot>
                </div>
            </template>
        </div>
        <transition name="p-collapsible" v-bind="ptm('transition')">
            <div v-show="!d_collapsed" :id="$id + '_content'" :class="cx('contentContainer')" :role="hasHeader() ? 'region' : undefined" :aria-labelledby="hasHeader() ? $id + '_header' : undefined" v-bind="ptm('contentContainer')">
                <div :class="cx('contentWrapper')" v-bind="ptm('contentWrapper')">
                    <div :class="cx('content')" v-bind="ptm('content')">
                        <slot></slot>
                    </div>
                    <div v-if="$slots.footer" :class="cx('footer')" v-bind="ptm('footer')">
                        <slot name="footer"></slot>
                    </div>
                </div>
            </div>
        </transition>
    </div>
</template>

<script>
import { cn } from '@primeuix/utils';
import MinusIcon from '@primevue/icons/minus';
import PlusIcon from '@primevue/icons/plus';
import Button from 'primevue/button';
import Ripple from 'primevue/ripple';
import BasePanel from './BasePanel.vue';

export default {
    name: 'Panel',
    extends: BasePanel,
    inheritAttrs: false,
    emits: ['update:collapsed', 'toggle'],
    data() {
        return {
            d_collapsed: this.collapsed
        };
    },
    watch: {
        collapsed(newValue) {
            this.d_collapsed = newValue;
        }
    },
    methods: {
        hasHeader() {
            return Boolean(this.header?.trim() || this.$slots.header || this.$slots.icons || this.toggleable);
        },
        toggle(event) {
            this.d_collapsed = !this.d_collapsed;
            this.$emit('update:collapsed', this.d_collapsed);
            this.$emit('toggle', {
                originalEvent: event,
                value: this.d_collapsed
            });
        },
        onHeaderToggle(event) {
            if (!this.toggleButtonProps?.disabled && !event.defaultPrevented) {
                this.toggle(event);
            }
        },
        onKeyDown(event) {
            if (!this.toggleButtonProps?.disabled && !event.defaultPrevented && (event.code === 'Enter' || event.code === 'NumpadEnter' || event.code === 'Space')) {
                this.toggle(event);
                event.preventDefault();
            }
        }
    },
    computed: {
        isHeaderToggle() {
            return this.toggleable && this.toggleOnHeader;
        },
        buttonAriaLabel() {
            return this.toggleButtonProps && this.toggleButtonProps.ariaLabel ? this.toggleButtonProps.ariaLabel : this.header;
        },
        dataP() {
            return cn({
                toggleable: this.toggleable
            });
        }
    },
    components: {
        PlusIcon,
        MinusIcon,
        Button
    },
    directives: {
        ripple: Ripple
    }
};
</script>
