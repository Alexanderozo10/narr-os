import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/dashboard/PageHeader';
import { DashboardCard } from '@/components/dashboard/DashboardCard';
import { User } from 'lucide-react';
import { UserAvatar } from '@/components/dashboard/UserAvatar';

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <PageHeader title="Perfil" description="Gestiona tu información personal y preferencias." icon={<User className="text-blue-500" size={32} />} breadcrumbs={[{ label: 'Perfil' }]} />

        <DashboardCard>
          <div className="flex flex-col items-center">
            <UserAvatar size="lg" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-4">usuario@email.com</h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">Miembro desde Enero 2024</p>
            <button className="mt-6 px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
              Editar Perfil
            </button>
          </div>
        </DashboardCard>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
