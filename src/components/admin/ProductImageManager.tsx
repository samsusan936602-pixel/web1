import Image from "next/image";

type ProductImageManagerProps = {
  images: string[];
  onChange: (images: string[]) => void;
};

export function ProductImageManager({ images, onChange }: ProductImageManagerProps) {
  const updateImage = (index: number, value: string) => {
    onChange(images.map((image, imageIndex) => (imageIndex === index ? value : image)));
  };

  const moveImage = (index: number, direction: -1 | 1) => {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= images.length) return;
    const nextImages = [...images];
    const [image] = nextImages.splice(index, 1);
    nextImages.splice(nextIndex, 0, image);
    onChange(nextImages);
  };

  return (
    <div className="product-image-manager">
      <h3>Sample image ordering and alt text</h3>
      <div className="product-image-manager__grid">
        {images.map((image, index) => (
          <article key={`${image}-${index}`}>
            <div className="admin-image-tile">
              <Image src={image} alt={`Sample image ${index + 1}`} fill sizes="140px" />
            </div>
            <label>
              Image URL
              <input name={`image-${index}-url`} value={image} onChange={(event) => updateImage(index, event.target.value)} />
            </label>
            <label>
              Alt text
              <input name={`image-${index}-alt`} defaultValue={`Imported product sample ${index + 1}`} />
            </label>
            <div className="admin-button-row">
              <button type="button" onClick={() => moveImage(index, -1)}>Move up</button>
              <button type="button" onClick={() => moveImage(index, 1)}>Move down</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
