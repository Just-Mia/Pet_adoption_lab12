import { useLocation } from 'react-router';
import ButtonLink from '../shared/ui/ButtonLink';
import './NotFoundPage.scss';

function NotFoundPage() {
  const { pathname } = useLocation();

  return (
    <section className="not-found">
      <p className="not-found__code">404</p>
      <h1 className="not-found__title">Сторінку не знайдено</h1>
      <p className="not-found__text">
        Адреси <code>{pathname}</code> у застосунку немає.
      </p>
      <ButtonLink to="/pets">До каталогу</ButtonLink>
    </section>
  );
}

export default NotFoundPage;
