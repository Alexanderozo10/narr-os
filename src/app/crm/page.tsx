/**
 * @file crm/page.tsx
 * @description Redirect to official CRM dashboard route
 */

import { redirect } from 'next/navigation';

export default function CRMPage() {
  redirect('/dashboard/crm');
}
