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
    {id: "s1", title: "Breaking Bad", type: "TV Series", year: 2008, status: "Watching", genre: "Crime, Drama", poster: breakingbadPoster, description: "Squeezed by medical expenses and economic conditions and working part-time at a car wash. Walter teams up with his former student, Jesse Pinkman ( Aaron Paul ), to concoct high-purity blue crystal methamphetamine in a mobile laboratory."},
    {id: "s2", title: "Stranger Things", type: "TV Series", year: 2016, status: "Completed", genre: "Science, Fiction, Horor", poster: strangerthingsPoster, description:"The disappearance of Will Byers sparks a search by his mother (Joyce), police chief Jim Hopper, and his friend, amidst the emergence of a telekinetic girl named Eleven who escapes from a laboratory."},
    {id: "s3", title: "The Umbrella Academy", type: "TV Series", year: 2019, status: "Plan to Watch", genre: "Superhero, Science, Fantasy, Comedy-Drama", poster: theumbrellaacademyPoster, description: "The story focuses ona dysfunctional superpowered foster family that must reunite to prevent the apocalypse and uncover the mystery behind their foster father."},
    {id: "s4", title: "Wednesday", type: "TV Series", year: 2022, status: "Completed", genre: "Supranatural, Mystery, Comedi, Drama", poster: wednesdayPoster, description: "After being expelled from regular school for retaliating against her younger brother, Pugsley, Wednesday enters Nevermore Academy—a place for students with unique abilities, spirits, and supernatural creatures."},
    {id: "m1", title: "Seperti Dendam, Rindu Harus Dibayar Tuntas", type: "Movie", year: 2021, status: "Watching", genre: "Laga, Komedi", poster: sepertidendam, description: "Ajo Kawir (played by Marthino Lio in the film) endures past trauma that keeps his 'bird' from ever waking up. He vents his frustration and hides his shame through fighting.", duration: 115, watchedMinutes: 20},
    {id: "m2", title: "Laut Bercerita", type: "Movie", year: 2026, status: "Watching", genre: "drama, Politic", poster: lautbercerita, description: " Centered on Biru Laut Wibisono , a student who was active in Yogyakarta with discussion groups like Winatra, reading books restricted by the regime and defending farmers in agrarian conflicts (such as the case in Blangguan).", duration: 135, watchedMinutes: 35},
    {id: "m3", title: "Seporsi Mie Ayam Sebelum Mati", type: "Movie", year: 2026, status: "Watching", genre: "Drama, Slice of life, Filosofis", poster: seporsimie, description: "By Brian Khrisna (published by Gramedia Widiasarana Indonesia), highlights Ale's inner journey after his suicide attempt is thwarted and he is involved in various events, including funeral affairs, detention, and mingling with figures such as Murad, Mami Louisse, Juleha, and local residents.", duration: 121, watchedMinutes: 50},
    {id: "m4", title: "Enola Holmes", type: "Movie", year: 2020, status: "Watching", genre: "Mystery, Adventure", poster: enolaholmes, description: "Set in Victorian England (1884), on her 16th birthday, Enola Holmes finds her mother, Eudoria Holmes , has vanished without a trace other than some strange gifts.", duration: 123, watchedMinutes: 100}
];

export const seedEpisodes: Episode[] = [
    {id: "e1", seriesId: "s1", season: 1, episodeNumber: 1, title: "pilot", watched: true, platform: "Netflix", link: "https://www.netflix.com"},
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