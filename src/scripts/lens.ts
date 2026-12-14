// Recruiter lens: swaps hero copy, reorders work & skills (pure CSS), retargets ATS CV links.
const LENSES = ['govtech', 'lead', 'remote', 'ai'];

export function setLens(id: string, opts: { animate?: boolean } = {}) {
  if (!LENSES.includes(id)) return;
  const d = document.documentElement;
  const changed = d.dataset.lens !== id;
  d.dataset.lens = id;
  try { localStorage.setItem('lens', id); } catch {}
  const url = new URL(location.href);
  url.searchParams.set('lens', id);
  history.replaceState(null, '', url);
  document.querySelectorAll<HTMLButtonElement>('[data-lens-btn]').forEach((b) =>
    b.setAttribute('aria-pressed', String(b.dataset.lensBtn === id)),
  );
  // The wide "top" work card follows the lens.
  document.querySelectorAll<HTMLElement>('.card[data-top]').forEach((c) =>
    c.classList.toggle('top', c.dataset.top!.split(' ').includes(id)),
  );
  if (changed && opts.animate !== false && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll<HTMLElement>(`#top [data-for="${id}"]`).forEach((el) =>
      el.animate([{ opacity: 0, transform: 'translateY(10px)', filter: 'blur(4px)' }, { opacity: 1, transform: 'none', filter: 'none' }], {
        duration: 550, easing: 'cubic-bezier(.2,.7,.1,1)',
      }),
    );
  }
  document.dispatchEvent(new CustomEvent('lenschange', { detail: id }));
}

export function initLens() {
  setLens(document.documentElement.dataset.lens || 'govtech', { animate: false });
  document.querySelectorAll<HTMLButtonElement>('[data-lens-btn]').forEach((b) =>
    b.addEventListener('click', () => setLens(b.dataset.lensBtn!)),
  );
}
