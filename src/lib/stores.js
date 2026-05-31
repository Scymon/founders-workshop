import { writable, derived } from 'svelte/store';

// Current navigation view
export const currentView = writable('portfolio');

// Currently selected venture ID
export const currentVentureId = writable(null);

// All ventures (flat list, tree is derived)
export const ventures = writable([]);

// Founder profile
export const founder = writable(null);

// Toast notifications
export const toast = writable(null);

let toastTimer = null;
export function showToast(message, type = 'info') {
  if (toastTimer) clearTimeout(toastTimer);
  toast.set({ message, type });
  toastTimer = setTimeout(() => toast.set(null), 2800);
}

// Derived: current venture object
export const currentVenture = derived(
  [ventures, currentVentureId],
  ([$ventures, $id]) => $ventures.find(v => v.id === $id) ?? null
);

// Derived: tree structure (parent → children map)
export const ventureTree = derived(ventures, ($ventures) => {
  const map = new Map();
  $ventures.forEach(v => {
    const pid = v.parent_id ?? null;
    if (!map.has(pid)) map.set(pid, []);
    map.get(pid).push(v);
  });
  return map;
});

export function navigateTo(view, ventureId = null) {
  if (ventureId) currentVentureId.set(ventureId);
  currentView.set(view);
}
