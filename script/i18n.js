// 1. Variáveis Globais
let translations = {};
const defaultLang = 'en';
const storageKey = 'userLang';

// 2. Função para carregar o arquivo JSON
async function loadTranslations() {
    try {
        // Ajuste o caminho se necessário
        const response = await fetch('./assets/translations.json');
        translations = await response.json();
    } catch (error) {
        console.error('Erro ao carregar o arquivo de traduções:', error);
    }
}

// 3. Função para obter o valor da tradução (navegação em objeto)
function getTranslation(key, lang) {
    const keys = key.split('.');
    let result = translations[lang];

    for (const k of keys) {
        if (result && result[k] !== undefined) {
            result = result[k];
        } else {
            // Retorna a chave se a tradução não for encontrada
            return key;
        }
    }
    return result;
}

// 4. Função principal para aplicar a tradução
function applyTranslation(lang) {
    // Salva a preferência do usuário
    localStorage.setItem(storageKey, lang);

    // Seleciona todos os elementos com o atributo data-i18n
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const translatedText = getTranslation(key, lang);

        // Aplica a tradução
        if (translatedText) {
            // Verifica se é um campo de formulário para usar placeholder ou value
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                if (element.placeholder) {
                    element.placeholder = translatedText;
                } else {
                    element.value = translatedText;
                }
            } else {
                element.textContent = translatedText;
            }
        }
    });

    // Atualiza o botão de idioma
    updateLanguageButton(lang);

    // Atualiza o título da página
    const titleElement = document.querySelector('title');
    if (titleElement) {
        const titleKey = titleElement.getAttribute('data-i18n');
        if (titleKey) {
            titleElement.textContent = getTranslation(titleKey, lang);
        }
    }
}

// 5. Função para inicializar o sistema de i18n
async function initI18n() {
    await loadTranslations();

    // Tenta obter o idioma do localStorage, senão usa o padrão
    const savedLang = localStorage.getItem(storageKey) || defaultLang;

    // Aplica a tradução inicial
    applyTranslation(savedLang);
}

// 6. Função para alternar o idioma
window.toggleLanguage = function() {
    const currentLang = localStorage.getItem(storageKey) || defaultLang;
    const newLang = currentLang === 'en' ? 'pt' : 'en';
    applyTranslation(newLang);
};

// 7. Função para atualizar o texto do botão
function updateLanguageButton(lang) {
    const button = document.getElementById('language-switcher');
    if (button) {
        button.textContent = lang === 'en' ? 'Português' : 'English';
    }
}

// Inicia o sistema quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', initI18n);

