import CarteIntro from '@/components/CarteIntro';

export const metadata = {
  title: 'LB Services — Carte de visite',
  description: 'Appelez, écrivez ou enregistrez le contact LB Services.',
};

// Petits dessins en trait, de la couleur du texte du bouton
const ICONS = {
  contact: <><circle cx="9" cy="8" r="4" /><path d="M2 21c0-4 3-6 7-6s7 2 7 6M19 8v6M16 11h6" /></>,
  phone: <path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
  web: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 11v6M8 7.5v.1M12 17v-6M12 14c0-4 5-4 5 0v3" /></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17 7v.1" /></>,
};

function Icon({ name }) {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      {ICONS[name]}
    </svg>
  );
}

const LINKS = [
  { icon: 'phone', label: 'Appeler le 06 36 29 48 46', href: 'tel:+33636294846' },
  { icon: 'mail', label: 'Envoyer un e-mail', href: 'mailto:lbservices.idf@outlook.fr' },
  { icon: 'web', label: 'Voir notre site', href: '/' },
  { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/lb-services-31459a3a1' },
  { icon: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/lb.services.idf/' },
];

const btn = {
  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, padding: '15px 16px', borderRadius: 10,
  fontWeight: 700, background: '#fff', color: '#0b2540',
};

// Animation d'ouverture : le logo apparaît, puis chaque ligne monte l'une après l'autre
const ANIM = `
@keyframes carte-logo { 0%{opacity:0; transform:scale(.3) rotate(-25deg)} 70%{opacity:1; transform:scale(1.08) rotate(3deg)} 100%{opacity:1; transform:none} }
@keyframes carte-monte { from{opacity:0; transform:translateY(24px)} to{opacity:1; transform:none} }
.carte-logo{ animation:carte-logo .8s ease-out both; }
.carte-in{ animation:carte-monte .5s ease-out both; }
@media (prefers-reduced-motion: reduce){ .carte-logo, .carte-in{ animation:none; } }
`;
const delay = (i) => ({ animationDelay: `${0.5 + i * 0.12}s` });

export default function CartePage() {
  return (
    <CarteIntro>
    <main style={{ minHeight: '100vh', background: '#0b2540', padding: '32px 20px' }}>
      <style dangerouslySetInnerHTML={{ __html: ANIM }} />
      <div style={{ maxWidth: 420, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ textAlign: 'center', color: '#fff', marginBottom: 12 }}>
          <img className="carte-logo" src="/logo.png" alt="" width="110" height="110" style={{ margin: '0 auto 14px', background: '#fff', borderRadius: '50%' }} />
          <h1 className="carte-in" style={{ ...delay(0), fontSize: 28, color: '#fff' }}>Nicolas Fidalgo</h1>
          <p className="carte-in" style={{ ...delay(1), fontWeight: 700, fontSize: 18 }}>LB SERVICES</p>
          <p className="carte-in" style={{ ...delay(1), color: '#f2760c', fontWeight: 700 }}>FOURNITURES BTP &amp; TP</p>
        </div>
        <a href="/LB-Services.vcf" className="carte-in" style={{ ...btn, ...delay(2), background: '#f2760c', color: '#fff' }}><Icon name="contact" />Enregistrer le contact</a>
        {LINKS.map((l, i) => <a key={l.href} href={l.href} className="carte-in" style={{ ...btn, ...delay(3 + i) }}><Icon name={l.icon} />{l.label}</a>)}
      </div>
    </main>
    </CarteIntro>
  );
}
