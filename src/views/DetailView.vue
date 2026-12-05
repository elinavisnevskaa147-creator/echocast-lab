<script setup>
import { computed } from "vue";
import { storeToRefs } from "pinia";
import { useRoute } from "vue-router";
import PodcastHeader from "../components/PodcastHeader.vue";
import { useCatalogStore } from "../stores/catalog.js";
import { useQueueStore } from "../stores/collection.js";

const route = useRoute();
const catalog = useCatalogStore();
const queueStore = useQueueStore();
const { queue, activeEpisodeId } = storeToRefs(queueStore);
const selectedEpisode = computed(() => catalog.getById(route.params.id));
const showEpisodes = computed(() => catalog.episodes.filter(episode =>
    episode.podcastTitle === selectedEpisode.value?.podcastTitle));
const isPyro = computed(() => selectedEpisode.value?.podcastTitle === "Пирокинезис: рэп-разбор");
</script>

<template>
    <main class="main">
        <article v-if="selectedEpisode" class="detail">
            <h2 class="detail__title">«{{ selectedEpisode.podcastTitle }}»</h2>
            <PodcastHeader>
                <template #header>
                    <img :src="selectedEpisode.imageUrl"
                        :alt="`Обложка подкаста «${selectedEpisode.podcastTitle}»`" class="detail__image">
                </template>
                <div class="detail__hero-content">
                    <h3 class="detail__subtitle">Описание</h3>
                    <p v-if="isPyro" class="section__text">
                        Подкаст о творчестве Пирокинезиса: биты, тексты, флоу, классики рэпа и концертные выступления.
                    </p>
                    <p v-else class="section__text">Темы выпусков: {{ [...new Set(showEpisodes.map(episode => episode.episodeTitle.toLocaleLowerCase('ru')))].join(', ') }}.</p>
                    <ul class="list">
                        <li class="list__item"><strong>Ведущие:</strong> {{ isPyro ? "Артём Волков, Ксения Огнева" : "Не указаны в каталоге" }}</li>
                        <li class="list__item"><strong>Категория:</strong> {{ selectedEpisode.category }}</li>
                        <li class="list__item"><strong>Выпусков в каталоге:</strong> {{ showEpisodes.length }}</li>
                    </ul>
                </div>
            </PodcastHeader>
            <section class="detail__section">
                <h3 class="detail__subtitle">Все выпуски подкаста</h3>
                <ul class="episode-list">
                    <li v-for="episode in showEpisodes" :key="episode.id" class="episode-list__item"
                        :class="{ 'episode-list__item_active': episode.id === activeEpisodeId }">
                        <h4>{{ episode.episodeTitle }}</h4>
                        <p>{{ episode.description }}</p>
                        <p><time :datetime="episode.releaseDate">{{ episode.releaseDate }}</time> ·
                            {{ episode.durationMinutes }} мин · {{ episode.listensCount }} прослушиваний</p>
                        <div class="section__actions">
                            <button type="button" class="btn btn_secondary" :disabled="queue.includes(episode.id)"
                                @click="queueStore.enqueue(episode.id)">{{ queue.includes(episode.id) ? "В очереди" : "Слушать позже" }}</button>
                            <button type="button" class="btn btn_secondary" :aria-pressed="episode.id === activeEpisodeId"
                                @click="queueStore.playEpisode(episode.id)">Выбрать выпуск</button>
                        </div>
                    </li>
                </ul>
                <RouterLink to="/collection" class="btn">Открыть очередь прослушивания</RouterLink>
            </section>
        </article>
        <p v-else-if="catalog.isLoading" role="status">Загружаем выпуск…</p>
        <section v-else class="section">
            <h2 class="main__title">Подкаст не найден</h2>
            <RouterLink to="/catalog" class="btn">Вернуться в каталог</RouterLink>
        </section>
    </main>
</template>

<style lang="scss" scoped>
@use '../assets/scss/variables' as *;

.episode-list {
    list-style: none;
    padding: 0;
    margin-bottom: $spacing-lg;

    &__item {
        padding: $spacing-md 0;
        border-bottom: 1px solid $color-border;

        &_active {
            border-color: $color-primary;
        }
    }
}
</style>
