import type { Series, Episode } from "../types/watchlist";
import breakingbadPoster from "../assets/breakingbad.png";
import strangerthingsPoster from "../assets/strangerthings.png";
import theumbrellaacademyPoster from "../assets/TheUmbrellaAcademy.png";
import wednesdayPoster from "../assets/wednesday.png";
import sepertidendam from "../assets/sepertidendamrinduharusdibayartuntas.png";
import lautbercerita from "../assets/lautbercerita.png";
import seporsimie from "../assets/seporsimieayamsebelummati.png";
import enolaholmes from "../assets/enolaholmes.png";

export const seedSeries: Series[] = [
    {id: "s1", title: "Breaking Bad", type: "TV Series", year: 2008, status: "Watching", genre: "Crime, Drama", poster: breakingbadPoster},
    {id: "s2", title: "Stranger Things", type: "TV Series", year: 2016, status: "Completed", genre: "Science, Fiction, Horor", poster: strangerthingsPoster},
    {id: "s3", title: "The Umbrella Academy", type: "TV Series", year: 2019, status: "Plan to Watch", genre: "Superhero, Science, Fantasy, Comedy-Drama", poster: theumbrellaacademyPoster},
    {id: "s4", title: "Wednesday", type: "TV Series", year: 2022, status: "Completed", genre: "Supranatural, Mystery, Comedi, Drama", poster: wednesdayPoster},
    {id: "m1", title: "Seperti Dendam, Rindu Harus Dibayar Tuntas", type: "Movie", year: 2021, status: "Completed", genre: "Laga, Komedi", poster: sepertidendam},
    {id: "m2", title: "Laut Bercerita", type: "Movie", year: 2026, status: "Plan to Watch", genre: "drama, Politic", poster: lautbercerita},
    {id: "m3", title: "Seporsi Mie Ayam Sebelum Mati", type: "Movie", year: 2026, status: "Watching", genre: "Drama, Slice of life, Filosofis", poster: seporsimie},
    {id: "m4", title: "Enola Holmes", type: "Movie", year: 2020, status: "Completed", genre: "Mystery, Adventure", poster: enolaholmes}
];

export const seedEpisodes: Episode[] = [
    {id: "e1", seriesId: "s1", season: 1, episodeNumber: 1, title: "pilot", watched: true},
    {id: "e2", seriesId: "s1", season: 1, episodeNumber: 2, title: "Cat's in the Bag...", watched: true},
    {id: "e3", seriesId: "s1", season: 1, episodeNumber: 3, title: "...And the Bag's in the River", watched: true},
    {id: "e4", seriesId: "s1", season: 1, episodeNumber: 4, title: "Cancer Man", watched: false},
    {id: "e5", seriesId: "s1", season: 1, episodeNumber: 5, title: "Gray Matter", watched: false},
    {id: "e6", seriesId: "s1", season: 1, episodeNumber: 6, title: "Crazy handful of Nothin'", watched: false},
    {id: "e7", seriesId: "s2", season: 1, episodeNumber: 1, title: "The Vanishing of Will Byers'", watched: true},
    {id: "e8", seriesId: "s2", season: 1, episodeNumber: 2, title: "The Weirdo on Maple Street", watched: true},
    {id: "e9", seriesId: "s2", season: 1, episodeNumber: 3, title: "Holly, Jolly", watched: true},
    {id: "e10", seriesId: "s2", season: 1, episodeNumber: 4, title: "The Body", watched: true},
    {id: "e11", seriesId: "s2", season: 1, episodeNumber: 5, title: "The Flea and the Acrobat", watched: true},
    {id: "e12", seriesId: "s2", season: 2, episodeNumber: 6, title: "Madmax", watched: false},
    {id: "e13", seriesId: "s2", season: 2, episodeNumber: 7, title: "Trick or Treat, Freak", watched: false},
    {id: "e14", seriesId: "s2", season: 2, episodeNumber: 8, title: "The Pollywog", watched: false},
    {id: "e15", seriesId: "s2", season: 2, episodeNumber: 9, title: "Will the Wise", watched: false},
    {id: "e16", seriesId: "s3", season: 3, episodeNumber: 10, title: "Suzie, Do You Copy", watched: false},
    {id: "e17", seriesId: "s3", season: 3, episodeNumber: 11, title: "The Mall Rats", watched: false},
    {id: "e18", seriesId: "s3", season: 3, episodeNumber: 12, title: "The Case of the Missing LifeGuard", watched: false},
    {id: "e19", seriesId: "s3", season: 1, episodeNumber: 1, title: "We Only See Each Other at Weddings and Funerals", watched: true},
    {id: "e20", seriesId: "s3", season: 1, episodeNumber: 2, title: "Run Boy Run", watched: true},
    {id: "e21", seriesId: "s3", season: 1, episodeNumber: 3, title: "Extra Ordinary", watched: true},
    {id: "e22", seriesId: "s3", season: 1, episodeNumber: 4, title: "Man on the Moon", watched: true},
    {id: "e23", seriesId: "s4", season: 1, episodeNumber: 1, title: "Wednesday's Child Is Full of Woe", watched: true},
    {id: "e24", seriesId: "s4", season: 1, episodeNumber: 2, title: "Woe Is the Loneliest Number", watched: true},
    {id: "e25", seriesId: "s4", season: 1, episodeNumber: 3, title: "Friend or Woe", watched: true},
    {id: "e26", seriesId: "s4", season: 2, episodeNumber: 4, title: "Here We Woe Again", watched: true},
    {id: "e27", seriesId: "s4", season: 2, episodeNumber: 5, title: "The Devil You Woe", watched: true},
    {id: "e28", seriesId: "s4", season: 2, episodeNumber: 6, title: "Call of the Woe", watched: false},
    {id: "e29", seriesId: "s4", season: 3, episodeNumber: 7, title: "If These Woes Could Talk", watched: false},
];