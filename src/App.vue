<script setup>
import { computed, onMounted, ref, watch } from "vue";
import AppHeader from "./components/AppHeader.vue";
import AppFooter from "./components/AppFooter.vue";
import MiniPlayer from "./components/MiniPlayer.vue";
import HomeView from "./views/HomeView.vue";
import CatalogView from "./views/CatalogView.vue";
import CollectionView from "./views/CollectionView.vue";
import CheckoutView from "./views/CheckoutView.vue";
import DetailView from "./views/DetailView.vue";
import { episodes as initialEpisodes, mapEpisodes } from "./episodes.js";
import { getEpisodes } from "./api.js";

const page = window.location.pathname.split("/").pop() || "index.html";
const episodes = ref([]);
const queue = ref([]);
const storageError = ref("");
const queueItems = computed(() => queue.value.map(id =>
    episodes.value.find(episode => episode.id === id)).filter(Boolean));
const queueCount = computed(() => queueItems.value.length);
const queueMinutes = computed(() => queueItems.value.reduce((total, episode) => total + episode.durationMinutes, 0));

onMounted(async () => {
    episodes.value = initialEpisodes;
    try {
        const saved = JSON.parse(localStorage.getItem("echocast.queue"));
        if (Array.isArray(saved)) queue.value = [...new Set(saved.map(String))];
    } catch {
        storageError.value = "Не удалось прочитать очередь.";
    }
    if (page === "catalog.html" || page === "collection.html") {
        try {
            episodes.value = mapEpisodes(await getEpisodes());
        } catch {
            // The bundled catalog remains available without the local API.
        }
    }
});

watch(queue, ids => {
    try {
        localStorage.setItem("echocast.queue", JSON.stringify(ids));
        storageError.value = "";
    } catch {
        storageError.value = "Не удалось сохранить очередь в браузере.";
    }
});

function enqueueEpisode(id) {
    if (!queue.value.includes(id)) queue.value = [...queue.value, id];
}

function removeEpisode(id) {
    queue.value = queue.value.filter(queuedId => queuedId !== id);
}
</script>

<template>
    <AppHeader :page="page" :queue-count="queueCount" :queue-minutes="queueMinutes" />
    <p v-if="storageError" role="alert">{{ storageError }}</p>
    <CatalogView v-if="page === 'catalog.html'" :episodes="episodes" :queue="queue" :queue-items="queueItems" :queue-minutes="queueMinutes"
        @enqueue-episode="enqueueEpisode" @remove-episode="removeEpisode" />
    <CollectionView v-else-if="page === 'collection.html'" :items="queueItems" :minutes="queueMinutes" @remove-episode="removeEpisode" />
    <CheckoutView v-else-if="page === 'checkout.html'" />
    <DetailView v-else-if="page === 'detail.html'" />
    <HomeView v-else />
    <AppFooter />
    <MiniPlayer />
</template>
