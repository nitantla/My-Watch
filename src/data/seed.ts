import type { Series, Episode } from "../types/watchlist";
import breakingbadPoster from "../assets/breakingbad.png";

export const seedSeries: Series[] = [
    {id: "s1", title: "Breaking Bad", type: "TV Series", year: 2008, status: "Watching", genre: "Crime, Drama", poster: breakingbadPoster},
    {id: "s2", title: "Stranger Things", type: "TV Series", year: 2016, status: "Completed", genre: "Science, Fiction, Horor"},
    {id: "s3", title: "The Umbrella Academy", type: "TV Series", year: 2019, status: "Plan to Watch", genre: "Superhero, Science, Fantasy, Comedy-Drama"},
    {id: "s4", title: "Wednesday", type: "TV Series", year: 2022, status: "Completed", genre: "Supranatural, Mystery, Comedi, Drama"}
];

export const seedEpisodes: Episode[] = [
    {id: "e1", seriesId: "s1", season: 1, episodeNumber: 1, title: "pilot", watched: true},
    {id: "e2", seriesId: "s1", season: 1, episodeNumber: 2, title: "Cat's in the Bag...", watched: true},
    {id: "e3", seriesId: "s1", season: 1, episodeNumber: 3, title: "...And the Bag's in the River", watched: true},
    {id: "e4", seriesId: "s1", season: 1, episodeNumber: 4, title: "Cancer Man", watched: false},
    {id: "e5", seriesId: "s1", season: 1, episodeNumber: 5, title: "Gray Matter", watched: false},
    {id: "e6", seriesId: "s1", season: 1, episodeNumber: 6, title: "Crazy handful of Nothin'", watched: false},
];