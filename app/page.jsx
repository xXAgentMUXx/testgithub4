import ContactForm from './ContactForm';

export default function HomePage() {
  return (
    <main style={{ maxWidth: 760, margin: '40px auto', padding: '0 20px' }}>
      <h1>Atelier Garrigue</h1>
      <p>Menuiserie sur mesure : cuisines, escaliers, placards. Site fictif de démonstration (Next.js).</p>
      <h2>Contact</h2>
      <ContactForm />
       <iframe title="Formulaire personnalisé" sandbox="allow-forms allow-scripts" referrerpolicy="no-referrer" src="https://stageapp-production-74024b0f.up.railway.app/site-custom/beup_pub_-svLPEyPcR4CoyjFl9Q5A1LHSqvgxzht/form?parent_origin=https%3A%2F%2Fxxagentmuxx.github.io" style="width:100%;min-height:600px;border:0"></iframe>
    </main>
  );
}
