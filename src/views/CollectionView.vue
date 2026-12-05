<script setup>
import { storeToRefs } from "pinia";
import QueueList from "../components/QueueList.vue";
import { useQueueStore } from "../stores/collection.js";

const queue = useQueueStore();
const { items, minutes } = storeToRefs(queue);
</script>

<template>
<main class="main">
        <h2 class="main__title">Очередь прослушивания</h2>
        <p class="main__desc">Эпизоды, которые вы сохранили для прослушивания.</p>

        <QueueList :items="items" :minutes="minutes" @remove-episode="queue.dequeue" @play-episode="queue.playEpisode" @move-episode="queue.move" reorder />

        <div class="section__actions">
            <button v-if="items.length" type="button" class="btn btn_secondary" @click="queue.clear">Очистить очередь</button>
            <RouterLink to="/checkout" class="btn">Оформить подписку на дайджест</RouterLink>
            <RouterLink to="/catalog" class="btn btn_secondary">Добавить ещё подкасты</RouterLink>
        </div>
    </main>
</template>
