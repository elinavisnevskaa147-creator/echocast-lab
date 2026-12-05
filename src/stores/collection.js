import { defineStore } from "pinia";
import { useCatalogStore } from "./catalog.js";

const queueKey = "echocast.queue";
const activeKey = "echocast.activeEpisodeId";

export const useQueueStore = defineStore("queue", {
    state: () => ({ queue: [], activeEpisodeId: null, storageError: "" }),
    getters: {
        items(state) {
            const catalog = useCatalogStore();
            return state.queue.map(id => catalog.getById(id)).filter(Boolean);
        },
        count() {
            return this.items.length;
        },
        minutes() {
            return this.items.reduce((total, episode) => total + episode.durationMinutes, 0);
        },
        activeEpisode: state => useCatalogStore().getById(state.activeEpisodeId)
    },
    actions: {
        restore() {
            try {
                const saved = JSON.parse(localStorage.getItem(queueKey));
                if (Array.isArray(saved)) {
                    this.queue = [...new Set(saved.filter(id =>
                        typeof id === "string" || typeof id === "number").map(String))];
                }
                this.activeEpisodeId = localStorage.getItem(activeKey);
            } catch {
                this.storageError = "Не удалось восстановить очередь.";
            }
        },
        enqueue(id) {
            const key = String(id);
            if (!this.queue.includes(key) && useCatalogStore().getById(key)) {
                this.queue.push(key);
            }
        },
        dequeue(id) {
            this.queue = this.queue.filter(key => key !== String(id));
        },
        playEpisode(id) {
            if (useCatalogStore().getById(id)) this.activeEpisodeId = String(id);
        },
        move(id, offset) {
            const index = this.queue.indexOf(String(id));
            const target = index + offset;
            if (index < 0 || target < 0 || target >= this.queue.length) return;
            const [episodeId] = this.queue.splice(index, 1);
            this.queue.splice(target, 0, episodeId);
        },
        clear() {
            this.queue = [];
        },
        clearActive() {
            this.activeEpisodeId = null;
        }
    }
});

export function initializeQueuePersistence(pinia) {
    const store = useQueueStore(pinia);
    store.restore();
    let lastQueue = JSON.stringify(store.queue);
    let lastActive = store.activeEpisodeId;
    store.$subscribe((_mutation, state) => {
        const serialized = JSON.stringify(state.queue);
        if (serialized === lastQueue && state.activeEpisodeId === lastActive) return;
        lastQueue = serialized;
        lastActive = state.activeEpisodeId;
        try {
            localStorage.setItem(queueKey, serialized);
            if (state.activeEpisodeId) localStorage.setItem(activeKey, state.activeEpisodeId);
            else localStorage.removeItem(activeKey);
            store.storageError = "";
        } catch {
            store.storageError = "Не удалось сохранить очередь.";
        }
    }, { detached: true });
}
