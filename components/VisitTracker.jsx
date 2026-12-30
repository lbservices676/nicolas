'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

// Compte les pages vues, sans cookie et sans donnée sur le visiteur.
export default function VisitTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith('/admin')) return;
    (async () => {
      try {
        const supabase = createClient();
        // les passages de l'administrateur connecté ne sont pas comptés
        const { data } = await supabase.auth.getSession();
        if (data?.session) return;
        let newVisit = false;
        try {
          newVisit = !sessionStorage.getItem('lb-visit');
          sessionStorage.setItem('lb-visit', '1');
        } catch {}
        await supabase.from('page_views').insert({ path: pathname, new_visit: newVisit });
      } catch {
        // le compteur ne doit jamais gêner le site
      }
    })();
  }, [pathname]);

  return null;
}
