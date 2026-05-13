'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminPage() {
  const router = useRouter();

  useEffect(() => {
    // При входе в /admin сразу перекидываем на 1.1
    router.push('/admin/concept');
  }, [router]);

  return null; // Страница пустая, так как переход мгновенный
}