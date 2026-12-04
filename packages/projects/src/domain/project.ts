import type { Text } from "@brunka/kernel";

export type Kind = "casa" | "hospedaje";
export type ZoneId = "pavones" | "puerto-jimenez" | "golfito" | "corredores";

export type Project = {
  slug: string;
  name: string;
  kind: Kind;
  zone?: ZoneId;
  place: Text;
  summary: Text;
  highlights: Text[];
  cover: string;
  gallery: string[];
};
