"use client";
import { useEffect, useState } from 'react';
const BEUP_FORM_URL = "https://stageapp-production-74024b0f.up.railway.app/site-custom/beup_pub_-svLPEyPcR4CoyjFl9Q5A1LHSqvgxzht/form";
export default function BeupForm() {
  const [src, setSrc] = useState('about:blank');
  useEffect(() => { const url = new URL(BEUP_FORM_URL); url.searchParams.set('parent_origin', window.location.origin); setSrc(url.toString()); }, []);
  return <iframe src={src} title="Formulaire personnalisé" width="100%" height="680" sandbox="allow-forms allow-scripts" referrerPolicy="no-referrer" style={{ border: 0, width: '100%' }} loading="lazy" />;
}
