/* ============================================
   REELFLIX - JavaScript Functions
   ============================================ */

// ===== MOVIE/SERIES DATA =====
const reviewsData = [
    {
        id: 1,
        title: "The Dark Knight",
        year: 2008,
        type: "movie",
        rating: 9.5,
        poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/hqkIcbrOHL86UncnHIsHVcVmzue.jpg",
        duration: "152 min",
        genre: ["Action", "Crime", "Drama"],
        language: "English",
        ott: ["Netflix", "Prime"],
        verdict: "A masterpiece of modern cinema that redefines the superhero genre.",
        pros: [
            "Exceptional acting, especially Heath Ledger's Joker",
            "Gripping storyline with deep themes",
            "Outstanding direction and cinematography",
            "Memorable score and sound design"
        ],
        cons: [
            "Some may find it too dark",
            "Long runtime might be challenging for some viewers"
        ],
        ratings: {
            story: 9.5,
            acting: 10,
            direction: 9.5,
            music: 9.0
        },
        trailer: "https://www.youtube.com/embed/EXeTwQWrcwY"
    },
    {
        id: 2,
        title: "Stranger Things",
        year: 2016,
        type: "series",
        rating: 8.8,
        poster: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/56v2KjBlU4XaOv9rVYEQypROD7P.jpg",
        duration: "4 Seasons",
        genre: ["Sci-Fi", "Horror", "Drama"],
        language: "English",
        ott: ["Netflix"],
        verdict: "A nostalgic trip to the 80s with supernatural thrills and heart.",
        pros: [
            "Excellent character development",
            "Great 80s nostalgia and references",
            "Strong ensemble cast",
            "Compelling mystery elements"
        ],
        cons: [
            "Later seasons feel stretched",
            "Some plot inconsistencies"
        ],
        ratings: {
            story: 8.5,
            acting: 9.0,
            direction: 8.5,
            music: 9.5
        },
        seasons: [
            { season: 1, rating: 9.0 },
            { season: 2, rating: 8.5 },
            { season: 3, rating: 8.0 },
            { season: 4, rating: 8.5 }
        ],
        bingeMeter: "Yes",
        trailer: "https://www.youtube.com/embed/b9EkMc79ZSU"
    },
    {
        id: 3,
        title: "Inception",
        year: 2010,
        type: "movie",
        rating: 9.0,
        poster: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/s3TBrRGB1iav7gFOCNx3H31MoES.jpg",
        duration: "148 min",
        genre: ["Sci-Fi", "Action", "Thriller"],
        language: "English",
        ott: ["Netflix", "Prime"],
        verdict: "Mind-bending masterpiece that challenges perception of reality.",
        pros: [
            "Brilliant concept and execution",
            "Stunning visual effects",
            "Complex yet engaging narrative",
            "Hans Zimmer's iconic score"
        ],
        cons: [
            "Can be confusing on first watch",
            "Requires multiple viewings to fully appreciate"
        ],
        ratings: {
            story: 9.5,
            acting: 8.5,
            direction: 9.5,
            music: 9.5
        },
        trailer: "https://www.youtube.com/embed/YoHD9XEInc0"
    },
    {
        id: 4,
        title: "The Crown",
        year: 2016,
        type: "series",
        rating: 8.7,
        poster: "https://image.tmdb.org/t/p/w500/1M876KPjulVwppEpldhdc8V4o68.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/1M876KPjulVwppEpldhdc8V4o68.jpg",
        duration: "6 Seasons",
        genre: ["Drama", "History"],
        language: "English",
        ott: ["Netflix"],
        verdict: "Regal drama with impeccable production values and performances.",
        pros: [
            "Outstanding production design",
            "Strong performances throughout",
            "Historical accuracy",
            "Beautiful cinematography"
        ],
        cons: [
            "Slow pacing at times",
            "Some creative liberties with history"
        ],
        ratings: {
            story: 8.5,
            acting: 9.0,
            direction: 8.5,
            music: 8.0
        },
        seasons: [
            { season: 1, rating: 8.5 },
            { season: 2, rating: 8.7 },
            { season: 3, rating: 8.8 },
            { season: 4, rating: 8.5 },
            { season: 5, rating: 8.0 },
            { season: 6, rating: 8.2 }
        ],
        bingeMeter: "Maybe",
        trailer: "https://www.youtube.com/embed/JWtnJjn6ng0"
    },
    {
        id: 5,
        title: "Parasite",
        year: 2019,
        type: "movie",
        rating: 9.2,
        poster: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg",
        duration: "132 min",
        genre: ["Thriller", "Drama", "Comedy"],
        language: "Korean",
        ott: ["Netflix", "Hotstar"],
        verdict: "A genre-bending masterpiece that tackles class inequality brilliantly.",
        pros: [
            "Perfect blend of genres",
            "Social commentary",
            "Excellent direction",
            "Surprising plot twists"
        ],
        cons: [
            "Subtitles required for non-Korean speakers",
            "Dark themes may not appeal to all"
        ],
        ratings: {
            story: 9.5,
            acting: 9.0,
            direction: 9.5,
            music: 8.5
        },
        trailer: "https://www.youtube.com/embed/5xH0HfJHsaY"
    },
    {
        id: 6,
        title: "Breaking Bad",
        year: 2008,
        type: "series",
        rating: 9.8,
        poster: "https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg",
        duration: "5 Seasons",
        genre: ["Crime", "Drama", "Thriller"],
        language: "English",
        ott: ["Netflix"],
        verdict: "The greatest TV series ever made. Perfect storytelling and character arcs.",
        pros: [
            "Flawless character development",
            "Tight, compelling narrative",
            "Outstanding performances",
            "Perfect ending"
        ],
        cons: [
            "Intense and dark themes",
            "Not suitable for all audiences"
        ],
        ratings: {
            story: 10,
            acting: 10,
            direction: 9.5,
            music: 9.0
        },
        seasons: [
            { season: 1, rating: 9.0 },
            { season: 2, rating: 9.2 },
            { season: 3, rating: 9.5 },
            { season: 4, rating: 9.8 },
            { season: 5, rating: 10 }
        ],
        bingeMeter: "Yes",
        trailer: "https://www.youtube.com/embed/HhesaQXLuRY"
    },
    {
        id: 7,
        title: "Dune",
        year: 2021,
        type: "movie",
        rating: 8.5,
        poster: "https://tse3.mm.bing.net/th/id/OIP.Q8h5kklR1-wn3NrMF0qKVwHaLk?cb=ucfimg2&ucfimg=1&w=1639&h=2560&rs=1&pid=ImgDetMain&o=7&rm=3",
        backdrop: "https://tse3.mm.bing.net/th/id/OIP.Q8h5kklR1-wn3NrMF0qKVwHaLk?cb=ucfimg2&ucfimg=1&w=1639&h=2560&rs=1&pid=ImgDetMain&o=7&rm=3",
        duration: "155 min",
        genre: ["Sci-Fi", "Adventure", "Drama"],
        language: "English",
        ott: ["Prime", "Hotstar"],
        verdict: "Epic sci-fi spectacle with stunning visuals and world-building.",
        pros: [
            "Breathtaking cinematography",
            "Faithful adaptation",
            "Powerful score",
            "Strong performances"
        ],
        cons: [
            "Slow pacing",
            "Only covers part of the story"
        ],
        ratings: {
            story: 8.5,
            acting: 8.5,
            direction: 9.0,
            music: 9.5
        },
        trailer: "https://www.youtube.com/embed/8g18jFHCLXk"
    },
    {
        id: 8,
        title: "The Office",
        year: 2005,
        type: "series",
        rating: 8.9,
        poster: "https://m.media-amazon.com/images/M/MV5BMDNkOTE4NDQtMTNmYi00MWE0LWE4ZTktYTc0NzhhNWIzNzJiXkEyXkFqcGdeQXVyMzQ2MDI5NjU@._V1_.jpg",
        backdrop: "https://m.media-amazon.com/images/M/MV5BMDNkOTE4NDQtMTNmYi00MWE0LWE4ZTktYTc0NzhhNWIzNzJiXkEyXkFqcGdeQXVyMzQ2MDI5NjU@._V1_.jpg",
        duration: "9 Seasons",
        genre: ["Comedy"],
        language: "English",
        ott: ["Netflix", "Prime"],
        verdict: "Hilarious workplace comedy that never gets old.",
        pros: [
            "Relatable humor",
            "Memorable characters",
            "Great rewatch value",
            "Perfect comedic timing"
        ],
        cons: [
            "Quality dips in later seasons",
            "Some dated references"
        ],
        ratings: {
            story: 8.5,
            acting: 9.0,
            direction: 8.5,
            music: 7.5
        },
        seasons: [
            { season: 1, rating: 7.5 },
            { season: 2, rating: 9.0 },
            { season: 3, rating: 9.2 },
            { season: 4, rating: 9.0 },
            { season: 5, rating: 8.8 },
            { season: 6, rating: 8.5 },
            { season: 7, rating: 8.0 },
            { season: 8, rating: 7.0 },
            { season: 9, rating: 7.5 }
        ],
        bingeMeter: "Yes",
        trailer: "https://www.youtube.com/embed/LHOtME2DL4g"
    },
    {
        id: 9,
        title: "Interstellar",
        year: 2014,
        type: "movie",
        rating: 9.0,
        poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/pbrkL804c8yAv3zBZR4QPPEJZ3k.jpg",
        duration: "169 min",
        genre: ["Sci-Fi", "Drama", "Adventure"],
        language: "English",
        ott: ["Netflix", "Prime"],
        verdict: "Emotional sci-fi epic that explores love, time, and humanity's future.",
        pros: [
            "Stunning visuals and cinematography",
            "Emotional depth and character development",
            "Hans Zimmer's powerful score",
            "Thought-provoking themes"
        ],
        cons: [
            "Complex scientific concepts may confuse some",
            "Long runtime"
        ],
        ratings: {
            story: 9.0,
            acting: 9.0,
            direction: 9.5,
            music: 9.5
        },
        trailer: "https://www.youtube.com/embed/zSWdZVtXT7E"
    },
    {
        id: 10,
        title: "Game of Thrones",
        year: 2011,
        type: "series",
        rating: 9.2,
        poster: "https://image.tmdb.org/t/p/w500/u3bZgnGQ9T01sWNhyveQz0wH0Hl.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/2OMB0ynKlyIenMJWI2Dy9IWT4cM.jpg",
        duration: "8 Seasons",
        genre: ["Drama", "Action", "Adventure"],
        language: "English",
        ott: ["Hotstar"],
        verdict: "Epic fantasy drama with complex characters and political intrigue.",
        pros: [
            "Rich world-building",
            "Complex characters and storylines",
            "High production values",
            "Unpredictable plot twists"
        ],
        cons: [
            "Final seasons received criticism",
            "Violence and mature themes"
        ],
        ratings: {
            story: 9.0,
            acting: 9.5,
            direction: 9.0,
            music: 9.0
        },
        seasons: [
            { season: 1, rating: 9.0 },
            { season: 2, rating: 9.2 },
            { season: 3, rating: 9.5 },
            { season: 4, rating: 9.8 },
            { season: 5, rating: 9.0 },
            { season: 6, rating: 9.2 },
            { season: 7, rating: 8.5 },
            { season: 8, rating: 7.0 }
        ],
        bingeMeter: "Yes",
        trailer: "https://www.youtube.com/embed/bjqEWgDVPe0"
    },
    {
        id: 11,
        title: "The Matrix",
        year: 1999,
        type: "movie",
        rating: 9.1,
        poster: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/fNG7e7RTqwhA8y2vLy5f7hSmvzD.jpg",
        duration: "136 min",
        genre: ["Action", "Sci-Fi"],
        language: "English",
        ott: ["Netflix", "Prime"],
        verdict: "Revolutionary sci-fi action film that redefined cinema.",
        pros: [
            "Groundbreaking visual effects",
            "Philosophical depth",
            "Iconic action sequences",
            "Innovative storytelling"
        ],
        cons: [
            "Complex concepts may be confusing",
            "Sequel quality varies"
        ],
        ratings: {
            story: 9.5,
            acting: 8.5,
            direction: 9.5,
            music: 9.0
        },
        trailer: "https://www.youtube.com/embed/vKQi3bBA1y8"
    },
    {
        id: 12,
        title: "The Mandalorian",
        year: 2019,
        type: "series",
        rating: 8.7,
        poster: "https://image.tmdb.org/t/p/w500/sWgBv7LV2PRoQgkxwlibdGXKz1S.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/9ijMGlJKqcslswWUzTEwScM82CO.jpg",
        duration: "3 Seasons",
        genre: ["Sci-Fi", "Action", "Adventure"],
        language: "English",
        ott: ["Hotstar"],
        verdict: "Fresh take on Star Wars universe with heart and adventure.",
        pros: [
            "Strong character development",
            "Beautiful cinematography",
            "Baby Yoda charm",
            "Faithful to Star Wars spirit"
        ],
        cons: [
            "Some episodes feel like filler",
            "Pacing can be slow"
        ],
        ratings: {
            story: 8.5,
            acting: 8.5,
            direction: 9.0,
            music: 9.0
        },
        seasons: [
            { season: 1, rating: 8.8 },
            { season: 2, rating: 9.0 },
            { season: 3, rating: 8.2 }
        ],
        bingeMeter: "Yes",
        trailer: "https://www.youtube.com/embed/aOC8E8z_ifw"
    },
    {
        id: 13,
        title: "Pulp Fiction",
        year: 1994,
        type: "movie",
        rating: 9.3,
        poster: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/suaEOtk1N1sgg2MTM7oZd8cf2p3.jpg",
        duration: "154 min",
        genre: ["Crime", "Drama"],
        language: "English",
        ott: ["Netflix"],
        verdict: "Quentin Tarantino's masterpiece of nonlinear storytelling.",
        pros: [
            "Brilliant dialogue",
            "Unique narrative structure",
            "Memorable characters",
            "Iconic soundtrack"
        ],
        cons: [
            "Violence may be excessive for some",
            "Nonlinear structure can confuse"
        ],
        ratings: {
            story: 9.5,
            acting: 9.5,
            direction: 9.5,
            music: 9.5
        },
        trailer: "https://www.youtube.com/embed/s7EdQ4FqbhY"
    },
    {
        id: 14,
        title: "The Witcher",
        year: 2019,
        type: "series",
        rating: 8.2,
        poster: "https://image.tmdb.org/t/p/w500/7vjaCdMw15FEbXyLQTVa04URsPm.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/7vjaCdMw15FEbXyLQTVa04URsPm.jpg",
        duration: "3 Seasons",
        genre: ["Fantasy", "Action", "Drama"],
        language: "English",
        ott: ["Netflix"],
        verdict: "Dark fantasy series with compelling characters and world-building.",
        pros: [
            "Strong lead performance",
            "Rich fantasy world",
            "Action sequences",
            "Faithful to source material"
        ],
        cons: [
            "Complex timeline can be confusing",
            "Some pacing issues"
        ],
        ratings: {
            story: 8.0,
            acting: 8.5,
            direction: 8.0,
            music: 8.5
        },
        seasons: [
            { season: 1, rating: 8.0 },
            { season: 2, rating: 8.5 },
            { season: 3, rating: 8.0 }
        ],
        bingeMeter: "Yes",
        trailer: "https://www.youtube.com/embed/ndl1W4ltcmg"
    },
    {
        id: 15,
        title: "The Shawshank Redemption",
        year: 1994,
        type: "movie",
        rating: 9.7,
        poster: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/iNh3BivHyg5sQRPP1KOkzguEX0H.jpg",
        duration: "142 min",
        genre: ["Drama"],
        language: "English",
        ott: ["Netflix", "Prime"],
        verdict: "The greatest film ever made about hope and friendship.",
        pros: [
            "Perfect storytelling",
            "Outstanding performances",
            "Emotional depth",
            "Timeless themes"
        ],
        cons: [
            "None - it's perfect"
        ],
        ratings: {
            story: 10,
            acting: 10,
            direction: 9.5,
            music: 9.0
        },
        trailer: "https://www.youtube.com/embed/6hB3S9bIaco"
    },
    {
        id: 16,
        title: "Money Heist",
        year: 2017,
        type: "series",
        rating: 8.5,
        poster: "https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg",
        duration: "5 Seasons",
        genre: ["Crime", "Drama", "Thriller"],
        language: "Spanish",
        ott: ["Netflix"],
        verdict: "Thrilling heist drama with clever twists and emotional depth.",
        pros: [
            "Engaging plot",
            "Well-developed characters",
            "Suspenseful moments",
            "Great ensemble cast"
        ],
        cons: [
            "Some plot holes",
            "Later seasons feel stretched"
        ],
        ratings: {
            story: 8.5,
            acting: 8.5,
            direction: 8.5,
            music: 8.5
        },
        seasons: [
            { season: 1, rating: 8.5 },
            { season: 2, rating: 8.8 },
            { season: 3, rating: 8.5 },
            { season: 4, rating: 8.2 },
            { season: 5, rating: 8.0 }
        ],
        bingeMeter: "Yes",
        trailer: "https://www.youtube.com/embed/_InqQJRqGW4"
    },
    {
        id: 17,
        title: "Fight Club",
        year: 1999,
        type: "movie",
        rating: 9.0,
        poster: "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/87hTDiay2N2qWyX4amjHs2WUL18.jpg",
        duration: "139 min",
        genre: ["Drama"],
        language: "English",
        ott: ["Prime"],
        verdict: "Mind-bending critique of consumerism and masculinity.",
        pros: [
            "Brilliant twist",
            "Powerful social commentary",
            "Strong performances",
            "Stylish direction"
        ],
        cons: [
            "Violent content",
            "Complex themes"
        ],
        ratings: {
            story: 9.5,
            acting: 9.0,
            direction: 9.5,
            music: 8.5
        },
        trailer: "https://www.youtube.com/embed/qtRKdVHc-cE"
    },
    {
        id: 18,
        title: "Squid Game",
        year: 2021,
        type: "series",
        rating: 8.5,
        poster: "https://m.media-amazon.com/images/M/MV5BYWE3MDVkN2EtNjQ5MS00ZDQ4LTliNzYtMjc2YWMzMDEwMTA3XkEyXkFqcGdeQXVyMTEzMTI1Mjk3._V1_FMjpg_UX1000_.jpg",
        backdrop: "https://m.media-amazon.com/images/M/MV5BYWE3MDVkN2EtNjQ5MS00ZDQ4LTliNzYtMjc2YWMzMDEwMTA3XkEyXkFqcGdeQXVyMTEzMTI1Mjk3._V1_FMjpg_UX1000_.jpg",
        duration: "1 Season",
        genre: ["Drama", "Thriller", "Action"],
        language: "Korean",
        ott: ["Netflix"],
        verdict: "Brutal survival drama with social commentary.",
        pros: [
            "Unique concept",
            "Social commentary",
            "Suspenseful",
            "Memorable characters"
        ],
        cons: [
            "Very violent",
            "Some plot inconsistencies"
        ],
        ratings: {
            story: 8.5,
            acting: 8.5,
            direction: 8.5,
            music: 8.0
        },
        seasons: [
            { season: 1, rating: 8.5 }
        ],
        bingeMeter: "Yes",
        trailer: "https://www.youtube.com/embed/oqxAJKy0ii4"
    },
    {
        id: 19,
        title: "The Godfather",
        year: 1972,
        type: "movie",
        rating: 9.8,
        poster: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/tmU7GeKVybMWFButWEGl2M4GeiP.jpg",
        duration: "175 min",
        genre: ["Crime", "Drama"],
        language: "English",
        ott: ["Prime"],
        verdict: "The definitive crime epic and cinematic masterpiece.",
        pros: [
            "Perfect direction",
            "Iconic performances",
            "Masterful storytelling",
            "Timeless classic"
        ],
        cons: [
            "Long runtime",
            "Violent content"
        ],
        ratings: {
            story: 10,
            acting: 10,
            direction: 10,
            music: 9.5
        },
        trailer: "https://www.youtube.com/embed/UaVTIH8mujA"
    },
    {
        id: 20,
        title: "Friends",
        year: 1994,
        type: "series",
        rating: 9.0,
        poster: "https://m.media-amazon.com/images/M/MV5BOTJjNmM1YzMtZTVhZS00MjFhLWE0MmUtNGU0Njc0ZDEyNDYwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        backdrop: "https://m.media-amazon.com/images/M/MV5BOTJjNmM1YzMtZTVhZS00MjFhLWE0MmUtNGU0Njc0ZDEyNDYwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        duration: "10 Seasons",
        genre: ["Comedy"],
        language: "English",
        ott: ["Hotstar"],
        verdict: "Iconic sitcom that defined a generation.",
        pros: [
            "Memorable characters",
            "Great chemistry",
            "Timeless humor",
            "Relatable situations"
        ],
        cons: [
            "Some dated references",
            "Quality varies by season"
        ],
        ratings: {
            story: 8.5,
            acting: 9.0,
            direction: 8.5,
            music: 8.0
        },
        seasons: [
            { season: 1, rating: 8.5 },
            { season: 2, rating: 9.0 },
            { season: 3, rating: 9.2 },
            { season: 4, rating: 9.0 },
            { season: 5, rating: 9.5 },
            { season: 6, rating: 9.0 },
            { season: 7, rating: 8.8 },
            { season: 8, rating: 8.5 },
            { season: 9, rating: 8.0 },
            { season: 10, rating: 8.2 }
        ],
        bingeMeter: "Yes",
        trailer: "https://www.youtube.com/embed/IEEbUzffzrk"
    },
    {
        id: 21,
        title: "Avengers: Endgame",
        year: 2019,
        type: "movie",
        rating: 8.8,
        poster: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg",
        duration: "181 min",
        genre: ["Action", "Adventure", "Sci-Fi"],
        language: "English",
        ott: ["Hotstar"],
        verdict: "Epic conclusion to the Infinity Saga.",
        pros: [
            "Satisfying conclusion",
            "Emotional moments",
            "Great action",
            "Fan service done right"
        ],
        cons: [
            "Very long runtime",
            "Requires watching previous films"
        ],
        ratings: {
            story: 8.5,
            acting: 8.5,
            direction: 9.0,
            music: 8.5
        },
        trailer: "https://www.youtube.com/embed/TcMBFSGVi1c"
    },
    {
        id: 22,
        title: "Chernobyl",
        year: 2019,
        type: "series",
        rating: 9.6,
        poster: "https://i.pinimg.com/originals/92/a9/17/92a917d12a5598c4ba5475da9243517f.jpg",
        backdrop: "https://i.pinimg.com/originals/92/a9/17/92a917d12a5598c4ba5475da9243517f.jpg",
        duration: "1 Season",
        genre: ["Drama", "History", "Thriller"],
        language: "English",
        ott: ["Hotstar"],
        verdict: "Tense and terrifying retelling of the nuclear disaster.",
        pros: [
            "Historical accuracy",
            "Outstanding performances",
            "Atmospheric tension",
            "Educational value"
        ],
        cons: [
            "Very disturbing",
            "Some creative liberties"
        ],
        ratings: {
            story: 9.5,
            acting: 9.5,
            direction: 9.5,
            music: 9.0
        },
        seasons: [
            { season: 1, rating: 9.6 }
        ],
        bingeMeter: "Yes",
        trailer: "https://www.youtube.com/embed/s9APLXM9Ei8"
    },
    {
        id: 23,
        title: "Forrest Gump",
        year: 1994,
        type: "movie",
        rating: 9.2,
        poster: "https://tse1.mm.bing.net/th/id/OIP._H0AjghwVyK1TB6XiNV3BQHaLG?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
        backdrop: "https://tse1.mm.bing.net/th/id/OIP._H0AjghwVyK1TB6XiNV3BQHaLG?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
        duration: "142 min",
        genre: ["Drama", "Romance"],
        language: "English",
        ott: ["Netflix", "Prime"],
        verdict: "Heartwarming journey through American history.",
        pros: [
            "Tom Hanks' performance",
            "Emotional storytelling",
            "Historical context",
            "Memorable quotes"
        ],
        cons: [
            "Sentimental for some",
            "Historical liberties"
        ],
        ratings: {
            story: 9.0,
            acting: 9.5,
            direction: 9.0,
            music: 9.0
        },
        trailer: "https://www.youtube.com/embed/bLvqoHptvnQ"
    },
    {
        id: 24,
        title: "The Boys",
        year: 2019,
        type: "series",
        rating: 8.7,
        poster: "https://image.tmdb.org/t/p/w500/mY7SeH4HFFxW1hiI6cWuwCRKptN.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/mY7SeH4HFFxW1hiI6cWuwCRKptN.jpg",
        duration: "4 Seasons",
        genre: ["Action", "Comedy", "Crime"],
        language: "English",
        ott: ["Prime"],
        verdict: "Dark and satirical take on superhero genre.",
        pros: [
            "Dark humor",
            "Social commentary",
            "Strong performances",
            "Unique concept"
        ],
        cons: [
            "Very violent",
            "Mature themes"
        ],
        ratings: {
            story: 8.5,
            acting: 8.5,
            direction: 8.5,
            music: 8.0
        },
        seasons: [
            { season: 1, rating: 8.5 },
            { season: 2, rating: 8.8 },
            { season: 3, rating: 8.7 },
            { season: 4, rating: 8.5 }
        ],
        bingeMeter: "Yes",
        trailer: "https://www.youtube.com/embed/tcrNsIaQ3N8"
    },
    {
        id: 25,
        title: "The Lord of the Rings: The Fellowship",
        year: 2001,
        type: "movie",
        rating: 9.3,
        poster: "https://tse4.mm.bing.net/th/id/OIP.H3wSpSIx_yQXk_rdO6I7fQHaKQ?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
        backdrop: "https://tse4.mm.bing.net/th/id/OIP.H3wSpSIx_yQXk_rdO6I7fQHaKQ?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
        duration: "178 min",
        genre: ["Adventure", "Drama", "Fantasy"],
        language: "English",
        ott: ["Prime"],
        verdict: "Epic fantasy adventure that set new standards.",
        pros: [
            "Stunning visuals",
            "Faithful adaptation",
            "Memorable score",
            "Epic scope"
        ],
        cons: [
            "Long runtime",
            "Requires commitment"
        ],
        ratings: {
            story: 9.5,
            acting: 9.0,
            direction: 9.5,
            music: 9.5
        },
        trailer: "https://www.youtube.com/embed/V75dMMIW2B4"
    },
    {
        id: 26,
        title: "House of Cards",
        year: 2013,
        type: "series",
        rating: 8.7,
        poster: "https://static1.cbrimages.com/wordpress/wp-content/uploads/2023/10/house-of-cards.jpg",
        backdrop: "https://static1.cbrimages.com/wordpress/wp-content/uploads/2023/10/house-of-cards.jpg",
        duration: "6 Seasons",
        genre: ["Drama", "Thriller"],
        language: "English",
        ott: ["Netflix"],
        verdict: "Political thriller with Machiavellian characters.",
        pros: [
            "Kevin Spacey's performance",
            "Political intrigue",
            "Sharp writing",
            "Compelling characters"
        ],
        cons: [
            "Later seasons declined",
            "Controversial lead actor"
        ],
        ratings: {
            story: 8.5,
            acting: 9.0,
            direction: 8.5,
            music: 8.0
        },
        seasons: [
            { season: 1, rating: 9.0 },
            { season: 2, rating: 9.2 },
            { season: 3, rating: 8.5 },
            { season: 4, rating: 8.0 },
            { season: 5, rating: 7.5 },
            { season: 6, rating: 6.5 }
        ],
        bingeMeter: "Maybe",
        trailer: "https://www.youtube.com/embed/ULwUzF1q5w4"
    },
    {
        id: 27,
        title: "Joker",
        year: 2019,
        type: "movie",
        rating: 8.8,
        poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/n6bUvigpRFqSwmPp1m2YADdbRBc.jpg",
        duration: "122 min",
        genre: ["Crime", "Drama", "Thriller"],
        language: "English",
        ott: ["Netflix", "Prime"],
        verdict: "Dark character study with Joaquin Phoenix's masterful performance.",
        pros: [
            "Joaquin Phoenix's performance",
            "Atmospheric direction",
            "Social commentary",
            "Compelling origin story"
        ],
        cons: [
            "Very dark and disturbing",
            "Violent content"
        ],
        ratings: {
            story: 8.5,
            acting: 9.5,
            direction: 9.0,
            music: 8.5
        },
        trailer: "https://www.youtube.com/embed/zAGVQLH8O4c"
    },
    {
        id: 28,
        title: "Narcos",
        year: 2015,
        type: "series",
        rating: 8.8,
        poster: "https://tse1.mm.bing.net/th/id/OIP.teONlreUBBRcIQmJtTHHdgHaJT?cb=ucfimg2&ucfimg=1&w=611&h=768&rs=1&pid=ImgDetMain&o=7&rm=3",
        backdrop: "https://tse1.mm.bing.net/th/id/OIP.teONlreUBBRcIQmJtTHHdgHaJT?cb=ucfimg2&ucfimg=1&w=611&h=768&rs=1&pid=ImgDetMain&o=7&rm=3",
        duration: "3 Seasons",
        genre: ["Crime", "Drama", "Thriller"],
        language: "English",
        ott: ["Netflix"],
        verdict: "Gripping true crime drama about the drug war.",
        pros: [
            "Compelling true story",
            "Strong performances",
            "Authentic setting",
            "Tense narrative"
        ],
        cons: [
            "Violent content",
            "Some historical liberties"
        ],
        ratings: {
            story: 8.5,
            acting: 8.5,
            direction: 8.5,
            music: 8.5
        },
        seasons: [
            { season: 1, rating: 8.8 },
            { season: 2, rating: 9.0 },
            { season: 3, rating: 8.5 }
        ],
        bingeMeter: "Yes",
        trailer: "https://www.youtube.com/embed/xl9x7gDNnsc"
    },
    {
        id: 29,
        title: "1917",
        year: 2019,
        type: "movie",
        rating: 8.7,
        poster: "https://image.tmdb.org/t/p/w500/iZf0KyrE25z1sage4SYFLCCrMi9.jpg",
        backdrop: "https://image.tmdb.org/t/p/w1280/AuGiPiGMYMkSosOJ3BQjDEAEWt2.jpg",
        duration: "119 min",
        genre: ["Drama", "War"],
        language: "English",
        ott: ["Prime"],
        verdict: "Technical masterpiece with immersive one-shot cinematography.",
        pros: [
            "Innovative cinematography",
            "Immersive experience",
            "Emotional impact",
            "Technical achievement"
        ],
        cons: [
            "War violence",
            "Some may find gimmicky"
        ],
        ratings: {
            story: 8.5,
            acting: 8.5,
            direction: 9.5,
            music: 9.0
        },
        trailer: "https://www.youtube.com/embed/YqNYrYUiMfg"
    },
    {
        id: 30,
        title: "True Detective",
        year: 2014,
        type: "series",
        rating: 9.0,
        poster: "https://m.media-amazon.com/images/M/MV5BYjgwYzA1NWMtNDYyZi00ZGQyLWI5NTktMDYwZjE2OTIwZWEwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        backdrop: "https://m.media-amazon.com/images/M/MV5BYjgwYzA1NWMtNDYyZi00ZGQyLWI5NTktMDYwZjE2OTIwZWEwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        duration: "4 Seasons",
        genre: ["Crime", "Drama", "Mystery"],
        language: "English",
        ott: ["Hotstar"],
        verdict: "Atmospheric crime anthology with philosophical depth.",
        pros: [
            "Outstanding first season",
            "Complex characters",
            "Atmospheric direction",
            "Deep themes"
        ],
        cons: [
            "Season quality varies",
            "Slow pacing"
        ],
        ratings: {
            story: 9.0,
            acting: 9.5,
            direction: 9.0,
            music: 8.5
        },
        seasons: [
            { season: 1, rating: 9.5 },
            { season: 2, rating: 7.5 },
            { season: 3, rating: 8.5 },
            { season: 4, rating: 8.8 }
        ],
        bingeMeter: "Yes",
        trailer: "https://www.youtube.com/embed/TXwCoNwBSkQ"
    }
];

