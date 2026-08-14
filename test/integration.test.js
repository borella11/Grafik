import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { describe, it, expect, beforeEach } from 'vitest';
import { init, resetFilters, templates } from '../script.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const html = readFileSync(path.join(__dirname, '../index.html'), 'utf-8');
const bodyHtml = html
    .match(/<body>([\s\S]*)<\/body>/)[1]
    .replace(/<script[\s\S]*?<\/script>/, '');

// Integration tests exercise the real markup from index.html together with
// the real event wiring, so they catch bugs that unit tests miss (e.g. a
// section never getting populated, or a handler reading the wrong dataset).
describe('integration: user interactions update the grid', () => {
    beforeEach(() => {
        document.body.innerHTML = bodyHtml;
        resetFilters();
        init();
    });

    it('renders every template into both the recommended and trending grids on load', () => {
        expect(document.querySelectorAll('#recommended-grid .template-card')).toHaveLength(templates.length);
        expect(document.querySelectorAll('#trending-grid .template-card')).toHaveLength(templates.length);
    });

    it('filters cards when typing in the search bar', () => {
        const input = document.querySelector('.search-bar input');
        input.value = 'instagram';
        input.dispatchEvent(new Event('input'));

        const titles = [...document.querySelectorAll('#recommended-grid .template-card h4')].map(el => el.textContent);
        expect(titles).toEqual(['Post de Instagram Moderno']);
    });

    it('filters cards when clicking a category and toggles the active class', () => {
        const impresion = document.querySelector('.category-item[data-category="Impresión"]');
        impresion.click();

        expect(impresion.classList.contains('active')).toBe(true);
        expect(document.querySelector('.category-item[data-category="all"]').classList.contains('active')).toBe(false);

        const cards = document.querySelectorAll('#recommended-grid .template-card');
        expect(cards.length).toBeGreaterThan(0);
        cards.forEach(card => {
            expect(card.querySelector('.card-info p').textContent).toBe('Impresión');
        });
    });

    it('filters cards when checking a sidebar checkbox', () => {
        const proCheckbox = document.querySelector('#price-filters input[value="Pro"]');
        proCheckbox.checked = true;
        proCheckbox.dispatchEvent(new Event('change'));

        const cards = document.querySelectorAll('#recommended-grid .template-card');
        expect(cards.length).toBeGreaterThan(0);
        cards.forEach(card => {
            expect(card.querySelector('.pro-badge')).not.toBeNull();
        });
    });

    it('unchecking a sidebar checkbox removes its filter again', () => {
        const proCheckbox = document.querySelector('#price-filters input[value="Pro"]');
        proCheckbox.checked = true;
        proCheckbox.dispatchEvent(new Event('change'));
        proCheckbox.checked = false;
        proCheckbox.dispatchEvent(new Event('change'));

        expect(document.querySelectorAll('#recommended-grid .template-card')).toHaveLength(templates.length);
    });

    it('filters by color on click and deselects (shows the empty state) on a second click', () => {
        // None of the seed templates use this exact hex, so selecting it should clear the grid.
        const circle = document.querySelector('.color-circle[data-color="#ff0000"]');
        circle.click();
        expect(document.querySelector('#recommended-grid').textContent).toContain('No se encontraron plantillas.');

        circle.click();
        expect(document.querySelectorAll('#recommended-grid .template-card')).toHaveLength(templates.length);
    });
});
