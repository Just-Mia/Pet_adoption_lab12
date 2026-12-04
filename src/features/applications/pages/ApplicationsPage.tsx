import { useQueries, useQuery } from '@tanstack/react-query';
import { getErrorMessage } from '../../../shared/api/httpClient';
import Button from '../../../shared/ui/Button';
import ButtonLink from '../../../shared/ui/ButtonLink';
import EmptyState from '../../../shared/ui/EmptyState';
import ErrorState from '../../../shared/ui/ErrorState';
import Spinner from '../../../shared/ui/Spinner';
import { petQueries } from '../../pets/queries/petQueries';
import ApplicationCard from '../components/ApplicationCard';
import { useCancelApplication } from '../hooks/useCancelApplication';
import { applicationQueries } from '../queries/applicationQueries';
import { useApplicantStore } from '../store/applicantStore';
import './ApplicationsPage.scss';

function ApplicationsPage() {
  const email = useApplicantStore((state) => state.email);

  if (!email) {
    return (
      <EmptyState title="Ви ще не подавали заявок" hint="Оберіть тварину в каталозі й натисніть «Подати заявку».">
        <ButtonLink to="/pets">До каталогу</ButtonLink>
      </EmptyState>
    );
  }

  return <ApplicationsList email={email} />;
}

function ApplicationsList({ email }: { email: string }) {
  const query = useQuery(applicationQueries.byEmail(email));
  const cancel = useCancelApplication(email);

  const applications = query.data ?? [];
  const petResults = useQueries({
    queries: applications.map((application) => petQueries.detail(application.petId)),
  });

  const renderContent = () => {
    if (query.isPending) return <Spinner label="Завантажуємо заявки…" />;

    if (query.isError) {
      return (
        <ErrorState
          message={getErrorMessage(query.error)}
          isRetrying={query.isFetching}
          onRetry={() => void query.refetch()}
        />
      );
    }

    if (applications.length === 0) {
      return (
        <EmptyState title="Активних заявок немає" hint="Усі ваші заявки скасовано або ще не подано.">
          <ButtonLink to="/pets">До каталогу</ButtonLink>
        </EmptyState>
      );
    }

    return (
      <ul className="applications-page__list">
        {applications.map((application, index) => (
          <li key={application.id}>
            <ApplicationCard
              application={application}
              pet={petResults[index]?.data}
              isCancelling={cancel.isPending && cancel.variables?.id === application.id}
              onCancel={(item) => cancel.mutate(item)}
            />
          </li>
        ))}
      </ul>
    );
  };

  return (
    <section className="applications-page">
      <h1 className="applications-page__title">Мої заявки</h1>
      <p className="applications-page__subtitle">Заявки для {email}</p>

      {cancel.isError && (
        <div className="applications-page__error" role="alert">
          <span>Не вдалося скасувати заявку: {getErrorMessage(cancel.error)}</span>
          <Button
            variant="secondary"
            isLoading={cancel.isPending}
            onClick={() => cancel.variables && cancel.mutate(cancel.variables)}
          >
            Повторити
          </Button>
        </div>
      )}

      {renderContent()}
    </section>
  );
}

export default ApplicationsPage;
