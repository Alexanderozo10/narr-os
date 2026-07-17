import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/dashboard/PageHeader';
import { DashboardCard } from '@/components/dashboard/DashboardCard';
import { Settings } from 'lucide-react';

export default function SettingsPage() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <PageHeader title="Configuración" description="Personaliza tu experiencia en NARR OS." icon={<Settings className="text-gray-600" size={32} />} breadcrumbs={[{ label: 'Configuración' }]} />
        <DashboardCard className="text-center py-12">
          <Settings size={48} className="mx-auto text-gray-400 dark:text-gray-600 mb-4" />
          <p className="text-gray-600 dark:text-gray-400 text-lg">Próximamente: Panel de configuración</p>
          <p className="text-gray-500 dark:text-gray-500 text-sm mt-2">Preferencias, seguridad e integraciones</p>
        </DashboardCard>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
