export default function Music({ music, name, artist, year, image }) {
    const data = music
        ? {
                name: music.name,
                artist: music.artist,
                year: music.year,
                image: music.image,
            }
        : { name, artist, year, image };

    return 

}