import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/dashboard/PageHeader';
import { DashboardCard } from '@/components/dashboard/DashboardCard';
import { Trophy } from 'lucide-react';

export default function LifeScorePage() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <PageHeader title="Life Score" description="Visualiza tu puntuación de vida y cómo mejorar en cada área." icon={<Trophy className="text-amber-500" size={32} />} breadcrumbs={[{ label: 'Life Score' }]} />
        <DashboardCard className="text-center py-12">
          <Trophy size={48} className="mx-auto text-gray-400 dark:text-gray-600 mb-4" />
          <p className="text-gray-600 dark:text-gray-400 text-lg">Próximamente: Análisis de Life Score</p>
          <p className="text-gray-500 dark:text-gray-500 text-sm mt-2">Métricas detalladas de bienestar integral</p>
        </DashboardCard>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
