'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import LogoMark from './LogoMark';
import { createClient } from '@/lib/supabase/client';

// Univers mis en avant en pied de page (noms identiques à ceux de l'espace admin)
const MAIN_CATEGORIES = [
  'EPI & sécurité chantier',
  'Outillage Electroportatif',
  'Installation Chantier & Base Vie',
  'Signalisation & Environnement',
  'Matériaux & Consommables',
  'Fixation & visserie',
];

export default function Footer() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const supabase = createClient();
    supabase
      .from('categories')
      .select('name, slug')
      .order('sort_order', { ascending: true })
      .then(({ data }) => setCategories(data ?? []));
  }, []);

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link href="/" className="logo" style={{ marginBottom: 14 }}>
              <LogoMark size={38} />
              <span className="word">LB SERVICES<small>FOURNITURES BTP &amp; TP</small></span>
            </Link>
            <p style={{ fontSize: 13.5, maxWidth: '32ch', color: 'var(--steel-light)', marginBottom: 6 }}>
              Fournitures professionnelles BTP &amp; TP.
            </p>
            <p style={{ fontSize: 13.5, maxWidth: '32ch', color: 'var(--yellow)', fontWeight: 600 }}>
              L&apos;équipement qui tient le chantier.
            </p>
          </div>
          <div>
            <h4>Nos produits</h4>
            <ul>
              {MAIN_CATEGORIES.map((name) => categories.find((c) => c.name.trim().toLowerCase() === name.toLowerCase()))
                .filter(Boolean)
                .map((c) => (
                  <li key={c.slug}><Link href={`/produits?category=${c.slug}`}>{c.name}</Link></li>
                ))}
              <li><Link href="/produits">Voir tout le catalogue →</Link></li>
            </ul>
          </div>
          <div>
            <h4>LB Services</h4>
            <ul>
              <li><Link href="/apropos">À propos</Link></li>
              <li><Link href="/produits">Nos marques</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/panier">Demander un devis</Link></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>06 36 29 48 46</li>
              <li>lbservices.idf@outlook.fr</li>
              <li>lbservices.fr</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} LB Services. Tous droits réservés.</span>
          <span><Link href="/mentions-legales">Mentions légales</Link> · <Link href="/confidentialite">Confidentialité</Link></span>
        </div>
      </div>
    </footer>
  );
}
