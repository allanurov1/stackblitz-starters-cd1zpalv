import AdminSidebar from '@/components/admin/AdminSidebar';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Наша новая боковая панель */}
      <AdminSidebar />

      {/* Контент из page.tsx будет отображаться здесь */}
      <main className="flex-1 ml-72 p-4">
        {children}
      </main>
    </div>
  );
}