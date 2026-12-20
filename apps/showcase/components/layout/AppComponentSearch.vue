<template>
    <IconField class="component-search-field" :class="{ 'component-search-field-compact': compact }">
        <InputIcon class="pi pi-search" aria-hidden="true" />
        <AutoComplete
            v-model="query"
            :inputId="inputId"
            ariaLabel="Search components"
            placeholder="Search components..."
            optionLabel="name"
            :suggestions="suggestions"
            :delay="0"
            :appendTo="appendTo"
            :overlayStyle="{ width: '22rem', maxWidth: 'calc(100vw - 2rem)' }"
            :pt="{ pcInputText: { root: { autofocus: autofocus || undefined } } }"
            autoOptionFocus
            emptySearchMessage="No matching components"
            @complete="search"
            @option-select="onSelect"
        >
            <template #option="{ option }">
                <div class="component-search-result">
                    <span>{{ option.name }}</span>
                    <small>{{ option.category }}</small>
                </div>
            </template>
            <template #footer>
                <PrimeVueNuxtLink to="/components" class="component-search-browse" @click="$emit('navigate')"> Browse all components <i class="pi pi-arrow-right" aria-hidden="true"></i> </PrimeVueNuxtLink>
            </template>
        </AutoComplete>
    </IconField>
</template>

<script>
import menu from '@/assets/menu/menu.json';

const normalize = (value) => value.toLowerCase().replace(/[\s._-]+/g, '');
const components = menu.data.find((item) => item.name === 'Components').children.flatMap((group) => (group.children || []).filter((item) => item.to).map((item) => ({ ...item, category: group.name })));

export default {
    props: {
        inputId: { type: String, required: true },
        compact: { type: Boolean, default: false },
        autofocus: { type: Boolean, default: false },
        appendTo: { type: String, default: 'self' }
    },
    emits: ['navigate'],
    data() {
        return {
            query: null,
            suggestions: []
        };
    },
    watch: {
        $route() {
            this.query = null;
            this.suggestions = [];
        }
    },
    methods: {
        search(event) {
            const query = normalize(event.query);

            this.suggestions = query
                ? components
                      .filter((item) => normalize(item.name + ' ' + item.category).includes(query))
                      .sort((a, b) => Number(normalize(b.name).startsWith(query)) - Number(normalize(a.name).startsWith(query)) || a.name.localeCompare(b.name))
                      .slice(0, 12)
                : [];
        },
        onSelect(event) {
            this.query = null;

            // AutoComplete can commit a value on Tab; only explicit selections should navigate.
            if (event.originalEvent?.key === 'Tab') {
                return;
            }

            this.$emit('navigate');
            this.$router.push(event.value.to);
        }
    }
};
</script>

<style scoped>
.component-search-field :deep(.p-autocomplete),
.component-search-field :deep(.p-autocomplete-input) {
    width: 100%;
}

.component-search-field :deep(.p-autocomplete-input) {
    padding-inline-start: 2.25rem;
}

.component-search-field-compact :deep(.p-autocomplete-input) {
    height: 2rem;
    padding-block: 0.25rem;
    font-size: 0.875rem;
}

.component-search-result {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    width: 100%;
}

.component-search-result small {
    color: var(--text-secondary-color);
}

.component-search-browse {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin: 0.25rem;
    padding: 0.75rem;
    border-radius: 0.25rem;
    color: var(--primary-text-color);
    font-size: 0.875rem;
}

.component-search-browse:hover {
    background: var(--hover-background);
}

.component-search-browse:focus-visible {
    outline: 2px solid var(--primary-text-color);
    outline-offset: -2px;
}
</style>
