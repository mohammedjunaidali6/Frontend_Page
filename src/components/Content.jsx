import { useRef } from "react";
import "./Content.css";

const Content = ({ sidebarOpen }) => {
  const carouselRef = useRef(null);

  const scroll = (dir) => {
    if (dir === "left") {
      carouselRef.current.scrollLeft -= carouselRef.current.clientWidth;
    } else {
      carouselRef.current.scrollLeft += carouselRef.current.clientWidth;
    }
  };

  return (
    <main
      className={`content p-4 ${sidebarOpen ? "with-sidebar" : "no-sidebar"}`}
    >
      <h2 className="fw-bold mb-4">Hello, User</h2>

      <section className="mb-5 position-relative">
        <div className="carousel-wrapper rounded p-4 position-relative">
          <h4 className="fw-bold section-heading-inside">
            There should be a Title for this section
          </h4>

          <button
            className="carousel-arrow outside left"
            onClick={() => scroll("left")}
          >
            <i className="bi bi-chevron-left"></i>
          </button>

          <div className="carousel-track d-flex flex-nowrap" ref={carouselRef}>
            <div className="carousel-card bg-light rounded p-3 me-3 flex-shrink-0">
              <p className="fw-semibold mb-2">
                Here goes content for carousel tile #1, it may be title or text.
              </p>
              <div className="small text-muted">13 Mar 2025 | Author Name</div>
            </div>

            <div className="carousel-card bg-light rounded p-3 me-3 flex-shrink-0">
              <p className="fw-semibold mb-2">
                Here goes content for carousel tile #2, it may be title or text.
              </p>
              <div className="small text-muted">18 Mar 2025 | Author Name</div>
            </div>

            <div className="carousel-card bg-light rounded p-3 me-3 flex-shrink-0">
              <p className="fw-semibold mb-2">
                Here goes content for carousel tile #3, it may be title or text.
              </p>
              <div className="small text-muted">21 Mar 2025 | Author Name</div>
            </div>

            <div className="carousel-card bg-light rounded p-3 me-3 flex-shrink-0">
              <p className="fw-semibold mb-2">
                Here goes content for carousel tile #4, it may be title or text.
              </p>
              <div className="small text-muted">25 Mar 2025 | Author Name</div>
            </div>

            <div className="carousel-card bg-light rounded p-3 me-3 flex-shrink-0">
              <p className="fw-semibold mb-2">
                Here goes content for carousel tile #5, it may be title or text.
              </p>
              <div className="small text-muted">28 Mar 2025 | Author Name</div>
            </div>
          </div>

          <button
            className="carousel-arrow outside right"
            onClick={() => scroll("right")}
          >
            <i className="bi bi-chevron-right"></i>
          </button>
        </div>
      </section>

      <section>
        <h4 className="fw-bold mb-3">Section Title</h4>
        <div className="row g-3">
          <div className="col-md-6">
            <div className="card p-3 shadow-sm">
              <div className="fw-bold mb-2">This should be Tile Title 1</div>
              <div className="small text-muted">
                DATA | 07 Oct 2022 | Vladimir Galabov
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card p-3 shadow-sm">
              <div className="fw-bold mb-2">This should be Tile Title 2</div>
              <div className="small text-muted">
                DATA | 08 Oct 2022 | Vladimir Galabov
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card p-3 shadow-sm">
              <div className="fw-bold mb-2">This should be Tile Title 3</div>
              <div className="small text-muted">
                DATA | 09 Oct 2022 | Vladimir Galabov
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card p-3 shadow-sm">
              <div className="fw-bold mb-2">This should be Tile Title 4</div>
              <div className="small text-muted">
                DATA | 10 Oct 2022 | Vladimir Galabov
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Content;
