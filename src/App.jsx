// App.jsx
import Sidebar from './components/Sidebar';
import HeroSection from './components/HeroSection';
import HistorySection from './components/HistorySection';
import ServicesSection from './components/ServicesSection';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <Sidebar />
      <main className="flex-1">
        <HeroSection />
        <HistorySection />
        <ServicesSection />
        <ContactForm />
        <Footer />
      </main>
    </div>
  );
}
