import Image from "next/image";
import { client } from "@brunka/client-config";
import { media } from "@/lib/media";

export function Logo({ width, priority = false }: { width: number; priority?: boolean }) {
  return <Image className="logo" src={media("2021/09/logo-blanco.png")} alt={client.name} width={width} height={Math.round(width / 3)} preload={priority} />;
}
