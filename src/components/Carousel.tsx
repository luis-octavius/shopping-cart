import { useState, useEffect } from "react";
import "./Carousel.css";

export default function Carousel({ imgs }: { imgs: string[] }) {
  const [slideIndex, setSlideIndex] = useState(1);

  useEffect(() => {
    showSlides(slideIndex);
  }, [slideIndex]);

  const plusSlides = (n: number) => {
    setSlideIndex((prev) => {
      const newIndex = prev + n;
      return newIndex > imgs.length ? 1 : newIndex < 1 ? imgs.length : newIndex;
    });
  };

  const showSlides = (n: number) => {
    const slides: NodeListOf<HTMLDivElement> = document.querySelectorAll(".mySlides");
    const dots: NodeListOf<HTMLSpanElement> = document.querySelectorAll(".dot");

    slides.forEach((slide) => {
      slide.style.display = "none";
    });

    dots.forEach((dot) => {
      dot.classList.remove("active");
    });

    if (slides[n - 1]) slides[n - 1].style.display = "block";
    if (dots[n - 1]) dots[n - 1].classList.add("active");
  };

  const currentSlide = (n: number ) => {
    setSlideIndex(n);
  };

  return (
    <>
      <div className="slideshow-container fade">
        {imgs.map((img, index) => (
          <div key={index} className="mySlides fade">
            <div className="numbertext">
              {index + 1} / {imgs.length}
            </div>
            <img
              src={img}
              style={{ width: "100%" }}
              alt={`Slide ${index + 1}`}
            />
          </div>
        ))}

        <button type="button" className="prev" onClick={() => plusSlides(-1)}>
          &#10094;
        </button>
        <button type="button" className="next" onClick={() => plusSlides(1)}>
          &#10095;
        </button>
      </div>
      <br />

      <div style={{ textAlign: "center" }}>
        {imgs.map((_, index) => {
          return (
            <span
              key={index}
              className={`dot ${slideIndex === index + 1 ? "active" : ""}`}
              onClick={() => currentSlide(index + 1)}
            ></span>
          );
        })}
      </div>
    </>
  );
}

