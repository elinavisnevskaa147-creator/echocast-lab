<script setup>
import QueueList from "../components/QueueList.vue";

defineProps({
    items: { type: Array, required: true },
    minutes: { type: Number, required: true }
});
defineEmits(["remove-episode"]);
</script>

<template>
<main class="main">
        <h2 class="main__title">Очередь прослушивания</h2>
        <p class="main__desc">Эпизоды, которые вы сохранили для прослушивания.</p>

        <QueueList :items="items" :minutes="minutes" @remove-episode="$emit('remove-episode', $event)" />

        <div class="section__actions">
            <a href="checkout.html" class="btn">Оформить подписку на дайджест</a>
            <a href="catalog.html" class="btn btn_secondary">Добавить ещё подкасты</a>
        </div>
    </main>
</template>
