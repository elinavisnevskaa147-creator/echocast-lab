import { episodes as records } from "../db.json";

export function mapEpisodes(items) {
    return items.map(episode => ({
        id: String(episode.id),
        podcastTitle: episode.podcast,
        episodeTitle: episode.topic,
        releaseDate: episode.date,
        durationMinutes: episode.duration,
        listensCount: episode.listens,
        isNew: episode.isNew,
        imageUrl: import.meta.env.BASE_URL + episode.image,
        audioUrl: episode.audioUrl ?? "",
        description: episode.description,
        category: episode.category
    }));
}

export const episodes = mapEpisodes(records);
