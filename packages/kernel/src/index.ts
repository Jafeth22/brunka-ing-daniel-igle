export type Lang = "es" | "en";
export type Text = Record<Lang, string>;

export type AppEvents = {
  "lead.created": { id: string; location: string; budget: string };
};

type Handler<K extends keyof AppEvents> = (payload: AppEvents[K]) => void;

export function createEventBus() {
  const handlers: { [K in keyof AppEvents]?: Handler<K>[] } = {};
  return {
    on<K extends keyof AppEvents>(event: K, handler: Handler<K>) {
      (handlers[event] ??= [] as never)!.push(handler as never);
    },
    emit<K extends keyof AppEvents>(event: K, payload: AppEvents[K]) {
      handlers[event]?.forEach((h) => (h as Handler<K>)(payload));
    },
  };
}
export const bus = createEventBus();
