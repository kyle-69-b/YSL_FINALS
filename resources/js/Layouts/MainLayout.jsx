import Navbar from '@/Components/Navbar';
import Footer from '@/Components/Footer';
import Toast from '@/Components/Toast';
import { Head } from '@inertiajs/react';

export default function MainLayout({ children, title = '' }) {
  return (
    <>
      <Head title={title} />
      <Navbar />
      <main className="min-h-screen">{children}</main>
      <Footer />
      <Toast />
    </>
  );
}
