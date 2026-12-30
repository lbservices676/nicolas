import { createClient } from '@/lib/supabase/client';

// Enregistre la demande pour qu'elle apparaisse dans le tableau de bord.
// Renvoie true si l'enregistrement a réussi.
export async function saveRequest({ source, name, company, email, phone, message, file }) {
  try {
    const attached = file ? `\n(Fichier joint : ${file.name} — à retrouver dans l'e-mail)` : '';
    const { error } = await createClient().from('devis_requests').insert({
      name,
      company: company || null,
      email,
      phone: phone || null,
      message: `[${source}] ${message}${attached}`,
    });
    if (error) console.error('Enregistrement de la demande :', error.message);
    return !error;
  } catch (err) {
    console.error(err);
    return false;
  }
}
