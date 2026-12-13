// IMAGE SLIDER - shows pictures from an ARRAY (see data/gallery.js).
// Uses: useState (current slide), useEffect (auto-play timer), useRef (remember if the mouse is over it).
import { useState, useEffect, useRef } from "react";
import gallery from "../data/gallery";

function ImageSlider() {
  const [index, setIndex] = useState(0);          // which image is showing now
  const hovering = useRef(false);                 // useRef: a value that does NOT cause a re-render

  // Auto-play: every 3.5 seconds go to the next image (unless the mouse is on the slider)
  useEffect(() => {
    const timer = setInterval(() => {
      if (!hovering.current) {
        setIndex((current) => (current + 1) % gallery.length);
      }
    }, 3500);

    return () => clearInterval(timer); // cleanup: stop the timer when the component is removed
  }, []);

  const slide = gallery[index];

  function prev() {
    setIndex((index - 1 + gallery.length) % gallery.length);
  }
  function next() {
    setIndex((index + 1) % gallery.length);
  }

  return (
    <section className="slider" aria-label="Hirebase gallery">
      <div
        className="slider-main"
        onMouseEnter={() => (hovering.current = true)}
        onMouseLeave={() => (hovering.current = false)}
      >
        <button type="button" className="slider-btn" onClick={prev} aria-label="Previous image">‹</button>

        <figure className="slider-figure">
          <img src={slide.src} alt={slide.alt} className="slider-img" />
          <figcaption>
            <h3>{slide.title}</h3>
            <p>{slide.caption}</p>
          </figcaption>
        </figure>

        <button type="button" className="slider-btn" onClick={next} aria-label="Next image">›</button>
      </div>

      {/* thumbnails: another .map() over the same array */}
      <div className="slider-thumbs">
        {gallery.map((img, i) => (
          <button
            key={img.id}
            type="button"
            className={`slider-thumb ${i === index ? "active" : ""}`}
            onClick={() => setIndex(i)}
            aria-label={`Show image ${i + 1}`}
          >
            <img src={img.src} alt="" />
          </button>
        ))}
      </div>
    </section>
  );
}

export default ImageSlider;
