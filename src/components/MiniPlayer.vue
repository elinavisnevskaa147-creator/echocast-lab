<script setup>
import { storeToRefs } from "pinia";
import { ref, watch } from "vue";
import { useQueueStore } from "../stores/collection.js";

const queue = useQueueStore();
const { activeEpisode } = storeToRefs(queue);
const audio = ref(null);
const playing = ref(false);
const error = ref("");

watch(audio, (_current, previous) => previous?.pause());

watch(() => activeEpisode.value?.id, () => {
    playing.value = false;
    error.value = "";
});

async function togglePlayback() {
    const media = audio.value;
    if (!media) return;
    if (!media.paused) {
        media.pause();
        return;
    }

    error.value = "";
    try {
        await media.play();
    } catch {
        if (audio.value === media) error.value = "Не удалось воспроизвести выпуск.";
    }
}
</script>

<template>
    <div class="mini-player">
        <div class="mini-player__info" role="status">
            <span v-if="activeEpisode" class="mini-player__title">
                Активный выпуск: {{ activeEpisode.podcastTitle }} · {{ activeEpisode.episodeTitle }}
            </span>
            <span v-else class="mini-player__title">Выпуск не выбран</span>
            <span v-if="activeEpisode && !activeEpisode.audioUrl" class="mini-player__message">Аудиозапись недоступна</span>
            <span v-else-if="error" class="mini-player__message">{{ error }}</span>
        </div>
        <audio v-if="activeEpisode?.audioUrl" :key="activeEpisode.id" ref="audio" :src="activeEpisode.audioUrl"
            preload="none" @play="playing = true" @pause="playing = false" @ended="playing = false" />
        <div class="mini-player__controls">
            <button type="button" class="mini-player__btn" :disabled="!activeEpisode?.audioUrl"
                :aria-label="playing ? 'Пауза' : 'Воспроизвести'" @click="togglePlayback">
                {{ playing ? "❚❚" : "▶" }}
            </button>
            <button v-if="activeEpisode" type="button" class="mini-player__btn"
                aria-label="Снять выбор выпуска" @click="queue.clearActive">×</button>
        </div>
    </div>
</template>

<style scoped>
.mini-player__message {
    display: block;
    font-size: 0.875rem;
}

.mini-player__controls {
    display: flex;
    gap: 8px;
}
</style>
