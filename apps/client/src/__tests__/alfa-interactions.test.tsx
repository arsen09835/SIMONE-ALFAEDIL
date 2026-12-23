import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, within, act } from '@testing-library/react';
import Index from '../pages/home/Index';
import { galleryPhotos, galleryStates, galleryEnvironments } from '../pages/home/components/importedData';

beforeEach(() => {
  window.history.replaceState(null, '', '/');
  vi.stubGlobal('IntersectionObserver', class {
    observe() {} unobserve() {} disconnect() {}
  });
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); vi.restoreAllMocks(); vi.useRealTimers(); });

function pointer(target: Element, type: string, clientX: number, pointerType = 'touch') {
  const event = new Event(type, { bubbles: true, cancelable: true });
  Object.assign(event, { pointerId: 7, isPrimary: true, button: 0, clientX, clientY: 100, pointerType });
  fireEvent(target, event);
}

describe('Alfa Restauri interactive features', () => {
  it('drags the before/after slider from edge to edge, without hijacking the photo arrows', () => {
    const { container } = render(<Index blankPage="lavori" />);
    const frame = container.querySelector('.project-main') as HTMLDivElement;
    const range = () => within(frame).getByRole('slider') as HTMLInputElement;
    const handle = () => frame.querySelector('.project-handle')!;
    vi.spyOn(frame, 'getBoundingClientRect').mockReturnValue({ x: 10, left: 10, width: 300, top: 0, y: 0, bottom: 225, right: 310, height: 225, toJSON: () => ({}) });
    let captured = false;
    Object.assign(frame, { setPointerCapture() { captured = true; }, hasPointerCapture() { return captured; }, releasePointerCapture() { captured = false; } });
    expect(range().value).toBe('50');
    pointer(handle(), 'pointerdown', 160);
    pointer(frame, 'pointermove', 10);
    expect(range().value).toBe('0');
    pointer(frame, 'pointermove', 310);
    expect(range().value).toBe('100');
    pointer(frame, 'pointerup', 250);
    expect(range().value).toBe('80');
    expect(captured).toBe(false);
    expect((frame.querySelector('.project-comparison') as HTMLElement).style.clipPath).toBe('inset(0 20% 0 0)');
    pointer(handle(), 'pointerdown', 70, 'mouse');
    pointer(frame, 'pointermove', 220, 'mouse');
    pointer(frame, 'pointerup', 220, 'mouse');
    expect(range().value).toBe('70');
    // Native range changes provide keyboard accessibility.
    fireEvent.change(range(), { target: { value: '35' } });
    expect(range().value).toBe('35');
    const next = within(frame).getByRole('button', { name: 'Foto successiva' });
    pointer(next, 'pointerdown', 280);
    expect(captured).toBe(false);
    fireEvent.click(next);
    expect(within(frame).queryByRole('slider')).toBeNull();
    fireEvent.click(next);
    expect(range().value).toBe('50');
    expect((frame.querySelector('.project-comparison img') as HTMLImageElement).getAttribute('src')).toContain('06.jpg');
    const thumbs = container.querySelector('.project-thumbnails')!;
    const photos = within(thumbs as HTMLElement).getAllByRole('button');
    expect(photos).toHaveLength(7);
    photos.forEach((button, index) => {
      fireEvent.click(button);
      expect(button.getAttribute('aria-pressed')).toBe('true');
      expect(frame.querySelector('.project-main-img')!.getAttribute('src')).toContain(index === 0 ? '01-corrected.webp' : `0${index + 1}.jpg`);
    });
    fireEvent.click(next);
    expect(range().value).toBe('50');
  });
  it('filters every state and environment, updates the URL, opens and navigates gallery images', () => {
    const { container } = render(<Index blankPage="lavori" />);
    const filters = container.querySelector('.gallery-filters')!;
    const rows = filters.querySelectorAll('.gallery-filter-row');
    const count = () => Number(container.querySelector('.gallery-count')!.textContent!.split(' ')[0]);
    const expected = (st: string, en = 'tutti') => galleryPhotos.filter(f => (st === 'tutti' || f.stato === st) && (en === 'tutti' || f.ambiente === en)).length;
    for (const [st, label] of [...Object.entries(galleryStates), ['tutti', 'Tutte']]) {
      fireEvent.click(within(rows[0] as HTMLElement).getByRole('button', { name: new RegExp('^' + label + ' ') }));
      expect(count()).toBe(expected(st));
      for (const [en, name] of Object.entries(galleryEnvironments)) {
        const button = within(rows[1] as HTMLElement).queryByRole('button', { name: new RegExp('^' + name + ' ') });
        if (!expected(st, en)) { expect(button).toBeNull(); continue; }
        fireEvent.click(button!);
        expect(count()).toBe(expected(st, en));
        expect(new URLSearchParams(location.search).get('ambiente')).toBe(en);
      }
      fireEvent.click(within(rows[1] as HTMLElement).getByRole('button', { name: /^Tutti / }));
    }
    const dialog = container.querySelector('dialog')!;
    if (!dialog.showModal) Object.assign(dialog, { showModal() { dialog.setAttribute('open', ''); }, close() { dialog.removeAttribute('open'); } });
    fireEvent.click(container.querySelector('.gallery-tile')!);
    expect(dialog.open).toBe(true);
    const currentSrc = () => dialog.querySelector('img')?.getAttribute('src');
    const initial = currentSrc();
    fireEvent.click(within(dialog).getByRole('button', { name: 'Foto successiva' }));
    expect(currentSrc()).not.toBe(initial);
    fireEvent.keyDown(dialog, { key: 'ArrowLeft' });
    expect(currentSrc()).toBe(initial);
    pointer(dialog.querySelector('img')!, 'pointerdown', 250);
    pointer(dialog.querySelector('img')!, 'pointerup', 100);
    expect(currentSrc()).not.toBe(initial);
    fireEvent.click(within(dialog).getByRole('button', { name: 'Chiudi' }));
    expect(dialog.open).toBe(false);
  });
  it('shows direct navigation and contact links in the two header rows, and opens and closes each accordion', () => {
    vi.useFakeTimers();
    const { container } = render(<Index />);
    const top = container.querySelector('.header-inner')!;
    const bottom = container.querySelector('.header-nav-bar')!;
    expect(top.querySelector('.brand')).not.toBeNull();
    expect(top.querySelector('a[href^="mailto:"]')?.getAttribute('href')).toBe('mailto:alfaedilfirenze@alfaedil.it');
    expect(top.querySelector('a[href^="tel:"]')?.getAttribute('href')).toBe('tel:+393929709615');
    expect([...bottom.querySelectorAll('nav a')].map(a => a.getAttribute('href'))).toEqual(['#home', '/servizi/', '/lavori/']);
    expect(bottom.querySelector('a[aria-current]')?.textContent).toBe('HOME');
    const toggles = [...container.querySelectorAll('.advantage-toggle')];
    expect(toggles).toHaveLength(4);
    for (const toggle of toggles) {
      fireEvent.click(toggle);
      expect(toggle.getAttribute('aria-expanded')).toBe('true');
      expect(toggles.filter(b => b.getAttribute('aria-expanded') === 'true')).toHaveLength(1);
      expect(document.getElementById(toggle.getAttribute('aria-controls')!)).not.toBeNull();
    }
    fireEvent.click(toggles[3]);
    expect(toggles[3].getAttribute('aria-expanded')).toBe('false');
    expect(container.querySelector('.hero-call-button')!.getAttribute('href')).toBe('tel:+393929709615');
    expect(container.querySelector('.hero-works-button')!.getAttribute('href')).toBe('#lavori-recenti');
    expect(container.querySelector('#lavori-recenti')).not.toBeNull();
    expect(container.querySelectorAll('.recent-work-card')).toHaveLength(3);
    expect(container.querySelectorAll('.service-card')).toHaveLength(3);
    expect(container.querySelector('.whatsapp-float')!.getAttribute('href')).toBe('https://wa.me/393929709615');
    const first = container.querySelector('.reference-team-slides img.is-on')?.getAttribute('src');
    act(() => vi.advanceTimersByTime(4500));
    expect(container.querySelector('.reference-team-slides img.is-on')?.getAttribute('src')).not.toBe(first);
  });
  it('provides the shared CTA and its real contact destination on all three pages', () => {
    for (const route of [undefined, 'servizi', 'lavori'] as const) {
      const { container, unmount } = render(<Index blankPage={route} />);
      const final = container.querySelector('#sopralluogo')!;
      expect(final).not.toBeNull();
      expect(final.querySelector('a[href^="tel:"]')?.getAttribute('href')).toBe('tel:+393929709615');
      expect(final.querySelector('a[href^="https://wa.me/"]')?.getAttribute('href')).toBe('https://wa.me/393929709615');
      expect(final.querySelector('a[href^="https://mail.google.com/"]')).not.toBeNull();
      if (route === 'servizi') {
        expect(container.querySelectorAll('.service-feature')).toHaveLength(3);
        expect(container.querySelectorAll('.service-feature a[href="#sopralluogo"]')).toHaveLength(3);
      }
      unmount();
    }
  });
});
