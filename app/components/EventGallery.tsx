"use client";

import { Galleria } from 'primereact/galleria';
import { useState, useEffect } from 'react';

export default function EventGallery({ images }: { images: string[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const itemTemplate = (item: string) => {
    return (
      <img
        src={item}
        alt="Event Bild"
        style={{ width: "100%", height: 500, objectFit: "contain", display: "block", borderRadius: "12px" }}
      />
    );
  };

  const thumbnailTemplate = (item: string) => {
    return (
      <img
        src={item}
        alt="Thumbnail"
        style={{ width: "80px", height: "50px", objectFit: "cover" }}
      />
    );
  };

  return (
    <Galleria
      value={images}
      activeIndex={activeIndex}
      onItemChange={(e) => setActiveIndex(e.index)}
      item={itemTemplate}
      thumbnail={thumbnailTemplate}
      thumbnailsPosition="bottom"
      circular={true}
      showThumbnails
      style={{ width:"100%", maxWidth: "600px", margin: "0 auto" }}
    />
  );
}
