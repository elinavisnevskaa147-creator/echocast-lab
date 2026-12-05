<script setup>
import { storeToRefs } from "pinia";
import { useRoute } from "vue-router";
import ItemList from "../components/ItemList.vue";
import { useCatalogStore } from "../stores/catalog.js";
import { useQueueStore } from "../stores/collection.js";

const route = useRoute();
const queueStore = useQueueStore();
const { queue } = storeToRefs(queueStore);
const { popular } = storeToRefs(useCatalogStore());
</script>

<template>
<main class="main">
        <p v-if="route.query.subscription === 'success'" class="section" role="status">
            Подписка на дайджест сохранена.
        </p>
        <section class="section">
            <h2 class="section__title">О сервисе</h2>
            <p class="section__text">EchoCast — это платформа для поиска и прослушивания подкастов. Мы собираем шоу от независимых авторов и небольших студий — на самые разные темы и под любое настроение. Слушайте, собирайте очередь и получайте персональные дайджесты.</p>
        </section>

        <section class="section">
            <h2 class="section__title">Что вас ждёт</h2>
            <ul class="list">
                <li class="list__item">Подкасты на любой вкус и формат</li>
                <li class="list__item">Удобная очередь прослушивания</li>
                <li class="list__item">Персональные дайджесты по интересам</li>
            </ul>
        </section>

        <section class="section">
            <h2 class="section__title">С чего начать</h2>
            <div class="section__actions">
                <RouterLink to="/catalog" class="btn">Открыть каталог подкастов</RouterLink>
                <RouterLink to="/checkout" class="btn btn_secondary">Оформить подписку на дайджест</RouterLink>
            </div>
        </section>
        <section class="section">
            <h2 class="section__title">Популярные выпуски</h2>
            <ItemList :items="popular" :queue="queue" @enqueue-episode="queueStore.enqueue" />
        </section>
    </main>
</template>
