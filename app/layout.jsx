import BeupChatbotScript from 'next/script';
export const metadata = {
  title: "Atelier Garrigue (Next.js) – site d'exemple",
  description: "Site d'exemple pour tester l'installation automatique du formulaire BEUP via GitHub."
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body style={{ fontFamily: 'Georgia, serif', margin: 0 }}>{children}
      
        <script src="/testgithub4/beup-form-connector.js" defer data-beup-endpoint="https://stageapp-production-74024b0f.up.railway.app/api/public/site-integrations/beup_pub_jbbb78Wt6VQEXI0mEa_t-X7vJW_oonuA/submit" />
      </body>
    </html>
  );
}
