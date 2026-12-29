import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = { title: 'Mentions légales — LB Services' };

const h2 = { fontSize: 20, color: 'var(--navy)', margin: '28px 0 10px' };

export default function MentionsLegalesPage() {
  return (
    <>
      <Header />

      <section className="page-hero">
        <div className="wrap">
          <span className="breadcrumb">Accueil / Mentions légales</span>
          <h1>Mentions légales</h1>
        </div>
      </section>
      <div className="hazard hazard--thin"></div>

      <section className="section">
        <div className="wrap" style={{ maxWidth: 820, lineHeight: 1.7 }}>
          <h2 style={h2}>Éditeur du site</h2>
          <p>
            L.B. SERVICES (nom commercial : LB SERVICES)<br />
            Société à responsabilité limitée à associé unique au capital de 18 000 €<br />
            Siège social : 9 rue de la Porte des Bois, 94440 Marolles-en-Brie<br />
            RCS Créteil 417 921 319<br />
            TVA intracommunautaire : FR72 417921319<br />
            Téléphone : 06 36 29 48 46<br />
            E-mail : <a href="mailto:lbservices.idf@outlook.fr">lbservices.idf@outlook.fr</a>
          </p>

          <h2 style={h2}>Directrice de la publication</h2>
          <p>Claudia Alves Martins, gérante.</p>

          <h2 style={h2}>Hébergeur</h2>
          <p>
            Vercel Inc.<br />
            440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis<br />
            Téléphone : +1 559 288 7060<br />
            vercel.com
          </p>

          <h2 style={h2}>Propriété intellectuelle</h2>
          <p>Les contenus de ce site (textes, logo, visuels) ne peuvent être reproduits sans autorisation. Les marques et visuels des fabricants restent la propriété de leurs titulaires.</p>

          <h2 style={h2}>Données personnelles</h2>
          <p>Voir notre <a href="/confidentialite">politique de confidentialité</a>.</p>
        </div>
      </section>

      <Footer />
    </>
  );
}
