import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = { title: 'Politique de confidentialité — LB Services' };

const h2 = { fontSize: 20, color: 'var(--navy)', margin: '28px 0 10px' };

export default function ConfidentialitePage() {
  return (
    <>
      <Header />

      <section className="page-hero">
        <div className="wrap">
          <span className="breadcrumb">Accueil / Politique de confidentialité</span>
          <h1>Politique de confidentialité</h1>
        </div>
      </section>
      <div className="hazard hazard--thin"></div>

      <section className="section">
        <div className="wrap" style={{ maxWidth: 820, lineHeight: 1.7 }}>
          <h2 style={h2}>Responsable du traitement</h2>
          <p>L.B. SERVICES, 9 rue de la Porte des Bois, 94440 Marolles-en-Brie. Contact : <a href="mailto:lbservices.idf@outlook.fr">lbservices.idf@outlook.fr</a>.</p>

          <h2 style={h2}>Données collectées</h2>
          <p>Les informations que vous saisissez dans nos formulaires (contact, devis, panier) : nom, société, e-mail, téléphone, message, fichier joint et liste de produits. Les champs marqués * sont nécessaires pour vous répondre.</p>

          <h2 style={h2}>Pourquoi nous les utilisons</h2>
          <p>Pour répondre à votre demande, établir un devis et suivre la relation commerciale. Cela repose sur les démarches faites à votre demande avant un contrat et sur notre intérêt légitime à suivre nos clients et contacts.</p>

          <h2 style={h2}>Destinataires</h2>
          <p>L.B. SERVICES et ses prestataires techniques : Vercel (hébergement), Supabase (base de données), Web3Forms (envoi des formulaires) et Microsoft Outlook (messagerie). Certains peuvent traiter des données hors de l'Union européenne, avec les garanties prévues par la réglementation. Vos données ne sont pas vendues.</p>

          <h2 style={h2}>Durée de conservation</h2>
          <p>3 ans après notre dernier contact. Les documents comptables, comme les factures, sont conservés 10 ans.</p>

          <h2 style={h2}>Cookies et stockage</h2>
          <p>Le site n'utilise pas de publicité. Il compte les pages vues de façon anonyme (page et date uniquement), avec un repère temporaire dans votre navigateur, effacé à la fermeture de l'onglet, pour ne pas compter deux fois la même visite. Votre panier est enregistré dans votre navigateur, et un cookie technique sert à la connexion de l'administrateur. Les polices d'écriture sont chargées depuis Google Fonts, qui reçoit à cette occasion votre adresse IP.</p>

          <h2 style={h2}>Vos droits</h2>
          <p>Vous pouvez demander l'accès, la rectification, l'effacement, la limitation ou la portabilité de vos données, ou vous opposer à leur utilisation, en écrivant à <a href="mailto:lbservices.idf@outlook.fr">lbservices.idf@outlook.fr</a>. Vous pouvez aussi saisir la CNIL (cnil.fr).</p>
        </div>
      </section>

      <Footer />
    </>
  );
}
