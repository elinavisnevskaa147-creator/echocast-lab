<script setup>
defineProps({
    items: { type: Array, required: true },
    minutes: { type: Number, required: true }
});
defineEmits(["remove-episode"]);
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
                    <tr v-for="episode in items" :key="episode.id">
                        <td>{{ episode.podcastTitle }}</td><td>{{ episode.episodeTitle }}</td>
                        <td><time :datetime="episode.releaseDate">{{ episode.releaseDate }}</time></td>
                        <td>{{ episode.durationMinutes }} мин</td>
                        <td><button type="button" class="btn btn_secondary" @click="$emit('remove-episode', episode.id)">Удалить</button></td>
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
