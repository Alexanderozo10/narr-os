/**
 * @file page.tsx (DEPRECATED)
 * @description Esta ruta está deprecada. Usa /dashboard/finance en su lugar.
 */

import { redirect } from 'next/navigation';

export default function DeprecatedFinancesPage() {
  redirect('/dashboard/finance');
}
