import { create } from 'zustand';

export const useExhibition = create((set) => ({
  sessions: {},
  update(key, initial, action) {
    set(({ sessions }) => ({
      sessions: { ...sessions, [key]: action(sessions[key] ?? initial) },
    }));
  },
}));

export function useDemoSession(key, initial) {
  const state = useExhibition((store) => store.sessions[key] ?? initial);
  const update = useExhibition((store) => store.update);
  const change = (values) => update(key, initial, (previous) => ({
    ...previous,
    ...(typeof values === 'function' ? values(previous) : values),
  }));
  return [state, change];
}


export function demoId() {
  return globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2);
}
