<script setup>
defineProps({
    items: { type: Array, required: true },
    minutes: { type: Number, required: true },
    reorder: { type: Boolean, default: false }
});
defineEmits(["remove-episode", "play-episode", "move-episode"]);
</script>

<template>
    <p v-if="!items.length">В очереди пока нет эпизодов.</p>
        <div v-else class="table-wrapper">
            <table class="table">
                <caption class="table__caption">Моя очередь</caption>
                <thead>
                    <tr>
                        <th>Подкаст</th>
                        <th>Название эпизода</th>
                        <th>Дата выхода</th>
                        <th>Длительность</th>
                        <th>Действие</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="(episode, index) in items" :key="episode.id">
                        <td>{{ episode.podcastTitle }}</td><td>{{ episode.episodeTitle }}</td>
                        <td><time :datetime="episode.releaseDate">{{ episode.releaseDate }}</time></td>
                        <td>{{ episode.durationMinutes }} мин</td>
                        <td>
                            <div class="queue-actions">
                                <button type="button" class="btn btn_secondary" @click="$emit('play-episode', episode.id)">Выбрать выпуск</button>
                                <button type="button" class="btn btn_secondary" @click="$emit('remove-episode', episode.id)">Удалить</button>
                                <template v-if="reorder">
                                    <button type="button" class="btn btn_secondary" :disabled="index === 0"
                                        :aria-label="`Поднять выпуск: ${episode.episodeTitle}`" @click="$emit('move-episode', episode.id, -1)">↑</button>
                                    <button type="button" class="btn btn_secondary" :disabled="index === items.length - 1"
                                        :aria-label="`Опустить выпуск: ${episode.episodeTitle}`" @click="$emit('move-episode', episode.id, 1)">↓</button>
                                </template>
                            </div>
                        </td>
                    </tr>
                </tbody>
                <tfoot>
                    <tr>
                        <td id="queue-summary" role="status" colspan="5">Всего в очереди: {{ items.length }} · Суммарная длительность: {{ minutes }} мин</td>
                    </tr>
                </tfoot>
            </table>
        </div>

</template>

<style scoped>
.table-wrapper {
    max-width: 100%;
    overflow-x: auto;
}

.table th:last-child {
    white-space: nowrap;
}

.queue-actions {
    display: flex;
    align-items: center;
    gap: 6px;
    width: max-content;
}

.queue-actions .btn {
    padding: 6px 8px;
    font-size: 0.875rem;
    line-height: 1.25;
    white-space: nowrap;
}

.queue-actions .btn:disabled {
    opacity: 0.45;
    cursor: default;
}
</style>
