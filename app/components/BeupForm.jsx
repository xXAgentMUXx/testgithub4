const BEUP_FORM_URL = "https://stageapp-production-74024b0f.up.railway.app/site-widget/beup_pub_-svLPEyPcR4CoyjFl9Q5A1LHSqvgxzht";

export default function BeupForm() {
  return <iframe src={BEUP_FORM_URL} title="Formulaire BEUP" width="100%" height="680" style={{ border: 0, width: '100%' }} loading="lazy" />;
}
