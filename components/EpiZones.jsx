import Link from 'next/link';

// Image d'origine : 1312 x 1199. Chaque zone : [gauche, haut, largeur, hauteur] de la fiche, puis le point sur l'ouvrier.
const ZONES = [
  { label: 'Protection de la tête', cats: ['Protection Tête', 'Tête'], card: [50, 143, 420, 148], dot: [617, 167] },
  { label: 'Protection des yeux', cats: ['Protection Oculaire'], card: [852, 172, 408, 171], dot: [706, 210] },
  { label: 'Protection auditive', cats: ['Protections auditives'], card: [26, 308, 436, 171], dot: [587, 255] },
  { label: 'Protection respiratoire', cats: ['Protections respiratoires'], card: [845, 348, 428, 182], dot: [695, 259] },
  { label: 'Vêtements', cats: ['Vêtements HV'], card: [42, 540, 412, 195], dot: [605, 486] },
  { label: 'Gants', cats: ['Gants'], card: [885, 595, 387, 180], dot: [812, 649] },
  { label: 'Pantalons et genouillères', cats: ['Pantalons'], card: [55, 820, 428, 170], dot: [569, 872] },
  { label: 'Chaussures de sécurité', cats: ['Chaussures'], card: [882, 846, 416, 185], dot: [793, 1040] },
];

const pc = (v, total) => `${(v / total) * 100}%`;

export default function EpiZones({ categories }) {
  const zones = ZONES.map((z) => {
    const cat = z.cats
      .map((name) => categories.find((c) => c.name.trim().toLowerCase() === name.toLowerCase()))
      .find(Boolean);
    return { ...z, href: cat ? `/produits?category=${cat.slug}` : `/produits?q=${encodeURIComponent(z.label)}` };
  });

  return (
    <div className="epi-zones">
      <p className="epi-help">Cliquez sur un équipement pour voir les produits.</p>
      <div className="epi-image">
        <img src="/epi-zones.jpg" alt="Les zones du corps à protéger et les équipements de sécurité" width="1312" height="1199" />
        {zones.map((z) => (
          <Link key={z.label} href={z.href} className="epi-spot" aria-label={z.label} title={z.label}
            style={{ left: pc(z.card[0], 1312), top: pc(z.card[1], 1199), width: pc(z.card[2], 1312), height: pc(z.card[3], 1199) }} />
        ))}
        {zones.map((z) => (
          <Link key={`${z.label}-point`} href={z.href} className="epi-dot" tabIndex={-1} aria-hidden="true"
            style={{ left: pc(z.dot[0], 1312), top: pc(z.dot[1], 1199) }} />
        ))}
      </div>
      <div className="epi-buttons">
        {zones.map((z) => <Link key={z.label} href={z.href} className="chip">{z.label}</Link>)}
      </div>
    </div>
  );
}
