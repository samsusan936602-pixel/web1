import Image from "next/image";

type ProductMediaGalleryProps = {
  images: string[];
  selectedImage: string;
  alt: string;
  palette: string;
  onSelect: (image: string) => void;
};

export function ProductMediaGallery({ images, selectedImage, alt, palette, onSelect }: ProductMediaGalleryProps) {
  const galleryImages = Array.from(new Set([...images, selectedImage].filter(Boolean)));

  return (
    <div className="product-media-gallery">
      <div className="product-detail__media motion-enter" style={{ backgroundColor: palette }}>
        <Image src={selectedImage} alt={alt} fill priority sizes="(max-width: 900px) 100vw, 50vw" />
      </div>
      {galleryImages.length > 1 ? (
        <div className="product-media-gallery__thumbs" aria-label="Product images">
          {galleryImages.map((image) => (
            <button
              className={image === selectedImage ? "product-media-gallery__thumb product-media-gallery__thumb--selected" : "product-media-gallery__thumb"}
              type="button"
              key={image}
              aria-pressed={image === selectedImage}
              onClick={() => onSelect(image)}
            >
              <Image src={image} alt="" fill priority={image === selectedImage} sizes="88px" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
