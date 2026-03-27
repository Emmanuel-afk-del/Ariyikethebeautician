import React, { useState } from "react";
import "./Gallery.css";

import img1 from "./WhatsApp Image 2026-03-26 at 21.06.34.jpeg";
import img2 from "./WhatsApp Image 2026-03-26 at 21.06.48.jpeg";
import img3 from "./WhatsApp Image 2026-03-26 at 21.06.51.jpeg";
import img4 from "./WhatsApp Image 2026-03-26 at 21.06.52.jpeg";
import img5 from "./WhatsApp Image 2026-03-26 at 21.06.53.jpeg";
import img6 from "./WhatsApp Image 2026-03-26 at 21.06.54.jpeg";
import img7 from "./WhatsApp Image 2026-03-26 at 21.06.62.jpeg"

import video1 from "./WhatsApp Video 2026-03-26 at 20.48.06.mp4";
import video2 from "./WhatsApp Video 2026-03-26 at 20.52.04.mp4";
import video3 from "./WhatsApp Video 2026-03-26 at 21.06.38.mp4";

function Gallery() {
  const [selectedMedia, setSelectedMedia] = useState(null);

  const media = [
    { type: "image", src: img1 },
    { type: "image", src: img2 },
    { type: "video", src: video1 },
    { type: "image", src: img3 },
    { type: "video", src: video2 },
    { type: "image", src: img4 },
    { type: "image", src: img5 },
    { type: "image", src: img6 },
    { type: "video", src: video3 },
    {type: "image", src: img7 },
  ];

  return (
    <div className="gallery">
      <h1>Our Work</h1>

      <div className="gallery-grid">
        {media.map((item, index) => (
          <div
            className={`gallery-item size-${(index % 3) + 1}`}
            key={index}
            onClick={() => setSelectedMedia(item)}
          >
            {item.type === "image" ? (
              <img src={item.src} alt={`Work ${index}`} />
            ) : (
              <video src={item.src} autoPlay loop muted />
            )}
          </div>
        ))}
      </div>

      {/* LIGHTBOX */}
      {selectedMedia && (
        <div className="lightbox" onClick={() => setSelectedMedia(null)}>
          {selectedMedia.type === "image" ? (
            <img src={selectedMedia.src} alt="preview" />
          ) : (
            <video src={selectedMedia.src} controls autoPlay />
          )}
        </div>
      )}
    </div>
  );
}

export default Gallery;
