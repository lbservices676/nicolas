import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';

export default async function AdminDashboard() {
  const supabase = createClient();

  const [{ count: newCount }, { count: catCount }, { count: prodCount }] = await Promise.all([
    supabase.from('devis_requests').select('*', { count: 'exact', head: true }).eq('status', 'nouveau'),
    supabase.from('categories').select('*', { count: 'exact', head: true }),
    supabase.from('products').select('*', { count: 'exact', head: true }),
  ]);

  // Fréquentation
  const periods = [['24 dernières heures', 1], ['7 derniers jours', 7], ['30 derniers jours', 30]];
  const traffic = await Promise.all(periods.map(async ([label, days]) => {
    const since = new Date(Date.now() - days * 86400000).toISOString();
    const count = () => supabase.from('page_views').select('*', { count: 'exact', head: true }).gte('created_at', since);
    const [visits, views] = await Promise.all([count().eq('new_visit', true), count()]);
    return { label, visits: visits.count ?? 0, views: views.count ?? 0, error: visits.error || views.error };
  }));
  const trafficError = traffic.some((t) => t.error);

  return (
    <>
      <div className="admin-header">
        <h1>Tableau de bord</h1>
      </div>

      <div className="values-grid" style={{ marginBottom: 32 }}>
        <div className="value-card">
          <div className="num">Devis</div>
          <h3 style={{ fontSize: 30, fontFamily: 'var(--f-display)' }}>{newCount ?? 0}</h3>
          <p>nouvelle(s) demande(s) à traiter</p>
          <Link href="/admin/devis" className="link-btn" style={{ marginTop: 10, display: 'inline-block' }}>Voir les demandes →</Link>
        </div>
        <div className="value-card">
          <div className="num">Univers</div>
          <h3 style={{ fontSize: 30, fontFamily: 'var(--f-display)' }}>{catCount ?? 0}</h3>
          <p>catégorie(s) de produits</p>
          <Link href="/admin/categories" className="link-btn" style={{ marginTop: 10, display: 'inline-block' }}>Gérer les univers →</Link>
        </div>
        <div className="value-card">
          <div className="num">Catalogue</div>
          <h3 style={{ fontSize: 30, fontFamily: 'var(--f-display)' }}>{prodCount ?? 0}</h3>
          <p>produit(s) au catalogue</p>
          <Link href="/admin/produits" className="link-btn" style={{ marginTop: 10, display: 'inline-block' }}>Gérer les produits →</Link>
        </div>
      </div>

      <h2 style={{ fontSize: 20, marginBottom: 14 }}>Fréquentation du site</h2>
      {trafficError ? (
        <p style={{ color: 'var(--steel)', fontSize: 14, marginBottom: 32 }}>Le compteur n&apos;est pas encore activé dans Supabase.</p>
      ) : (
        <div className="values-grid" style={{ marginBottom: 32 }}>
          {traffic.map((t) => (
            <div className="value-card" key={t.label}>
              <div className="num">{t.label}</div>
              <h3 style={{ fontSize: 30, fontFamily: 'var(--f-display)' }}>{t.visits}</h3>
              <p>visite(s) · {t.views} page(s) vue(s)</p>
            </div>
          ))}
        </div>
      )}

      <p style={{ color: 'var(--steel)', fontSize: 14 }}>
        Astuce : pensez à traiter vos demandes de devis rapidement — vos clients reçoivent une confirmation
        mais ne savent pas où en est leur demande tant que vous ne les avez pas rappelés ou recontactés par email.
      </p>
    </>
  );
}
