'use client';

import React, { ReactNode } from 'react';

/**
 * ProtectedRoute Component
 * Pass-through component that renders children without blocking
 * (Full auth implementation pending)
 */
export function ProtectedRoute({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
