/**
 * BPM Counter — Bilingual Translator (FR/EN)
 * Vanilla JS — No dependencies
 */
(function() {
  'use strict';

  const translations = {
    fr: {
      siteTitle: "BPM Counter — Tap Tempo",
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
      legalNotice: "Mentions Légales",
      privacy: "Confidentialité",
      contact: "Contact",
      ad: "Publicité",
      copy: "© 2026 BPM Counter",
      // Genre labels
      ballad: "Ballade",
      pop: "Pop",
      rock: "Rock",
      house: "House",
      dnb: "Drum & Bass",
      hardcore: "Hardcore",
      // Cross-links
      tools: "🇫🇷 Outils gratuits en ligne :",
      pseudoGen: "Pseudo Generator",
      mazeGen: "Maze Generator",
      deadlineCalc: "Deadline Calculator",
      bpmHere: "BPM Counter",
      terms: "CGU",
    },
    en: {
      siteTitle: "BPM Counter — Tap Tempo Tool",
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
      legalNotice: "Legal Notice",
      privacy: "Privacy Policy",
      contact: "Contact",
      ad: "Advertisement",
      copy: "© 2026 BPM Counter",
      ballad: "Ballad",
      pop: "Pop",
      rock: "Rock",
      house: "House",
      dnb: "Drum & Bass",
      hardcore: "Hardcore",
      tools: "🇬🇧 Free Online Tools:",
      pseudoGen: "Pseudo Generator",
      mazeGen: "Maze Generator",
      deadlineCalc: "Deadline Calculator",
      bpmHere: "BPM Counter",
      terms: "Terms &amp; Conditions",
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