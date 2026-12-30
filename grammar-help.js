(() => {
  'use strict';
  const topics = {
    articles: {
      de: ['Artikel: der, die, das', 'Nomen haben im Deutschen ein grammatisches Geschlecht: der Tisch, die Lampe, das Buch. Der unbestimmte Artikel lautet ein (maskulin/neutrum) oder eine (feminin). Lerne Nomen am besten immer mit ihrem Artikel.', 'Beispiel: Das ist ein Buch. Das Buch ist interessant.'],
      ru: ['Артикли: der, die, das', 'У немецких существительных есть грамматический род: der Tisch, die Lampe, das Buch. Неопределённый артикль: ein (мужской и средний род), eine (женский род). Запоминайте слово вместе с артиклем.', 'Пример: Das ist ein Buch. Das Buch ist interessant.']
    },
    cases: {
      de: ['Die vier Fälle', 'Nominativ: Wer oder was? Akkusativ: Wen oder was? Dativ: Wem? Genitiv: Wessen? Artikel ändern sich je nach Fall. Bei maskulinen Nomen zum Beispiel: der Mann (Nominativ), den Mann (Akkusativ), dem Mann (Dativ).', 'Beispiel: Der Mann gibt dem Kind den Ball.'],
      ru: ['Четыре падежа', 'Nominativ: кто/что? Akkusativ: кого/что? Dativ: кому? Genitiv: чей? Артикли меняются по падежам: der Mann (Nominativ), den Mann (Akkusativ), dem Mann (Dativ).', 'Пример: Der Mann gibt dem Kind den Ball.']
    },
    verbs: {
      de: ['Verben im Präsens', 'Regelmässige Verben verändern ihre Endung nach der Person: ich lerne, du lernst, er/sie/es lernt, wir lernen, ihr lernt, sie/Sie lernen. Einige Verben sind unregelmässig, etwa sein: ich bin, du bist, er ist.', 'Beispiel: Ich lerne Deutsch. Du lernst Deutsch.'],
      ru: ['Глаголы в настоящем времени', 'Окончание глагола зависит от лица: ich lerne, du lernst, er/sie/es lernt, wir lernen, ihr lernt, sie/Sie lernen. Есть неправильные глаголы, например sein: ich bin, du bist, er ist.', 'Пример: Ich lerne Deutsch. Du lernst Deutsch.']
    },
    order: {
      de: ['Wortstellung im Hauptsatz', 'In einem deutschen Aussagesatz steht das konjugierte Verb normalerweise an Position 2. Das erste Satzglied kann das Subjekt oder eine Zeitangabe sein. Bei Ja/Nein-Fragen steht das Verb meist an Position 1.', 'Beispiel: Ich lerne heute Deutsch. Heute lerne ich Deutsch. Lernst du Deutsch?'],
      ru: ['Порядок слов в предложении', 'В обычном повествовательном предложении спрягаемый глагол стоит на втором месте. На первом месте может быть подлежащее или обстоятельство времени. В вопросе без вопросительного слова глагол обычно стоит первым.', 'Пример: Ich lerne heute Deutsch. Heute lerne ich Deutsch. Lernst du Deutsch?']
    }
  };
  function init() {
    const section = document.getElementById('grammar');
    const topic = document.getElementById('grammarTopic');
    if (!section || !topic || document.getElementById('ds-grammar-help')) return;
    const root = document.createElement('div');
    root.id = 'ds-grammar-help';
    root.className = 'ds-grammar-help';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'ds-grammar-help-toggle';
    button.setAttribute('aria-expanded', 'false');
    const panel = document.createElement('div');
    panel.id = 'ds-grammar-help-panel';
    panel.hidden = true;
    button.setAttribute('aria-controls', panel.id);
    root.append(button, panel);
    topic.insertAdjacentElement('afterend', root);
    function render() {
      const lang = document.getElementById('siteLanguage')?.value === 'de' ? 'de' : 'ru';
      const opened = !panel.hidden;
      button.textContent = lang === 'de' ? (opened ? 'Erklärung ausblenden ▲' : '📖 Erklärung anzeigen ▼') : (opened ? 'Скрыть объяснение ▲' : '📖 Показать объяснение ▼');
      const lines = (topics[topic.value] || topics.articles)[lang];
      panel.replaceChildren();
      const heading = document.createElement('h3'); heading.textContent = lines[0];
      const detail = document.createElement('p'); detail.textContent = lines[1];
      const example = document.createElement('p'); example.textContent = lines[2];
      panel.append(heading, detail, example);
    }
    button.addEventListener('click', () => {
      panel.hidden = !panel.hidden;
      button.setAttribute('aria-expanded', String(!panel.hidden));
      render();
    });
    topic.addEventListener('change', render);
    document.getElementById('siteLanguage')?.addEventListener('change', render);
    render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true}); else init();
})();
