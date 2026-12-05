<script setup>
import { computed, reactive, ref } from "vue";
import { storeToRefs } from "pinia";
import { useCatalogStore } from "../stores/catalog.js";
import { useQueueStore } from "../stores/collection.js";
import FilterBar from "../components/FilterBar.vue";
import ItemList from "../components/ItemList.vue";
import PageSection from "../components/PageSection.vue";
import QueueList from "../components/QueueList.vue";

const queueStore = useQueueStore();
const { queue, items: queueItems, minutes: queueMinutes } = storeToRefs(queueStore);
const { episodes, isLoading, error } = storeToRefs(useCatalogStore());

const defaults = { query: "", category: "", sort: "", onlyNew: false };
const filters = reactive({ ...defaults });
const queueOpen = ref(false);
const categories = computed(() => [...new Set(episodes.value.map(episode => episode.category))]);
const filteredAndSortedItems = computed(() => {
    const query = filters.query.toLocaleLowerCase("ru");
    const items = episodes.value.filter(episode =>
        (!filters.category || episode.category === filters.category) &&
        (!filters.onlyNew || episode.isNew) &&
        [episode.podcastTitle, episode.episodeTitle].some(title =>
            title.toLocaleLowerCase("ru").includes(query))
    );
    if (filters.sort === "listensCount") return items.sort((a, b) => b.listensCount - a.listensCount);
    if (filters.sort === "durationMinutes") return items.sort((a, b) => a.durationMinutes - b.durationMinutes);
    return items;
});
const groups = computed(() => categories.value.map(category => ({
    category,
    items: filteredAndSortedItems.value.filter(episode => episode.category === category)
})).filter(group => group.items.length));

function resetFilters() {
    Object.assign(filters, defaults);
}
</script>

<template>
    <main class="main">
        <h2 class="main__title">Каталог подкастов</h2>
        <p v-if="isLoading" role="status">Обновляем каталог…</p>
        <p v-else-if="error" role="status">{{ error }}</p>
        <FilterBar v-model:query="filters.query" v-model:category="filters.category"
            v-model:sort="filters.sort" v-model:only-new="filters.onlyNew" :categories="categories" />

        <button type="button" class="btn btn_secondary catalog-queue-toggle" :aria-expanded="queueOpen"
            aria-controls="catalog-queue" @click="queueOpen = !queueOpen">
            {{ queueOpen ? "Скрыть очередь" : "Показать очередь" }}
        </button>
        <section v-show="queueOpen" id="catalog-queue" class="section">
            <h3>Очередь прослушивания</h3>
            <QueueList :items="queueItems" :minutes="queueMinutes" @remove-episode="queueStore.dequeue" @play-episode="queueStore.playEpisode" />
        </section>

        <div v-if="!filteredAndSortedItems.length" class="section" role="status">
            <p>По вашему запросу ничего не найдено</p>
            <button type="button" class="btn btn_secondary" @click="resetFilters">Сбросить фильтры</button>
        </div>
        <ItemList v-else-if="filters.sort && !filters.category" :items="filteredAndSortedItems" :queue="queue" show-category
            @enqueue-episode="queueStore.enqueue" />
        <template v-else>
            <PageSection v-for="group in groups" :key="group.category" class="catalog">
                <template #header><h3 class="catalog__title">{{ group.category }}</h3></template>
                <ItemList :items="group.items" :queue="queue" @enqueue-episode="queueStore.enqueue" />
            </PageSection>
        </template>
    </main>
</template>

<style scoped>
.catalog-queue-toggle {
    margin-bottom: 16px;
}
</style>
