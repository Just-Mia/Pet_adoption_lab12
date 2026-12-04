import { NavLink, Outlet } from 'react-router';
import { useFavoritesStore } from '../features/favorites/store/favoritesStore';
import { useUiStore } from '../shared/store/uiStore';
import Toaster from '../shared/ui/Toaster';
import './AppLayout.scss';

function navLinkClass({ isActive }: { isActive: boolean }): string {
  return isActive ? 'app-layout__link app-layout__link--active' : 'app-layout__link';
}

function AppLayout() {
  const favoritesCount = useFavoritesStore((state) => state.ids.length);
  const theme = useUiStore((state) => state.theme);
  const toggleTheme = useUiStore((state) => state.toggleTheme);

  return (
    <div className="app-layout">
      <header className="app-layout__header">
        <div className="app-layout__inner">
          <NavLink to="/pets" className="app-layout__brand">
            <span aria-hidden="true"> =) </span> Pet Adoption
          </NavLink>

          <nav className="app-layout__nav" aria-label="Основна навігація">
            <NavLink to="/pets" className={navLinkClass}>
              Тварини
            </NavLink>
            <NavLink to="/favorites" className={navLinkClass}>
              Обране
              {favoritesCount > 0 && <span className="app-layout__badge">{favoritesCount}</span>}
            </NavLink>
            <NavLink to="/applications" className={navLinkClass}>
              Мої заявки
            </NavLink>
          </nav>

          <button
            type="button"
            className="app-layout__theme"
            aria-pressed={theme === 'dark'}
            aria-label="Темна тема"
            onClick={toggleTheme}
          >
            {theme === 'dark' ? 'C' : 'Т'}
          </button>
        </div>
      </header>

      <main className="app-layout__main">
        <Outlet />
      </main>

      <Toaster />
    </div>
  );
}

export default AppLayout;
