import { SEARCH_DEBOUNCE_MS } from '../../../shared/config';
import { useUrlSearchInput } from '../../../shared/hooks/useUrlSearchInput';
import { fieldProps } from '../../../shared/lib/fieldProps';
import { SIZE_LABEL, SORT_LABEL, SPECIES_LABEL } from '../labels';
import { PET_SORTS, SIZES, SPECIES, isPetSize, isPetSort, isSpecies } from '../model';
import type { PetFilters } from '../model';
import './PetFilterBar.scss';

interface PetFilterBarProps {
  filters: PetFilters;
  onChange: (patch: Partial<PetFilters>, options?: { replace?: boolean }) => void;
}

function PetFilterBar({ filters, onChange }: PetFilterBarProps) {
  const search = useUrlSearchInput(
    filters.q,
    (q) => onChange({ q }, { replace: true }),
    SEARCH_DEBOUNCE_MS,
  );

  return (
    <div className="pet-filter-bar" role="search">
      <div className="pet-filter-bar__item pet-filter-bar__item--wide">
        <label className="pet-filter-bar__label" htmlFor="pet-search">
          Пошук
        </label>
        <input
          {...fieldProps('pet-search')}
          type="search"
          placeholder="Кличка, порода, опис…"
          value={search.input}
          onChange={(event) => search.setInput(event.target.value)}
        />
        <span className="pet-filter-bar__hint" aria-live="polite">
          {search.isWaiting ? 'Шукаємо…' : ''}
        </span>
      </div>

      <div className="pet-filter-bar__item">
        <label className="pet-filter-bar__label" htmlFor="pet-species">
          Вид
        </label>
        <select
          {...fieldProps('pet-species')}
          value={filters.species}
          onChange={(event) => {
            const value = event.target.value;
            onChange({ species: isSpecies(value) ? value : 'all' });
          }}
        >
          <option value="all">Усі</option>
          {SPECIES.map((species) => (
            <option key={species} value={species}>
              {SPECIES_LABEL[species]}
            </option>
          ))}
        </select>
      </div>

      <div className="pet-filter-bar__item">
        <label className="pet-filter-bar__label" htmlFor="pet-size">
          Розмір
        </label>
        <select
          {...fieldProps('pet-size')}
          value={filters.size}
          onChange={(event) => {
            const value = event.target.value;
            onChange({ size: isPetSize(value) ? value : 'all' });
          }}
        >
          <option value="all">Будь-який</option>
          {SIZES.map((size) => (
            <option key={size} value={size}>
              {SIZE_LABEL[size]}
            </option>
          ))}
        </select>
      </div>

      <div className="pet-filter-bar__item">
        <label className="pet-filter-bar__label" htmlFor="pet-sort">
          Сортування
        </label>
        <select
          {...fieldProps('pet-sort')}
          value={filters.sort}
          onChange={(event) => {
            const value = event.target.value;
            if (isPetSort(value)) onChange({ sort: value });
          }}
        >
          {PET_SORTS.map((sort) => (
            <option key={sort} value={sort}>
              {SORT_LABEL[sort]}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default PetFilterBar;