// ===== UTILITY FUNCTIONS =====

/**
 * Get rating class based on score
 */
function getRatingClass(rating) {
    if (rating >= 8.0) return 'rating-high';
    if (rating >= 6.0) return 'rating-medium';
    return 'rating-low';
}

/**
 * Format OTT badge HTML
 */
function formatOTTBadge(ott) {
    const ottClasses = {
        'Netflix': 'ott-netflix',
        'Prime': 'ott-prime',
        'Hotstar': 'ott-hotstar'
    };
    
    return ott.map(platform => 
        `<span class="ott-badge ${ottClasses[platform] || ''}">${platform}</span>`
    ).join('');
}

/**
 * Render review card HTML
 */
function renderReviewCard(review, isTopRated = false) {
    const cardClass = isTopRated ? 'review-card top-rated-card' : 'review-card';
    const ratingClass = getRatingClass(review.rating);
    
    // Use poster image if available, otherwise fallback to gradient
    const hasPoster = review.poster && review.poster.trim() !== '';
    const imageStyle = hasPoster 
        ? `background-image: url('${review.poster}'); background-size: cover; background-position: center;`
        : '';
    const fallbackStyle = !hasPoster ? 'display: flex; align-items: center; justify-content: center; color: white; font-size: 1.5rem; font-weight: 700; text-align: center; padding: 1rem;' : '';
    const fallbackContent = !hasPoster ? review.title : '';
    
    return `
        <div class="${cardClass}" data-id="${review.id}" onclick="viewReview(${review.id})">
            <div class="review-card-image" style="${imageStyle} ${fallbackStyle}">
                ${fallbackContent}
            </div>
            <div class="review-card-overlay">
                <button class="btn-view-review">View Review</button>
            </div>
            <div class="review-card-content">
                <h3 class="review-card-title">${review.title}</h3>
                <div class="review-card-meta">
                    <span>${review.year}</span>
                    <span class="rating-badge ${ratingClass}">${review.rating}/10</span>
                </div>
                <p class="review-card-verdict">${review.verdict}</p>
            </div>
        </div>
    `;
}

