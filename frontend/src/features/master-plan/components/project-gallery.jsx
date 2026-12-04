import Image from "next/image";

const POSTER_WIDTH = 750;
const POSTER_HEIGHT = 2195;

/** Muestra una foto propia o encuadra su fotografía dentro del pendón sin modificar el original. */
export default function ProjectGallery({ photo, className = "", sizes = "90vw", priority = false }) {
  const { image, poster, crop } = photo;
  if (!image && (!poster || !crop)) return null;
  const [x, y, width, height] = crop ?? [0, 0, 3, 2];

  return (
    <div className={`relative overflow-hidden ${className}`} style={{ aspectRatio: `${width}/${height}` }}>
      {image ? (
        <Image src={image} alt="" fill sizes={sizes} preload={priority} className="object-cover" />
      ) : (
        <Image src={poster} alt="" width={POSTER_WIDTH} height={POSTER_HEIGHT} unoptimized preload={priority}
          className="absolute max-w-none"
          style={{
            width: `${POSTER_WIDTH / width * 100}%`,
            height: `${POSTER_HEIGHT / height * 100}%`,
            left: `${-x / width * 100}%`,
            top: `${-y / height * 100}%`,
          }} />
      )}
    </div>
  );
}
