import { describe, it, expect, beforeEach } from 'vitest';
import { renderTemplates } from '../script.js';

const sample = [
    { id: 1, title: "Invitación Floral", category: "Impresión", imageClass: "gradient-1", isPro: false },
    { id: 2, title: "Post Moderno", category: "Social Media", imageClass: "gradient-2", isPro: true },
];

function setupGrids() {
    document.body.innerHTML = `
        <div class="templates-grid" id="recommended-grid"></div>
        <div class="templates-grid" id="trending-grid"></div>
    `;
}

describe('renderTemplates', () => {
    beforeEach(() => {
        setupGrids();
    });

    it('renders a card per item into every .templates-grid element', () => {
        renderTemplates(sample);
        const recommended = document.querySelector('#recommended-grid');
        const trending = document.querySelector('#trending-grid');

        expect(recommended.querySelectorAll('.template-card')).toHaveLength(2);
        expect(trending.querySelectorAll('.template-card')).toHaveLength(2);
    });

    it('regression: populates #trending-grid, not just #recommended-grid', () => {
        renderTemplates(sample);
        const trending = document.querySelector('#trending-grid');
        expect(trending.children.length).toBeGreaterThan(0);
    });

    it('shows the pro badge only for isPro templates', () => {
        renderTemplates(sample);
        const cards = document.querySelectorAll('#recommended-grid .template-card');

        expect(cards[0].querySelector('.pro-badge')).toBeNull();
        expect(cards[1].querySelector('.pro-badge')).not.toBeNull();
    });

    it('renders the title and category text for each card', () => {
        renderTemplates(sample);
        const firstCard = document.querySelector('#recommended-grid .template-card');

        expect(firstCard.querySelector('h4').textContent).toBe('Invitación Floral');
        expect(firstCard.querySelector('.card-info p').textContent).toBe('Impresión');
    });

    it('shows an empty-state message and no cards when data is empty', () => {
        renderTemplates([]);
        const grid = document.querySelector('#recommended-grid');

        expect(grid.querySelectorAll('.template-card')).toHaveLength(0);
        expect(grid.textContent).toContain('No se encontraron plantillas.');
    });

    it('clears previously rendered cards on re-render', () => {
        renderTemplates(sample);
        renderTemplates([sample[0]]);

        expect(document.querySelectorAll('#recommended-grid .template-card')).toHaveLength(1);
    });

    it('does nothing when no .templates-grid elements exist in the document', () => {
        document.body.innerHTML = '';
        expect(() => renderTemplates(sample)).not.toThrow();
    });
});
