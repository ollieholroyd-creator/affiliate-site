// Small monoline SVG icons used across the site. Kept as plain strings so
// views can drop them in with `<%- icons.youtube %>` etc.

const icons = {
  menu: `<svg viewBox="0 0 24 24" fill="none"><line x1="3" y1="7" x2="21" y2="7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><line x1="3" y1="17" x2="21" y2="17" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,

  close: `<svg viewBox="0 0 24 24" fill="none"><line x1="5" y1="5" x2="19" y2="19" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><line x1="19" y1="5" x2="5" y2="19" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,

  star: `<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.02 6.6.86-4.8 4.55 1.2 6.57L12 17.77l-5.9 2.73 1.2-6.57-4.8-4.55 6.6-.86L12 2.5z" fill="currentColor"/></svg>`,

  bag: `<svg viewBox="0 0 24 24" fill="none"><path d="M6 8h12l-1.2 9.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 8z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8" stroke="currentColor" stroke-width="1.6"/></svg>`,

  youtube: `<svg viewBox="0 0 24 24" fill="none"><rect x="2" y="6" width="20" height="12" rx="4" stroke="currentColor" stroke-width="1.6"/><polygon points="10,9.5 10,14.5 15,12" fill="currentColor"/></svg>`,

  tiktok: `<svg viewBox="0 0 24 24" fill="none"><circle cx="9" cy="17" r="3" stroke="currentColor" stroke-width="1.6"/><line x1="12" y1="17" x2="12" y2="5" stroke="currentColor" stroke-width="1.6"/><path d="M12 5c1.5 2 3.5 3 5 3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,

  instagram: `<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="4.2" stroke="currentColor" stroke-width="1.6"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor"/></svg>`,

  facebook: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.6"/><path d="M13.5 20v-6.5h2.2l.3-2.6h-2.5V9.2c0-.75.2-1.26 1.28-1.26H16V5.6c-.22-.03-.98-.1-1.87-.1-1.85 0-3.12 1.13-3.12 3.2v1.94H8.8v2.6h2.21V20h2.49z" fill="currentColor"/></svg>`,

  pinterest: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.6"/><path d="M11.2 17.3c.15-.7.7-3.1.7-3.1s-.18-.36-.18-.9c0-.84.5-1.47 1.1-1.47.5 0 .75.38.75.83 0 .5-.33 1.26-.5 1.96-.14.6.3 1.08.9 1.08 1.08 0 1.9-1.4 1.9-3.06 0-1.27-.9-2.22-2.5-2.22-1.8 0-2.95 1.34-2.95 2.84 0 .52.15.9.4 1.18.11.13.13.19.09.35l-.14.56c-.04.18-.15.22-.35.13-1-.4-1.4-1.46-1.4-2.65 0-1.97 1.65-4.33 4.93-4.33 2.63 0 4.36 1.9 4.36 3.95 0 2.7-1.5 4.72-3.68 4.72-.73 0-1.42-.4-1.66-.85 0 0-.4 1.55-.48 1.85-.1.42-.32.84-.5 1.14z" fill="currentColor"/></svg>`,
};

module.exports = icons;
