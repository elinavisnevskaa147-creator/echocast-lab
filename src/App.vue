<script setup>
import { onMounted } from "vue";
import { storeToRefs } from "pinia";
import AppHeader from "./components/AppHeader.vue";
import AppFooter from "./components/AppFooter.vue";
import MiniPlayer from "./components/MiniPlayer.vue";
import { useCatalogStore } from "./stores/catalog.js";
import { useQueueStore } from "./stores/collection.js";

const catalog = useCatalogStore();
const { storageError } = storeToRefs(useQueueStore());
onMounted(() => catalog.load());
</script>

<template>
    <AppHeader />
    <div class="page-content">
        <p v-if="storageError" role="alert">{{ storageError }}</p>
        <RouterView />
    </div>
    <AppFooter />
    <MiniPlayer />
</template>
