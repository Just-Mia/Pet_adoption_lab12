import { useState } from 'react';
import { getErrorMessage } from '../../../shared/api/httpClient';
import { showToast } from '../../../shared/store/toastStore';
import { useUiStore } from '../../../shared/store/uiStore';
import Button from '../../../shared/ui/Button';
import EmptyState from '../../../shared/ui/EmptyState';
import ErrorState from '../../../shared/ui/ErrorState';
import Modal from '../../../shared/ui/Modal';
import Spinner from '../../../shared/ui/Spinner';
import PetCard from '../components/PetCard';
import PetFilterBar from '../components/PetFilterBar';
import PetForm from '../components/PetForm';
import { hasActiveFilters } from '../filters';
import { useCreatePet } from '../hooks/useCreatePet';
import { usePetFilters } from '../hooks/usePetFilters';
import { usePets } from '../hooks/usePets';
import { DEFAULT_FILTERS } from '../model';
import type { PetFormData } from '../schemas/petSchema';
import './PetsPage.scss';

function PetsPage() {
  const { filters, setFilters } = usePetFilters();
  const query = usePets(filters);
  const createPet = useCreatePet();
  const viewMode = useUiStore((state) => state.viewMode);
  const setViewMode = useUiStore((state) => state.setViewMode);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const pets = query.data?.pages.flat() ?? [];

  const handleCreate = async (data: PetFormData) => {
    await createPet.mutateAsync(data);
    setIsCreateOpen(false);
    showToast('Тварину додано до каталогу.', 'success');
  };

  const renderContent = () => {
    if (query.isPending) return <Spinner label="Завантажуємо тварин…" />;

    if (query.isError && !query.data) {
      return (
        <ErrorState
          message={getErrorMessage(query.error)}
          isRetrying={query.isFetching}
          onRetry={() => void query.refetch()}
        />
      );
    }

    if (pets.length === 0) {
      return (
        <EmptyState
          title="Нікого не знайдено"
          hint={
            hasActiveFilters(filters)
              ? 'Спробуйте змінити пошуковий запит або фільтри.'
              : 'У каталозі ще немає тварин. Додайте першу!'
          }
        >
          {hasActiveFilters(filters) && (
            <Button
              variant="secondary"
              onClick={() => setFilters({ q: '', species: DEFAULT_FILTERS.species, size: DEFAULT_FILTERS.size })}
            >
              Скинути фільтри
            </Button>
          )}
        </EmptyState>
      );
    }

    return (
      <>
        <ul
          className={`pets-page__list pets-page__list--${viewMode}`}
          aria-busy={query.isPlaceholderData}
        >
          {pets.map((pet) => (
            <li key={pet.id} className="pets-page__item">
              <PetCard pet={pet} layout={viewMode} />
            </li>
          ))}
        </ul>

        {query.isError && (
          <ErrorState
            title="Не вдалося оновити список"
            message={getErrorMessage(query.error)}
            isRetrying={query.isFetching}
            onRetry={() => void (query.hasNextPage ? query.fetchNextPage() : query.refetch())}
          />
        )}

        {query.hasNextPage && !query.isError && (
          <div className="pets-page__more">
            <Button
              variant="secondary"
              isLoading={query.isFetchingNextPage}
              onClick={() => void query.fetchNextPage()}
            >
              {query.isFetchingNextPage ? 'Завантажуємо…' : 'Показати ще'}
            </Button>
          </div>
        )}
      </>
    );
  };

  return (
    <div className="pets-page">
      <header className="pets-page__header">
        <div>
          <h1 className="pets-page__title">Тварини, які шукають дім</h1>
          <p className="pets-page__subtitle">Оберіть улюбленця й подайте заявку на усиновлення.</p>
        </div>
        <Button onClick={() => setIsCreateOpen(true)}>+ Додати тварину</Button>
      </header>

      <PetFilterBar filters={filters} onChange={setFilters} />

      <div className="pets-page__toolbar">
        <p className="pets-page__count" aria-live="polite">
          {query.data ? `Показано: ${pets.length}` : ''}
        </p>
        <div className="pets-page__view" role="group" aria-label="Вигляд списку">
          <Button
            variant={viewMode === 'grid' ? 'primary' : 'secondary'}
            aria-pressed={viewMode === 'grid'}
            onClick={() => setViewMode('grid')}
          >
            Сітка
          </Button>
          <Button
            variant={viewMode === 'list' ? 'primary' : 'secondary'}
            aria-pressed={viewMode === 'list'}
            onClick={() => setViewMode('list')}
          >
            Список
          </Button>
        </div>
      </div>

      {renderContent()}

      <Modal open={isCreateOpen} title="Нова тварина" onClose={() => setIsCreateOpen(false)}>
        {isCreateOpen && <PetForm onSubmit={handleCreate} onCancel={() => setIsCreateOpen(false)} />}
      </Modal>
    </div>
  );
}

export default PetsPage;
