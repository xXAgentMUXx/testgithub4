import BeupChatbotScript from 'next/script';
export const metadata = {
  title: "Atelier Garrigue (Next.js) – site d'exemple",
  description: "Site d'exemple pour tester l'installation automatique du formulaire BEUP via GitHub."
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body style={{ fontFamily: 'Georgia, serif', margin: 0 }}>{children}
        <iframe title="Formulaire personnalisé" sandbox="allow-forms allow-scripts" referrerpolicy="no-referrer" src="https://stageapp-production-74024b0f.up.railway.app/site-custom/beup_pub_-svLPEyPcR4CoyjFl9Q5A1LHSqvgxzht/form?parent_origin=https%3A%2F%2Fxxagentmuxx.github.io" style="width:100%;min-height:600px;border:0"></iframe>
      </body>
    </html>
  );
}