/**
 * Render review cards in container
 */
function renderReviewCards(containerId, reviews, isTopRated = false) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = reviews.map(review => 
        renderReviewCard(review, isTopRated)
    ).join('');
}

/**
 * Filter reviews based on criteria
 */
function filterReviews(filters) {
    return reviewsData.filter(review => {
        // Genre filter
        if (filters.genre && filters.genre !== 'all') {
            if (!review.genre.includes(filters.genre)) return false;
        }
        
        // Rating filter
        if (filters.rating) {
            const minRating = parseFloat(filters.rating);
            if (review.rating < minRating) return false;
        }
        
        // Year filter
        if (filters.year && filters.year !== 'all') {
            const yearRange = filters.year.split('-');
            const minYear = parseInt(yearRange[0]);
            const maxYear = parseInt(yearRange[1]) || new Date().getFullYear();
            if (review.year < minYear || review.year > maxYear) return false;
        }
        
        // Type filter
        if (filters.type && filters.type !== 'all') {
            if (review.type !== filters.type) return false;
        }
        
        // Search filter
        if (filters.search) {
            const searchTerm = filters.search.toLowerCase();
            if (!review.title.toLowerCase().includes(searchTerm) &&
                !review.genre.some(g => g.toLowerCase().includes(searchTerm))) {
                return false;
            }
        }
        
        return true;
    });
}

