type Props = { name: string; alt: string; sizes?: string; className?: string };

const widths: Record<string, number> = { govindvan: 405, shyamavan: 405, radhavan: 405, meditation: 464, goushala: 464, pool: 464, golf: 464, gym: 464, map: 1536, night: 1536 };

/** A picture from /public/img with a smaller file for phones. */
export default function Picture({ name, alt, sizes = "100vw", className }: Props) {
  return <img className={className} src={`/img/${name}.webp`} srcSet={`/img/${name}-800.webp 800w, /img/${name}.webp ${widths[name] ?? 1024}w`} sizes={sizes} alt={alt} loading="lazy" decoding="async" />;
}
