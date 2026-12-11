import BeupChatbotScript from 'next/script';
import BeupChatbotScript from 'next/script';
import BeupChatbotScript from 'next/script';
export const metadata = {
  title: "Atelier Garrigue (Next.js) – site d'exemple",
  description: "Site d'exemple pour tester l'installation automatique du formulaire BEUP via GitHub."
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body style={{ fontFamily: 'Georgia, serif', margin: 0 }}>{children}
{/* BEUP_CHATBOT_START */}
<BeupChatbotScript src="https://stageapp-production-74024b0f.up.railway.app/site-chatbot-loader.js?key=beup_pub_-svLPEyPcR4CoyjFl9Q5A1LHSqvgxzht&custom=1" data-color="#3657e8" strategy="afterInteractive" />
{/* BEUP_CHATBOT_END */}
</body>
    </html>
  );
}