/**
 * Initialize search functionality
 */
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            const searchTerm = e.target.value.trim();
            const filters = {
                genre: document.getElementById('genreFilter')?.value || 'all',
                rating: document.getElementById('ratingFilter')?.value || '',
                year: document.getElementById('yearFilter')?.value || 'all',
                type: document.getElementById('typeFilter')?.value || 'all',
                search: searchTerm
            };
            const filtered = filterReviews(filters);
            renderReviewCards('reviewsGrid', filtered);
            
            const resultsCount = document.getElementById('resultsCount');
            if (resultsCount) {
                resultsCount.textContent = `${filtered.length} results found`;
            }
            
            // Scroll to reviews section if searching
            if (searchTerm.length > 0) {
                scrollToSection('reviews');
            }
        }, 300);
    });
    
    // Also search on Enter key
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const searchTerm = e.target.value.trim();
            if (searchTerm.length > 0) {
                scrollToSection('reviews');
            }
        }
    });
}

/**
 * Initialize filter functionality
 */
function initFilters() {
    const genreFilter = document.getElementById('genreFilter');
    const ratingFilter = document.getElementById('ratingFilter');
    const yearFilter = document.getElementById('yearFilter');
    const typeFilter = document.getElementById('typeFilter');
    
    const applyFilters = () => {
        const filters = {
            genre: genreFilter?.value || 'all',
            rating: ratingFilter?.value || '',
            year: yearFilter?.value || 'all',
            type: typeFilter?.value || 'all',
            search: document.getElementById('searchInput')?.value || ''
        };
        
        const filtered = filterReviews(filters);
        renderReviewCards('reviewsGrid', filtered);
        
        // Update results count
        const resultsCount = document.getElementById('resultsCount');
        if (resultsCount) {
            resultsCount.textContent = `${filtered.length} results found`;
        }
    };
    
    if (genreFilter) genreFilter.addEventListener('change', applyFilters);
    if (ratingFilter) ratingFilter.addEventListener('change', applyFilters);
    if (yearFilter) yearFilter.addEventListener('change', applyFilters);
    if (typeFilter) typeFilter.addEventListener('change', applyFilters);
}

