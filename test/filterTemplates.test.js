import { describe, it, expect } from 'vitest';
import { filterTemplates, templates } from '../script.js';

const sample = [
    { id: 1, title: "Invitación Floral", category: "Impresión", format: "Tarjeta", style: "Minimalista", theme: "Negocios", price: "Gratis", color: "#FF9A9E", isPro: false },
    { id: 2, title: "Post Moderno", category: "Social Media", format: "Post de Instagram", style: "Moderno", theme: "Marketing", price: "Pro", color: "#84fab0", isPro: true },
    { id: 3, title: "Flyer de Evento", category: "Marketing", format: "Flyer (A4)", style: "Moderno", theme: "Eventos", price: "Pro", color: "#FF9A9E", isPro: true },
];

function baseFilters(overrides = {}) {
    return {
        search: "",
        category: "all",
        format: [],
        style: [],
        theme: [],
        price: [],
        color: "",
        ...overrides
    };
}

describe('filterTemplates', () => {
    it('returns all items when no filters are active', () => {
        expect(filterTemplates(sample, baseFilters())).toEqual(sample);
    });

    it('filters by case-insensitive search substring on title', () => {
        const result = filterTemplates(sample, baseFilters({ search: "post" }));
        expect(result.map(t => t.id)).toEqual([2]);
    });

    it('returns an empty array when the search matches nothing', () => {
        const result = filterTemplates(sample, baseFilters({ search: "no existe" }));
        expect(result).toEqual([]);
    });

    it('filters by category, ignoring the "all" sentinel', () => {
        expect(filterTemplates(sample, baseFilters({ category: "Marketing" })).map(t => t.id)).toEqual([3]);
        expect(filterTemplates(sample, baseFilters({ category: "all" }))).toEqual(sample);
    });

    it('filters by a multi-select sidebar field (style)', () => {
        const result = filterTemplates(sample, baseFilters({ style: ["Moderno"] }));
        expect(result.map(t => t.id)).toEqual([2, 3]);
    });

    it('treats multiple selections within one sidebar field as OR', () => {
        const result = filterTemplates(sample, baseFilters({ price: ["Gratis", "Pro"] }));
        expect(result).toEqual(sample);
    });

    it('combines different filter types with AND semantics', () => {
        const result = filterTemplates(sample, baseFilters({ style: ["Moderno"], price: ["Pro"], category: "Marketing" }));
        expect(result.map(t => t.id)).toEqual([3]);
    });

    it('filters by exact color match', () => {
        const result = filterTemplates(sample, baseFilters({ color: "#FF9A9E" }));
        expect(result.map(t => t.id)).toEqual([1, 3]);
    });

    it('does not mutate the input array', () => {
        const copy = [...sample];
        filterTemplates(sample, baseFilters({ search: "post" }));
        expect(sample).toEqual(copy);
    });

    it('works against the real templates dataset without throwing', () => {
        expect(() => filterTemplates(templates, baseFilters())).not.toThrow();
        expect(filterTemplates(templates, baseFilters())).toHaveLength(templates.length);
    });
});
