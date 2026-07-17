/**
 * @file calendar/page.tsx
 * @description Redirect to official calendar dashboard route
 */

import { redirect } from 'next/navigation';

export default function CalendarPage() {
  redirect('/dashboard/calendar');
}
