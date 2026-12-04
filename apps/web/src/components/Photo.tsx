import Image from "next/image";
import { media } from "@/lib/media";

export function Photo({ file, alt, sizes = "100vw", priority = false }: { file: string; alt: string; sizes?: string; priority?: boolean }) {
  return <Image src={media(file)} alt={alt} fill sizes={sizes} preload={priority} style={{ objectFit: "cover" }} />;
}
