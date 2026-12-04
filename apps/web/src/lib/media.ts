import { client } from "@brunka/client-config";

/** Con NEXT_PUBLIC_FOTOS_LOCALES=1 usa public/photos (ver `pnpm fotos`). */
export const media = (file: string) =>
  process.env.NEXT_PUBLIC_FOTOS_LOCALES === "1" ? `/photos/${file.replace(/\//g, "_")}` : client.mediaBase + file;

export const absoluteMedia = (file: string) => client.mediaBase + file;
