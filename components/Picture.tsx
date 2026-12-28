type Props = { name: string; alt: string; sizes?: string; className?: string };

const widths: Record<string, number> = { govindvan: 1920, shyamavan: 1920, radhavan: 1536, map: 1536, night: 1536 };

/** A picture from /public/img with a smaller file for phones. */
export default function Picture({ name, alt, sizes = "100vw", className }: Props) {
  return <img className={className} src={`/img/${name}.webp`} srcSet={`/img/${name}-800.webp 800w, /img/${name}.webp ${widths[name] ?? 1024}w`} sizes={sizes} alt={alt} loading="lazy" decoding="async" />;
}
