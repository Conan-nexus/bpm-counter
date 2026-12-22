/**
 * Tap Tempo — Bilingual Translator (FR/EN)
 * Vanilla JS — No dependencies
 */
(function() {
  'use strict';

  const translations = {
    fr: {
      siteTitle: "Compteur BPM — Tap Tempo &amp; Calculateur de BPM en Ligne",
      tap: "TAP",
      reset: "Réinitialiser",
      bpm: "BPM",
      avg: "Moy",
      min: "Min",
      max: "Max",
      taps: "Taps",
      genre: "Genre",
      noGenre: "— Tapez pour détecter —",
      history: "Historique",
      interval: "Intervalle",
      noteFreq: "Note → Fréquence",
      blog_link: "Blog",
      legalNotice: "Mentions Légales",
      privacy: "Confidentialité",
      contact: "Contact",
      ad: "Publicité",
      copy: "© 2026 Tap Tempo",
      // Genre labels
      ballad: "Ballade",
      pop: "Pop",
      rock: "Rock",
      house: "House",
      dnb: "Drum & Bass",
      hardcore: "Hardcore",
      // How-to
      howto_title: "Comment utiliser Tap Tempo (Compteur BPM)",
      howto_intro: "Notre <strong>compteur BPM</strong> gratuit vous permet de trouver le tempo de n'importe quelle chanson en tapant en rythme. Voici comment l'utiliser :",
      howto_step1: "<strong>Ouvrez l'outil</strong> — le compteur BPM est prêt à l'emploi sur cette page.",
      howto_step2: "<strong>Commencez à taper</strong> — cliquez sur le bouton TAP ou appuyez sur la <strong>barre d'espace</strong> en rythme avec la musique.",
      howto_step3: "<strong>Regardez la valeur BPM</strong> — après 4 à 8 taps, la lecture se stabilise. Plus vous tapez, plus la moyenne est précise.",
      howto_step4: "<strong>Lisez la suggestion de genre</strong> — l'outil détecte le genre musical en fonction de la plage de tempo.",
      howto_step5: "<strong>Réinitialisez et répétez</strong> — utilisez le bouton Réinitialiser pour mesurer le BPM d'une nouvelle chanson.",
      // FAQ
      faq_title: "Foire Aux Questions",
      faq_q1: "À quoi sert un compteur BPM ?",
      faq_a1: "Un compteur BPM (tap tempo) mesure le tempo d'une chanson en battements par minute. Musiciens, DJ et producteurs l'utilisent pour identifier les tempos lors du mixage et de l'analyse.",
      faq_q2: "Quelle est la précision de la méthode tap tempo ?",
      faq_a2: "Avec 8 à 12 taps réguliers, le compteur BPM est précis à ±2 BPM près. Tapez régulièrement sur chaque temps pour obtenir les meilleurs résultats.",
      faq_q3: "Le compteur BPM est-il gratuit ?",
      faq_a3: "Oui, il est totalement gratuit, sans inscription ni limite d'utilisation. Soutenu par des publicités discrètes.",
      // GEO
      geo_def: "Un <strong>compteur BPM</strong> (battements par minute) est un outil en ligne gratuit qui mesure le tempo de la musique en tapant en rythme. Musiciens, DJ et producteurs l'utilisent pour identifier les tempos des chansons pour le mixage, la pratique et la production musicale.",
      // Cross-links
      tools: "🇫🇷 Outils gratuits en ligne :",
      pseudoGen: "Pseudo Generator",
      mazeGen: "Maze Generator",
      deadlineCalc: "Deadline Calculator",
      bpmHere: "Tap Tempo",
      terms: "CGU",
      // Metronome
      metronome: "Métronome",
      met_h1: "Métronome en Ligne Gratuit",
      met_bpm: "BPM",
      met_start: "Démarrer",
      met_stop: "Arrêter",
      met_tap: "TAP",
      met_beat: "Temps",
      met_time_sig: "Mesure",
      met_accent: "Accentuation",
      met_howto_title: "Comment utiliser un métronome",
      met_howto_text: "Un métronome vous aide à maintenir un tempo régulier pendant la pratique musicale.",
      met_faq_q1: "Qu'est-ce qu'un métronome ?",
      met_faq_a1: "Un métronome produit un clic régulier à un BPM (battements par minute) défini pour aider les musiciens à jouer en rythme.",
      met_faq_q2: "Comment choisir le bon BPM ?",
      met_faq_a2: "Commencez lentement (60-80 BPM) et augmentez progressivement à mesure que vous maîtrisez le morceau.",
    },
    en: {
      siteTitle: "BPM Counter — Tap Tempo &amp; Beats Per Minute Calculator Online",
      tap: "TAP",
      reset: "Reset",
      bpm: "BPM",
      avg: "Avg",
      min: "Min",
      max: "Max",
      taps: "Taps",
      genre: "Genre",
      noGenre: "— Start tapping —",
      history: "History",
      interval: "Interval",
      noteFreq: "Note → Frequency",
      blog_link: "Blog",
      legalNotice: "Legal Notice",
      privacy: "Privacy Policy",
      contact: "Contact",
      ad: "Advertisement",
      copy: "© 2026 Tap Tempo",
      ballad: "Ballad",
      pop: "Pop",
      rock: "Rock",
      house: "House",
      dnb: "Drum & Bass",
      hardcore: "Hardcore",
      // How-to
      howto_title: "How to Use Tap Tempo (BPM Counter)",
      howto_intro: "Our free <strong>tap tempo tool</strong> lets you find the tempo of any song by tapping along to the beat. Here's how to use it:",
      howto_step1: "<strong>Open the tool</strong> — the tap tempo tool is ready to use right here on this page.",
      howto_step2: "<strong>Start tapping</strong> — click the TAP button or press the <strong>Space bar</strong> in rhythm with the music.",
      howto_step3: "<strong>Watch the BPM value</strong> — after 4-8 taps the reading stabilizes. The more you tap, the more accurate the average.",
      howto_step4: "<strong>Read the genre suggestion</strong> — the tool detects the musical genre based on tempo range.",
      howto_step5: "<strong>Reset and repeat</strong> — use the Reset button to measure a new song's BPM.",
      // FAQ
      faq_title: "Frequently Asked Questions",
      faq_q1: "What is a tap tempo tool used for?",
      faq_a1: "A tap tempo tool measures the tempo of a song in beats per minute. Musicians, DJs, and producers use it to identify tempos for mixing and analysis.",
      faq_q2: "How accurate is the tap tempo method?",
      faq_a2: "With 8-12 consistent taps, the BPM counter is accurate to within ±2 BPM. Tap steadily on every beat for best results.",
      faq_q3: "Is the tap tempo tool free?",
      faq_a3: "Yes, it is completely free with no registration or usage limits. Supported by unobtrusive ads.",
      // GEO
      geo_def: "A <strong>BPM counter</strong> (beats per minute) is a free online tool that measures the tempo of music by tapping along to the beat. Musicians, DJs, and producers use it to identify song tempos for mixing, practice, and music production.",
      tools: "🇬🇧 Free Online Tools:",
      pseudoGen: "Pseudo Generator",
      mazeGen: "Maze Generator",
      deadlineCalc: "Deadline Calculator",
      bpmHere: "Tap Tempo",
      terms: "Terms &amp; Conditions",
      // Metronome
      metronome: "Metronome",
      met_h1: "Free Online Metronome",
      met_bpm: "BPM",
      met_start: "Start",
      met_stop: "Stop",
      met_tap: "TAP",
      met_beat: "Beat",
      met_time_sig: "Time Signature",
      met_accent: "Accent",
      met_howto_title: "How to Use a Metronome",
      met_howto_text: "A metronome helps you maintain a steady tempo during music practice.",
      met_faq_q1: "What is a metronome?",
      met_faq_a1: "A metronome produces a regular click at a set BPM (beats per minute) to help musicians play in time.",
      met_faq_q2: "How do I choose the right BPM?",
      met_faq_a2: "Start slow (60-80 BPM) and gradually increase as you master the piece.",
    }
  };

  let currentLang = localStorage.getItem('bpmCounterLang') || 
    (navigator.language && navigator.language.startsWith('fr') ? 'fr' : 'en');

  function t(key) {
    return translations[currentLang][key] || translations['en'][key] || key;
  }

  function setLang(lang) {
    currentLang = lang;
    localStorage.setItem('bpmCounterLang', lang);
    applyTranslations();
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      el.title = t(el.getAttribute('data-i18n-title'));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
    });
  }

  // Expose globally
  window.BPMlang = { t, setLang, getLang: () => currentLang };

  // Auto-apply on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyTranslations);
  } else {
    applyTranslations();
  }
})();
