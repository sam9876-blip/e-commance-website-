import { Outlet } from 'react-router';
import { Header } from '../Header';
import { Footer } from '../Footer';

export function RootLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 transition-colors duration-300">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
