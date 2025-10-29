export default function User({ user, name, image }) {
    const data = user
        ? {
                name: user.name,
                image: user.image,
            }
        : { name, image };

    return 

}