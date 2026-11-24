// A project, artwork or package. `slideshow` is a Cloudinary tag shown
// instead of `img`; a `price` makes it a package tile (title, bar, price).
type Tile = {
    title: string;
    description: string;
    link?: string;
    img?: string;
    slideshow?: string;
    github?: string;
    price?: string;
};

export default Tile;
