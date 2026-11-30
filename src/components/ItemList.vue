<script setup>
import EpisodeCard from "./EpisodeCard.vue";

defineProps({
    items: { type: Array, required: true },
    queue: { type: Array, default: () => [] },
    showCategory: { type: Boolean, default: false }
});
defineEmits(["enqueue-episode"]);
</script>

<template>
    <div class="catalog__grid">
        <EpisodeCard v-for="item in items" :key="item.id" :id="item.id" :data-id="item.id"
            :podcast-title="item.podcastTitle" :episode-title="item.episodeTitle"
            :release-date="item.releaseDate" :duration-minutes="item.durationMinutes"
            :listens-count="item.listensCount" :is-new="item.isNew"
            :image-url="item.imageUrl" :description="item.description"
            :category="showCategory ? item.category : ''"
            :queued="queue.includes(item.id)" @enqueue-episode="$emit('enqueue-episode', $event)" />
    </div>
</template>