/**
 * View review details (opens modal)
 */
function viewReview(id) {
    const review = reviewsData.find(r => r.id === id);
    if (!review) return;
    
    const modal = document.getElementById('reviewDetailsModal');
    const content = document.getElementById('reviewDetailsContent');
    
    if (!modal || !content) return;
    
    // Build review details HTML
    const isMobile = window.innerWidth <= 576;
    const bannerMargin = isMobile ? '0' : '-2rem -2rem 2rem -2rem';
    const bannerPadding = isMobile ? '1.5rem 1rem' : '2rem';
    const flexDirection = isMobile ? 'column' : 'row';
    const titleSize = isMobile ? '1.5rem' : '2.5rem';
    const posterSize = isMobile ? '150px' : '200px';
    const posterHeight = isMobile ? '225px' : '300px';
    
    let detailsHTML = `
        <div class="review-banner" style="background-image: url('${review.backdrop || ''}'); min-height: ${isMobile ? 'auto' : '300px'}; margin: ${bannerMargin}; padding: ${bannerPadding}; position: relative;">
            <div style="position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: linear-gradient(to bottom, transparent 0%, rgba(20,20,20,0.9) 100%);"></div>
            <div style="position: relative; z-index: 2; display: flex; flex-direction: ${flexDirection}; gap: ${isMobile ? '1rem' : '2rem'}; align-items: center; ${isMobile ? 'text-align: center;' : ''}">
                <div id="reviewPosterModal" class="review-poster" style="width: ${posterSize}; height: ${posterHeight}; ${isMobile ? 'margin: 0 auto;' : ''}"></div>
                <div style="${isMobile ? 'width: 100%;' : ''}">
                    <h1 style="font-size: ${titleSize}; margin-bottom: 0.5rem; ${isMobile ? 'word-wrap: break-word;' : ''}">${review.title}</h1>
                    <p style="font-size: ${isMobile ? '0.9rem' : '1.2rem'}; color: var(--text-muted); margin-bottom: 1rem;">${review.year}</p>
                    <div class="review-rating-circle" style="margin-bottom: 1rem; ${isMobile ? 'margin-left: auto; margin-right: auto; width: 60px; height: 60px; font-size: 1.3rem;' : ''}">
                        <span>${review.rating}</span>
                    </div>
                    <div class="review-info-row" style="margin-bottom: 1rem; ${isMobile ? 'flex-direction: column; align-items: center; gap: 0.5rem;' : ''}">
                        <div class="review-info-item">
                            <span>⏱</span>
                            <span>${review.duration}</span>
                        </div>
                        <div class="review-info-item">
                            <span>🎬</span>
                            <span>${review.genre.join(', ')}</span>
                        </div>
                        <div class="review-info-item">
                            <span>🌐</span>
                            <span>${review.language}</span>
                        </div>
                        <div class="review-info-item">
                            <span>📺</span>
                            <span>${formatOTTBadge(review.ott)}</span>
                        </div>
                    </div>
                    ${review.trailer ? `<div style="${isMobile ? 'text-align: center;' : ''}"><button class="btn-hero btn-primary-hero" onclick="openTrailerModal('${review.trailer}')">Watch Trailer</button></div>` : ''}
                </div>
            </div>
        </div>
        
        <div class="verdict-summary mb-4">
            <h3>Verdict</h3>
            <p>${review.verdict}</p>
        </div>

        <div class="pros-cons-container mb-4">
            <div class="pros-list">
                <h4>Pros</h4>
                <ul>
                    ${review.pros.map(pro => `<li>${pro}</li>`).join('')}
                </ul>
            </div>
            <div class="cons-list">
                <h4>Cons</h4>
                <ul>
                    ${review.cons.map(con => `<li>${con}</li>`).join('')}
                </ul>
            </div>
        </div>

        <div class="rating-breakdown mb-4">
            <h3>Rating Breakdown</h3>
            <div class="rating-item">
                <span class="rating-label">Story</span>
                <div class="rating-bar-container">
                    <div class="rating-bar" style="width: ${review.ratings.story * 10}%"></div>
                </div>
                <span class="rating-value">${review.ratings.story}/10</span>
            </div>
            <div class="rating-item">
                <span class="rating-label">Acting</span>
                <div class="rating-bar-container">
                    <div class="rating-bar" style="width: ${review.ratings.acting * 10}%"></div>
                </div>
                <span class="rating-value">${review.ratings.acting}/10</span>
            </div>
            <div class="rating-item">
                <span class="rating-label">Direction</span>
                <div class="rating-bar-container">
                    <div class="rating-bar" style="width: ${review.ratings.direction * 10}%"></div>
                </div>
                <span class="rating-value">${review.ratings.direction}/10</span>
            </div>
            <div class="rating-item">
                <span class="rating-label">Music</span>
                <div class="rating-bar-container">
                    <div class="rating-bar" style="width: ${review.ratings.music * 10}%"></div>
                </div>
                <span class="rating-value">${review.ratings.music}/10</span>
            </div>
        </div>
    `;
    
    // Add series-specific content
    if (review.type === 'series' && review.seasons) {
        detailsHTML += `
            <div class="season-rating-table mb-4">
                <h3 class="mb-3">Season Ratings</h3>
                <table>
                    <thead>
                        <tr>
                            <th>Season</th>
                            <th>Rating</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${review.seasons.map(s => `
                            <tr>
                                <td>Season ${s.season}</td>
                                <td><span class="rating-badge ${getRatingClass(s.rating)}">${s.rating}/10</span></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
        
        if (review.bingeMeter) {
            const bingeClasses = {
                'Yes': 'binge-yes',
                'Maybe': 'binge-maybe',
                'Skip': 'binge-skip'
            };
            detailsHTML += `
                <div class="binge-meter mb-4">
                    <div class="binge-meter-label">Should You Binge?</div>
                    <div class="binge-meter-value ${bingeClasses[review.bingeMeter] || 'binge-maybe'}">${review.bingeMeter}</div>
                </div>
            `;
        }
    }
    
    // Final score
    detailsHTML += `
        <div class="final-score">
            <div class="final-score-number">${review.rating}</div>
            <div class="final-score-label">Out of 10</div>
        </div>
    `;
    
    content.innerHTML = detailsHTML;
    
    // Set poster image
    const posterEl = document.getElementById('reviewPosterModal');
    if (posterEl) {
        if (review.poster && review.poster.trim() !== '') {
            posterEl.style.backgroundImage = `url('${review.poster}')`;
            posterEl.style.backgroundSize = 'cover';
            posterEl.style.backgroundPosition = 'center';
            posterEl.textContent = '';
        } else {
            const colors = [
                'linear-gradient(135deg, #E50914 0%, #f40612 100%)',
                'linear-gradient(135deg, #2196F3 0%, #1976D2 100%)',
                'linear-gradient(135deg, #9C27B0 0%, #7B1FA2 100%)',
                'linear-gradient(135deg, #4CAF50 0%, #388E3C 100%)',
                'linear-gradient(135deg, #FF9800 0%, #F57C00 100%)',
                'linear-gradient(135deg, #F44336 0%, #D32F2F 100%)',
                'linear-gradient(135deg, #00BCD4 0%, #0097A7 100%)',
                'linear-gradient(135deg, #795548 0%, #5D4037 100%)'
            ];
            const colorIndex = review.id ? (review.id - 1) % colors.length : 0;
            posterEl.style.background = colors[colorIndex];
            posterEl.style.display = 'flex';
            posterEl.style.alignItems = 'center';
            posterEl.style.justifyContent = 'center';
            posterEl.style.color = 'white';
            posterEl.style.fontSize = '1.5rem';
            posterEl.style.fontWeight = '700';
            posterEl.textContent = review.title;
        }
    }
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.width = '100%';
    
    // Scroll to top on mobile
    if (window.innerWidth <= 576) {
        window.scrollTo(0, 0);
    }
}

