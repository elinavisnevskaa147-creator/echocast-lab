import { defineStore } from "pinia";
import { getEpisodes } from "../api.js";
import { episodes, mapEpisodes } from "../episodes.js";

export const useCatalogStore = defineStore("catalog", {
    state: () => ({ episodes, isLoading: false, error: "" }),
    getters: {
        getById: state => id => state.episodes.find(episode => episode.id === String(id)),
        popular: state => [...state.episodes].sort((a, b) => b.listensCount - a.listensCount).slice(0, 3)
    },
    actions: {
        async load() {
            this.isLoading = true;
            this.error = "";
            try {
                this.episodes = mapEpisodes(await getEpisodes());
            } catch {
                this.error = "Сервер каталога недоступен. Показана локальная версия.";
            } finally {
                this.isLoading = false;
            }
        }
    }
});
