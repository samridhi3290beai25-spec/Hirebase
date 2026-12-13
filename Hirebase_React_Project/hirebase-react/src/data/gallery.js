// IMAGES THROUGH AN ARRAY
// Each item in this array is one image. The ImageSlider component loops over it with .map()
// to show the slides and the small thumbnails, so adding a new image = adding one more object here.
const gallery = [
  {
    id: 1,
    src: "/images/mobile_homepage_ui.jpg",
    alt: "Hirebase home screen shown on a phone",
    title: "Search jobs on the go",
    caption: "A mobile-first home screen with search, categories and featured roles.",
  },
  {
    id: 2,
    src: "/images/mobile_website_blueprint.jpg",
    alt: "Hirebase mobile website blueprint",
    title: "Designed mobile-first",
    caption: "The layout blueprint we used before building the responsive pages.",
  },
  {
    id: 3,
    src: "/images/logo.svg",
    alt: "Hirebase logo",
    title: "The Hirebase brand",
    caption: "Our logo, used in the navbar, footer and browser tab.",
  },
];

export default gallery;
