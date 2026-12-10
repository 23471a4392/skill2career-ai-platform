/**
 * Lightweight typed publish/subscribe event bus for cross-module notifications
 * and achievement unlock triggers without tight React context coupling.
 */

export type PlatformEventMap = {
  'roadmap:completed': { taskId: string; careerId: string };
  'assessment:submitted': { assessmentId: string; scorePct: number };
  'project:completed': { projectId: string };
  'route:viewed': { path: string; renderMs?: number };
};

type Listener<K extends keyof PlatformEventMap> = (payload: PlatformEventMap[K]) => void;

class TypedEventBus {
  private listeners: Map<keyof PlatformEventMap, Set<Listener<never>>> = new Map();

  public on<K extends keyof PlatformEventMap>(event: K, handler: Listener<K>): () => void {
    const existing = this.listeners.get(event) ?? new Set();
    existing.add(handler as Listener<never>);
    this.listeners.set(event, existing);

    return () => {
      existing.delete(handler as Listener<never>);
    };
  }

  public emit<K extends keyof PlatformEventMap>(event: K, payload: PlatformEventMap[K]): void {
    const handlers = this.listeners.get(event);
    if (!handlers) return;
    handlers.forEach(handler => {
      try {
        (handler as Listener<K>)(payload);
      } catch (err) {
        console.error(`[EventBus] Error in listener for "${String(event)}":`, err);
      }
    });
  }

  public clearAll(): void {
    this.listeners.clear();
  }
}

export const eventBus = new TypedEventBus();