/**
 * Close review details modal
 */
function closeReviewModal() {
    const modal = document.getElementById('reviewDetailsModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        document.body.style.position = '';
        document.body.style.width = '';
    }
}

/**
 * Load review details page
 */
function loadReviewDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const reviewId = parseInt(urlParams.get('id'));
    
    if (!reviewId) {
        window.location.href = 'reviews.html';
        return;
    }
    
    const review = reviewsData.find(r => r.id === reviewId);
    if (!review) {
        window.location.href = 'reviews.html';
        return;
    }
    
    // Set banner background with backdrop image or gradient
    const banner = document.querySelector('.review-banner');
    if (banner) {
        if (review.backdrop && review.backdrop.trim() !== '') {
            banner.style.backgroundImage = `url('${review.backdrop}')`;
            banner.style.backgroundSize = 'cover';
            banner.style.backgroundPosition = 'center';
        } else {
            const colors = [
                'linear-gradient(135deg, #E50914 0%, #f40612 100%)',
                'linear-gradient(135deg, #2196F3 0%, #1976D2 100%)',
                'linear-gradient(135deg, #9C27B0 0%, #7B1FA2 100%)',
                'linear-gradient(135deg, #4CAF50 0%, #388E3C 100%)',
                'linear-gradient(135deg, #FF9800 0%, #F57C00 100%)',
                'linear-gradient(135deg, #F44336 0%, #D32F2F 100%)',
                'linear-gradient(135deg, #00BCD4 0%, #0097A7 100%)',
                'linear-gradient(135deg, #795548 0%, #5D4037 100%)'
            ];
            const colorIndex = review.id ? (review.id - 1) % colors.length : 0;
            banner.style.background = colors[colorIndex];
            banner.style.backgroundImage = 'none';
        }
    }
    
    // Render poster with image or gradient fallback
    const posterImg = document.getElementById('reviewPoster');
    if (posterImg) {
        if (review.poster && review.poster.trim() !== '') {
            posterImg.style.backgroundImage = `url('${review.poster}')`;
            posterImg.style.backgroundSize = 'cover';
            posterImg.style.backgroundPosition = 'center';
            posterImg.textContent = '';
        } else {
            const colors = [
                'linear-gradient(135deg, #E50914 0%, #f40612 100%)',
                'linear-gradient(135deg, #2196F3 0%, #1976D2 100%)',
                'linear-gradient(135deg, #9C27B0 0%, #7B1FA2 100%)',
                'linear-gradient(135deg, #4CAF50 0%, #388E3C 100%)',
                'linear-gradient(135deg, #FF9800 0%, #F57C00 100%)',
                'linear-gradient(135deg, #F44336 0%, #D32F2F 100%)',
                'linear-gradient(135deg, #00BCD4 0%, #0097A7 100%)',
                'linear-gradient(135deg, #795548 0%, #5D4037 100%)'
            ];
            const colorIndex = review.id ? (review.id - 1) % colors.length : 0;
            posterImg.style.background = colors[colorIndex];
            posterImg.style.display = 'flex';
            posterImg.style.alignItems = 'center';
            posterImg.style.justifyContent = 'center';
            posterImg.style.color = 'white';
            posterImg.style.fontSize = '2rem';
            posterImg.style.fontWeight = '700';
            posterImg.style.textAlign = 'center';
            posterImg.style.padding = '2rem';
            posterImg.textContent = review.title;
        }
    }
    
    // Render title and year
    const titleEl = document.getElementById('reviewTitle');
    const yearEl = document.getElementById('reviewYear');
    if (titleEl) titleEl.textContent = review.title;
    if (yearEl) yearEl.textContent = review.year;
    
    // Render rating
    const ratingEl = document.getElementById('reviewRating');
    if (ratingEl) ratingEl.textContent = review.rating;
    
    // Render info row
    const infoRow = document.getElementById('reviewInfo');
    if (infoRow) {
        infoRow.innerHTML = `
            <div class="review-info-item">
                <span>⏱</span>
                <span>${review.duration}</span>
            </div>
            <div class="review-info-item">
                <span>🎬</span>
                <span>${review.genre.join(', ')}</span>
            </div>
            <div class="review-info-item">
                <span>🌐</span>
                <span>${review.language}</span>
            </div>
            <div class="review-info-item">
                <span>📺</span>
                <span>${formatOTTBadge(review.ott)}</span>
            </div>
        `;
    }
    
    // Render verdict
    const verdictEl = document.getElementById('reviewVerdict');
    if (verdictEl) {
        verdictEl.innerHTML = `<p>${review.verdict}</p>`;
    }
    
    // Render pros
    const prosEl = document.getElementById('reviewPros');
    if (prosEl && review.pros) {
        prosEl.innerHTML = review.pros.map(pro => `<li>${pro}</li>`).join('');
    }
    
    // Render cons
    const consEl = document.getElementById('reviewCons');
    if (consEl && review.cons) {
        consEl.innerHTML = review.cons.map(con => `<li>${con}</li>`).join('');
    }
    
    // Render rating breakdown
    if (review.ratings) {
        renderRatingBreakdown(review.ratings);
    }
    
    // Render final score
    const finalScoreEl = document.getElementById('finalScore');
    if (finalScoreEl) {
        finalScoreEl.textContent = review.rating;
    }
    
    // Render series-specific content
    if (review.type === 'series') {
        if (review.seasons) {
            renderSeasonRatings(review.seasons);
        }
        if (review.bingeMeter) {
            renderBingeMeter(review.bingeMeter);
        }
    } else {
        // Hide series-specific sections for movies
        const seasonSection = document.getElementById('seasonRatingsSection');
        const bingeSection = document.getElementById('bingeMeterSection');
        if (seasonSection) seasonSection.style.display = 'none';
        if (bingeSection) bingeSection.style.display = 'none';
    }
    
    // Set trailer
    const trailerBtn = document.getElementById('trailerBtn');
    if (trailerBtn && review.trailer) {
        trailerBtn.onclick = () => openTrailerModal(review.trailer);
    }
}

