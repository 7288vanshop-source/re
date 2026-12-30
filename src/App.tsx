import { useState } from 'react';
import { BackgroundAudio } from './components/BackgroundAudio';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { ShowroomProvider } from './context/ShowroomContext';
import { usePageSeo, useRouter } from './hooks/useRouter';
import { useScrollReveal } from './hooks/useScrollReveal';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { InteriorsPage } from './pages/InteriorsPage';
import { KitchenCollectionsPage } from './pages/KitchenCollectionsPage';
import { MaterialsPage } from './pages/MaterialsPage';
import { ModularKitchensPage } from './pages/ModularKitchensPage';
import { OurProjectsPage } from './pages/OurProjectsPage';
import { WardrobesPage } from './pages/WardrobesPage';

function AppShell() {
  const { route, navigate } = useRouter();
  const [selectedEnquiryKitchen, setSelectedEnquiryKitchen] = useState<string | undefined>(
    undefined
  );

  usePageSeo(route);
  useScrollReveal(route);

  const renderPage = () => {
    switch (route) {
      case '/':
        return (
          <HomePage
            onNavigate={navigate}
            onSelectInteriorForEnquiry={(name) => setSelectedEnquiryKitchen(name)}
          />
        );
      case '/interiors':
        return (
          <InteriorsPage
            onNavigate={navigate}
            onSelectInteriorForEnquiry={(name) => setSelectedEnquiryKitchen(name)}
          />
        );
      case '/modular-kitchens':
        return <ModularKitchensPage onNavigate={navigate} />;
      case '/kitchen-collections':
        return (
          <KitchenCollectionsPage
            onNavigate={navigate}
            onSelectKitchenForEnquiry={(name) => setSelectedEnquiryKitchen(name)}
          />
        );
      case '/wardrobes':
        return (
          <WardrobesPage
            onNavigate={navigate}
            onSelectKitchenForEnquiry={(name) => setSelectedEnquiryKitchen(name)}
          />
        );
      case '/our-projects':
        return <OurProjectsPage onNavigate={navigate} />;
      case '/materials-and-finishes':
        return <MaterialsPage onNavigate={navigate} />;
      case '/about-reflection':
        return <AboutPage onNavigate={navigate} />;
      case '/contact-us':
        return <ContactPage defaultKitchenType={selectedEnquiryKitchen} />;
      case '/admin':
        return <AdminPage />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F2EC] text-[#20211F]">
      <Navbar currentRoute={route} onNavigate={navigate} />
      <main className="flex-1">
        <div key={route} className="page-enter">
          {renderPage()}
        </div>
      </main>
      <Footer onNavigate={navigate} />
      <BackgroundAudio />
      {route !== '/admin' && <WhatsAppWidget onNavigate={navigate} />}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ShowroomProvider>
        <AppShell />
      </ShowroomProvider>
    </ErrorBoundary>
  );
}
