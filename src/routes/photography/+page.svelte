<script>
    import Album from './Album.svelte';
    let albums = [
        {
            "title": "Fall 2026",
            "album_desc": "Fall 2026 photos.",
            "img_src": "/thumbs/fall-26/fall_26_t-3.jpg",
            "link": "/photography/fall-26"
        },
        {
            "title": "Summer 2026",
            "album_desc": "Summer 2026 photos.",
            "img_src": "/thumbs/summer-26/summer_26_t-4.jpg",
            "link": "/photography/summer-26"
        },
        {
            "title": "India Day Parade 2026",
            "album_desc": "Photos from the 2026 India Day Parade.",
            "img_src": "/thumbs/india-day-26/india_day_26_t-4.jpg",
            "link": "/photography/india-day-26"
        },
        {
            "title": "Rooftop Sunsets 2026",
            "album_desc": "Summer 2026 sunset photos from my building rooftop.",
            "img_src": "/thumbs/rooftop-sunsets-26/rooftop_sunsets_26_t-15.jpg",
            "link": "/photography/rooftop-sunsets-26"
        },
        {
            "title": "Manhattanhenge May 2026",
            "album_desc": "Mahattanhenge photos from May 2026.",
            "img_src": "/thumbs/manhattanhenge-may-26/manhattanhenge_may_26_t-8.jpg",
            "link": "/photography/manhattanhenge-may-26"
        },
        {
            "title": "Spring 2026",
            "album_desc": "Spring 2026 photos.",
            "img_src": "/thumbs/spring-26/spring_26_t-3.jpg",
            "link": "/photography/spring-26"
        },
        {
            "title": "Cherry Blossoms 2026", 
            "album_desc": "Photos of Spring 2026 cherry blossoms around New York City.",
            "img_src": "/thumbs/cherry-blossoms-26/cherry_blossoms_26_t-18.jpg",
            "link": "/photography/cherry-blossoms-26"
        },
        {
            "title": "No Kings (March 2026)",
            "album_desc": "Photos from the No Kings protest in New York City on March 28, 2026.",
            "img_src": "/thumbs/no-kings-march-2026/no_kings_march_2026_t-35.jpg",
            "link": "/photography/no-kings-march-2026"
        },
        {
            "title": "Winter 2025-26",
            "album_desc": "Winter 2025-26 photos.",
            "img_src": "/thumbs/winter-2526/winter_2526_t-17.jpg",
            "link": "/photography/winter-2526"
        },
        {
            "title": "Ice Out for Good",
            "album_desc": "Photos from the Ice Out for Good protest in New York City on January 11, 2026.",
            "img_src": "/thumbs/ice-out/ice_out_t-39.jpg",
            "link": "/photography/ice-out"
        },
        {
            "title": "Fall 2025",
            "album_desc": "Fall 2025 photos.",
            "img_src": "/thumbs/fall-25/fall_25_t-14.jpg",
            "link": "/photography/fall-25"
        },
        {
            "title": "Summer 2025",
            "album_desc": "Summer 2025 photos.",
            "img_src": "/thumbs/summer-25/summer_25_t-15.jpg",
            "link": "/photography/summer-25"
        },
        {
            "title": "Window Sunsets 2025",
            "album_desc": "Summer 2025 sunset photos from my window.",
            "img_src": "/thumbs/window-sunsets-25/window_sunsets_25_t-24.jpg",
            "link": "/photography/window-sunsets-25"
        },
        {
            "title": "No Kings (June 2025)",
            "album_desc": "Photos from the No Kings protest in New York City on June 14, 2025.",
            "img_src": "/thumbs/no-kings-june-2025/no_kings_june_2025_t-28.jpg",
            "link": "/photography/no-kings-june-2025"
        },
        {
            "title": "(Almost) Manhattanhenge May 2025",
            "album_desc": "Not-quite-Mahattanhenge photos from May 2025.",
            "img_src": "/thumbs/almost-manhattanhenge-may-25/almost_manhattanhenge_may_25_t-5.jpg",
            "link": "/photography/almost-manhattanhenge-may-25"
        },
        {
            "title": "Spring 2025",
            "album_desc": "Spring 2025 photos.",
            "img_src": "/thumbs/spring-25/spring_25_t-6.jpg",
            "link": "/photography/spring-25"
        },
        {
            "title": "No Kings (April 2025)",
            "album_desc": "Photos from the No Kings protest in New York City on April 19, 2025.",
            "img_src": "/thumbs/no-kings/no_kings_t-36.jpg",
            "link": "/photography/no-kings"
        },
        {
            "title": "Cherry Blossoms 2025", 
            "album_desc": "Photos of Spring 2025 cherry blossoms in Central Park.",
            "img_src": "/thumbs/cherry-blossoms/cherry_blossoms_t-25.jpg",
            "link": "/photography/cherry-blossoms"
        },
        {
            "title": "Hands Off",
            "album_desc": "Photos from the Hands Off protest in New York City on April 5, 2025.",
            "img_src": "/thumbs/hands-off/hands_off_t-46.jpg",
            "link": "/photography/hands-off"
        },
        {
            "title": "Winter 2024-25",
            "album_desc": "Winter 2024-25 photos.",
            "img_src": "/thumbs/winter-2425/winter_2425_t-10.jpg",
            "link": "/photography/winter-2425"
        },
        {
            "title": "Fall 2024",
            "album_desc": "Fall 2024 photos.",
            "img_src": "/thumbs/fall-24/fall_24_t-14.jpg",
            "link": "/photography/fall-24"
        },
        {
            "title": "Summer 2024",
            "album_desc": "Summer 2024 photos.",
            "img_src": "/thumbs/summer-24/summer_24_t-7.jpg",
            "link": "/photography/summer-24"
        },
        {
            "title": "Cherry Blossoms 2024", 
            "album_desc": "Photos of Spring 2024 cherry blossoms in Central Park.",
            "img_src": "/thumbs/cherry-blossoms-24/cherry_blossoms_24_t-6.jpg",
            "link": "/photography/cherry-blossoms-24"
        },
        {
            "title": "2024 Solar Eclipse", 
            "album_desc": "Photos of the April 8, 2024 total solar eclipse.",
            "img_src": "/thumbs/eclipse-24/eclipse_24_t-18.jpg",
            "link": "/photography/eclipse-24"
        },
        {
            "title": "Winter 2023-24",
            "album_desc": "Winter 2023-24 photos.",
            "img_src": "/thumbs/winter-2324/winter_2324_t-1.jpg",
            "link": "/photography/winter-2324"
        },
        {
            "title": "Fall 2023",
            "album_desc": "Fall 2023 photos.",
            "img_src": "/thumbs/fall-23/fall_23_t-3.jpg",
            "link": "/photography/fall-23"
        },
        {
            "title": "Manhattanhenge 2023",
            "album_desc": "Manhattanhenge 2023 photos.",
            "img_src": "/thumbs/manhattanhenge-23/manhattanhenge_23_t-8.jpg",
            "link": "/photography/manhattanhenge-23"
        },
        {
            "title": "Winter 2022-23",
            "album_desc": "Winter 2022-23 photos.",
            "img_src": "/thumbs/winter-2223/winter_2223_t-6.jpg",
            "link": "/photography/winter-2223"
        },
        {
            "title": "Fall 2022",
            "album_desc": "Fall 2022 photos.",
            "img_src": "/thumbs/fall-22/fall_22_t-5.jpg",
            "link": "/photography/fall-22"
        },
        {
            "title": "Summer 2022",
            "album_desc": "Summer 2022 photos.",
            "img_src": "/thumbs/summer-22/summer_22_t-5.jpg",
            "link": "/photography/summer-22"
        },
    ];
</script>
<svelte:head>
    <title>Photography | Gautam Hathi</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/fancybox/3.5.7/jquery.fancybox.min.css" integrity="sha256-Vzbj7sDDS/woiFS3uNKo8eIuni59rjyNGtXfstRzStA=" crossorigin="anonymous" />
    <style lang="scss">
        @import "../../lib/photography/photography.scss";
    </style>
</svelte:head>
<body>
    <div class="row main-content">
        <div class="col-md-10 offset-md-1" id="photos">
            <h1>Photography</h1>
        </div>
        <div class="row col-md-10 offset-md-1"> 
            {#each albums as album}
                <Album title={album.title} album_desc={album.album_desc} img_src={album.img_src} link={album.link}/>
            {/each}
        </div>
    </div>
</body>