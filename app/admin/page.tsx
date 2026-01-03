'use client';

import AdminDashboard from '@/components/AdminDashboard';
import { useAppContext } from '@/context/AppContext';

export default function Page() {
  const { clients, appointments, finances } = useAppContext();

  return (
    <AdminDashboard
      clients={clients}
      appointments={appointments}
      finances={finances}
    />
  );
}
