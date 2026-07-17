'use client';

import { ReactNode, useEffect, useState } from 'react';

/**
 * ClientOnly Component
 * Renderiza contenido solo en el cliente, después de la hidratación
 * Esto evita hydration mismatches cuando los datos cambian entre servidor y cliente
 */
export function ClientOnly({ children }: { children: ReactNode }) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null;
  }

  return <>{children}</>;
}