/**
 * Render rating breakdown
 */
function renderRatingBreakdown(ratings) {
    const container = document.getElementById('ratingBreakdown');
    if (!container) return;
    
    const ratingItems = [
        { label: 'Story', value: ratings.story },
        { label: 'Acting', value: ratings.acting },
        { label: 'Direction', value: ratings.direction },
        { label: 'Music', value: ratings.music }
    ];
    
    container.innerHTML = ratingItems.map(item => `
        <div class="rating-item">
            <span class="rating-label">${item.label}</span>
            <div class="rating-bar-container">
                <div class="rating-bar" style="width: ${item.value * 10}%"></div>
            </div>
            <span class="rating-value">${item.value}/10</span>
        </div>
    `).join('');
}

/**
 * Render season ratings table
 */
function renderSeasonRatings(seasons) {
    const container = document.getElementById('seasonRatings');
    if (!container) return;
    
    container.innerHTML = `
        <table>
            <thead>
                <tr>
                    <th>Season</th>
                    <th>Rating</th>
                </tr>
            </thead>
            <tbody>
                ${seasons.map(s => `
                    <tr>
                        <td>Season ${s.season}</td>
                        <td><span class="rating-badge ${getRatingClass(s.rating)}">${s.rating}/10</span></td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

/**
 * Render binge meter
 */
function renderBingeMeter(value) {
    const container = document.getElementById('bingeMeter');
    if (!container) return;
    
    const classes = {
        'Yes': 'binge-yes',
        'Maybe': 'binge-maybe',
        'Skip': 'binge-skip'
    };
    
    container.innerHTML = `
        <div class="binge-meter-value ${classes[value] || 'binge-maybe'}">${value}</div>
    `;
}

/**
 * Open trailer modal
 */
function openTrailerModal(trailerUrl) {
    const modal = document.getElementById('trailerModal');
    const iframe = document.getElementById('trailerIframe');
    
    if (modal && iframe) {
        iframe.src = trailerUrl;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        document.body.style.position = 'fixed';
        document.body.style.width = '100%';
        
        // Scroll to top on mobile
        if (window.innerWidth <= 576) {
            window.scrollTo(0, 0);
        }
    }
}

/**
 * Close trailer modal
 */
function closeTrailerModal() {
    const modal = document.getElementById('trailerModal');
    const iframe = document.getElementById('trailerIframe');
    
    if (modal && iframe) {
        modal.style.display = 'none';
        iframe.src = '';
        document.body.style.overflow = 'auto';
        document.body.style.position = '';
        document.body.style.width = '';
    }
}

/**
 * Initialize homepage
 */
function initHomePage() {
    // Get trending reviews (top 10 by rating)
    const trending = [...reviewsData]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 10);
    
    renderReviewCards('trendingReviews', trending);
    
    // Get top rated this week (top 6)
    const topRated = [...reviewsData]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 6);
    
    renderReviewCards('topRatedReviews', topRated, true);
    
    // Get new on OTT (recent releases - top 10)
    const newOTT = [...reviewsData]
        .sort((a, b) => b.year - a.year)
        .slice(0, 10);
    
    renderReviewCards('newOTTReviews', newOTT);
}

