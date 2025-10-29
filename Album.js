export default function Album({ album, name, artist, year, image }) {
    const data = album
        ? {
                name: album.name,
                artist: album.artist,
                year: album.year,
                image: album.image,
            }
        : { name, artist, year, image };

    return 

}