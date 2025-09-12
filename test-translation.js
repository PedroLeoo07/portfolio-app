// Teste simples para verificar as traduções
const translations = {
  pt: {
    home: 'Início',
    role: 'Desenvolvedor Full-Stack',
  },
  en: {
    home: 'Home',
    role: 'Full-Stack Developer',
  },
};

const t = (key, language = 'pt') => {
  const translation = translations[language] && translations[language][key];
  return translation || key;
};

console.log('PT:', t('home', 'pt'), '|', t('role', 'pt'));
console.log('EN:', t('home', 'en'), '|', t('role', 'en'));
console.log('Teste funcionando!');