import './index.css';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAppStore } from '@/stores/appStore';
import { HomePage } from '@/pages/HomePage';
import { ProvidersPage } from '@/pages/ProvidersPage';
import { RouterPage } from '@/pages/RouterPage';
import { PresetsPage } from '@/pages/PresetsPage';
import { ServerPage } from '@/pages/ServerPage';
import { SettingsPage } from '@/pages/SettingsPage';
import { AboutPage } from '@/pages/AboutPage';

function App() {
  const { currentPage } = useAppStore();

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'providers':
        return <ProvidersPage />;
      case 'router':
        return <RouterPage />;
      case 'presets':
        return <PresetsPage />;
      case 'server':
        return <ServerPage />;
      case 'settings':
        return <SettingsPage />;
      case 'about':
        return <AboutPage />;
      default:
        return <HomePage />;
    }
  };

  return <AppLayout>{renderPage()}</AppLayout>;
}

export default App;
