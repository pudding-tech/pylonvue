<template>
    <Head>
        <Title>Components - PylonVue</Title>
        <Meta name="description" content="Browse and search PylonVue components and directives, grouped by category, with links to examples and API documentation." />
    </Head>
    <div class="doc components-page">
        <div class="doc-main">
            <div class="doc-intro">
                <h1>Components</h1>
                <p>Find a component or directive, then explore its examples and API.</p>
            </div>

            <div class="component-toolbar">
                <label for="component-search" class="sr-only">Search components</label>
                <IconField class="component-search">
                    <InputIcon class="pi pi-search" aria-hidden="true" />
                    <InputText id="component-search" v-model="search" type="search" placeholder="Search components..." />
                </IconField>
                <Button label="Clear filters" icon="pi pi-filter-slash" severity="secondary" text :disabled="!hasFilters" @click="clearFilters" />
            </div>

            <div class="category-filters" role="group" aria-label="Filter by category">
                <button type="button" class="category-filter" :aria-pressed="selectedCategory === null" @click="selectedCategory = null">
                    All <span>{{ componentCount }}</span>
                </button>
                <button v-for="group in groups" :key="group.name" type="button" class="category-filter" :aria-pressed="selectedCategory === group.name" @click="selectedCategory = group.name">
                    {{ group.name }} <span>{{ group.items.length }}</span>
                </button>
            </div>

            <p class="results-summary" role="status">Showing {{ resultCount }} of {{ componentCount }} components and directives</p>

            <div v-if="!filteredGroups.length" class="component-empty">
                <i class="pi pi-search" aria-hidden="true"></i>
                <h2>No components found</h2>
                <p>Try another search or clear the filters.</p>
                <Button label="Clear filters" severity="secondary" outlined @click="clearFilters" />
            </div>
            <section v-for="group in filteredGroups" :key="group.name" class="component-group" :aria-labelledby="'category-' + group.name.toLowerCase()">
                <div class="component-group-heading">
                    <h2 :id="'category-' + group.name.toLowerCase()">{{ group.name }}</h2>
                    <span>{{ group.items.length }}</span>
                </div>
                <ul class="component-grid">
                    <li v-for="component in group.items" :key="component.to">
                        <PrimeVueNuxtLink :to="component.to" class="component-card">
                            <span>{{ component.name }}</span>
                            <i class="pi pi-arrow-right" aria-hidden="true"></i>
                        </PrimeVueNuxtLink>
                    </li>
                </ul>
            </section>
        </div>
    </div>
</template>

<script>
import menu from '@/assets/menu/menu.json';

const groups = menu.data
    .find((item) => item.name === 'Components')
    .children.filter((group) => group.children)
    .map((group) => ({ name: group.name, items: group.children.filter((item) => item.to) }));

const normalize = (value) => value.toLowerCase().replace(/[\s._-]+/g, '');

export default {
    data() {
        return {
            search: '',
            selectedCategory: null,
            groups
        };
    },
    computed: {
        componentCount() {
            return this.groups.reduce((total, group) => total + group.items.length, 0);
        },
        hasFilters() {
            return this.search.length > 0 || this.selectedCategory !== null;
        },
        filteredGroups() {
            const query = normalize(this.search);

            return this.groups
                .filter((group) => this.selectedCategory === null || group.name === this.selectedCategory)
                .map((group) => ({ ...group, items: group.items.filter((item) => normalize(group.name + ' ' + item.name).includes(query)) }))
                .filter((group) => group.items.length > 0);
        },
        resultCount() {
            return this.filteredGroups.reduce((total, group) => total + group.items.length, 0);
        }
    },
    methods: {
        clearFilters() {
            this.search = '';
            this.selectedCategory = null;
        }
    }
};
</script>

<style scoped>
.component-toolbar {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.75rem;
    margin-bottom: 1.25rem;
}

.component-search {
    flex: 1 1 15rem;
    max-width: 32rem;
}

.component-search :deep(.p-inputtext) {
    width: 100%;
}

.category-filters {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.category-filter {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 0.875rem;
    border: 1px solid var(--border-color);
    border-radius: 2rem;
    background: var(--card-background);
    color: var(--text-color);
    cursor: pointer;
    font: inherit;
    transition:
        border-color 0.2s,
        background-color 0.2s;
}

.category-filter:hover {
    background: var(--hover-background);
}

.category-filter[aria-pressed='true'] {
    border-color: var(--primary-text-color);
    background: var(--primary-color);
    color: var(--primary-contrast-color);
}

.category-filter span {
    font-size: 0.8rem;
    opacity: 0.75;
}

.results-summary {
    margin: 1.5rem 0;
    color: var(--text-secondary-color);
    font-size: 0.875rem;
}

.component-group {
    margin-bottom: 2.5rem;
}

.component-group-heading {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 1rem;
}

.component-group-heading h2 {
    margin: 0;
    font-size: 1.25rem;
}

.component-group-heading > span {
    color: var(--text-secondary-color);
    font-size: 0.875rem;
}

.component-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 13rem), 1fr));
    gap: 0.75rem;
    padding: 0;
    margin: 0;
    list-style: none;
}

.component-card {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    min-height: 4.25rem;
    padding: 1rem 1.25rem;
    border: 1px solid var(--border-color);
    border-radius: 0.75rem;
    background: var(--card-background);
    color: var(--text-color);
    font-weight: 500;
    transition:
        border-color 0.2s,
        background-color 0.2s;
}

.component-card:hover {
    border-color: var(--primary-text-color);
    background: var(--hover-background);
}

.component-card i {
    color: var(--text-secondary-color);
    font-size: 0.875rem;
}

.category-filter:focus-visible,
.component-card:focus-visible {
    outline: 2px solid var(--primary-text-color);
    outline-offset: 3px;
}

.component-empty {
    padding: 3rem 1.5rem;
    border: 1px dashed var(--border-color);
    border-radius: 0.75rem;
    text-align: center;
}

.component-empty > i {
    color: var(--text-secondary-color);
    font-size: 1.5rem;
}

.component-empty p {
    color: var(--text-secondary-color);
}
</style>
