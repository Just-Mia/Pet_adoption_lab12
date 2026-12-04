import { QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router';
import AppRoutes from './AppRoutes';
import { queryClient } from './queryClient';

const basename = import.meta.env.BASE_URL.replace(/\/$/, '');

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter basename={basename || undefined}>
        <AppRoutes />
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
