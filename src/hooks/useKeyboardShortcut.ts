import { useEffect } from 'react';

interface ShortcutOptions {
  key: string;
  ctrlOrMeta?: boolean;
  shiftKey?: boolean;
  altKey?: boolean;
  enabled?: boolean;
  ignoreInputs?: boolean;
}

export function useKeyboardShortcut(
  options: ShortcutOptions,
  handler: (event: KeyboardEvent) => void
): void {
  const {
    key,
    ctrlOrMeta = false,
    shiftKey = false,
    altKey = false,
    enabled = true,
    ignoreInputs = true,
  } = options;

  useEffect(() => {
    if (!enabled) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (ignoreInputs) {
        const target = event.target as HTMLElement | null;
        if (
          target &&
          (target.tagName === 'INPUT' ||
            target.tagName === 'TEXTAREA' ||
            target.tagName === 'SELECT' ||
            target.isContentEditable)
        ) {
          if (!ctrlOrMeta) return;
        }
      }

      const matchesKey = event.key.toLowerCase() === key.toLowerCase();
      const matchesModifier = ctrlOrMeta ? event.ctrlKey || event.metaKey : !event.ctrlKey && !event.metaKey;
      const matchesShift = shiftKey ? event.shiftKey : true;
      const matchesAlt = altKey ? event.altKey : true;

      if (matchesKey && matchesModifier && matchesShift && matchesAlt) {
        event.preventDefault();
        handler(event);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [key, ctrlOrMeta, shiftKey, altKey, enabled, ignoreInputs, handler]);
}