/**
 * Initialize reviews section
 */
function initReviewsSection() {
    renderReviewCards('reviewsGrid', reviewsData);
    
    // Update results count
    const resultsCount = document.getElementById('resultsCount');
    if (resultsCount) {
        resultsCount.textContent = `${reviewsData.length} results found`;
    }
    
    initSearch();
    initFilters();
}

/**
 * Smooth scroll animation on scroll
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.review-card, .section-header').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ===== INITIALIZE ON PAGE LOAD =====
document.addEventListener('DOMContentLoaded', () => {
    // Close modals when clicking outside
    const trailerModal = document.getElementById('trailerModal');
    const reviewModal = document.getElementById('reviewDetailsModal');
    
    if (trailerModal) {
        window.addEventListener('click', (event) => {
            if (event.target === trailerModal) {
                closeTrailerModal();
            }
        });
    }
    
    if (reviewModal) {
        window.addEventListener('click', (event) => {
            if (event.target === reviewModal) {
                closeReviewModal();
            }
        });
    }
    
    // Initialize single page sections
    initHomePage();
    initReviewsSection();
    initScrollAnimations();
});

// ===== SMOOTH SCROLL FUNCTION =====
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// ===== GO TO TOP FUNCTION =====
function goToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ===== SHOW/HIDE GO TO TOP BUTTON =====
window.addEventListener('scroll', () => {
    const goToTopBtn = document.getElementById('goToTopBtn');
    if (goToTopBtn) {
        if (window.pageYOffset > 300) {
            goToTopBtn.classList.add('show');
        } else {
            goToTopBtn.classList.remove('show');
        }
    }
});

