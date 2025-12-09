import React, { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

import GalleryImg1 from "../../assets/images/gallery/g1.jpg";
import GalleryImg3 from "../../assets/images/gallery/g3.jpg";
import GalleryImg4 from "../../assets/images/gallery/g4.jpg";
import GalleryImg6 from "../../assets/images/gallery/g6.jpg";
import GalleryImg7 from "../../assets/images/gallery/g7.jpg";

const Gallery = () => {
  const images = [GalleryImg1, GalleryImg3, GalleryImg4, GalleryImg6, GalleryImg7];

  const [index, setIndex] = useState(-1);

  return (
    <div className="gallery-grid">
      {images.map((img, i) => (
        <img
          key={i}
          src={img}
          onClick={() => setIndex(i)}
          style={{
            width: "200px",
            margin: "5px",
            cursor: "pointer",
            borderRadius: "8px",
          }}
        />
      ))}

      {index >= 0 && (
        <Lightbox
          open={index >= 0}
          index={index}
          slides={images.map((src) => ({ src }))}
          close={() => setIndex(-1)}
        />
      )}
    </div>
  );
};

export default Gallery;
