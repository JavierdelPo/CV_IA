import { KNOWLEDGE_BASE, KnowledgeSnippet } from './knowledgeData';

export interface SearchResult {
  answer: string;
  matchedSnippets: KnowledgeSnippet[];
  source: 'local-rag';
}

function normalize(text: string): string[] {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((word) => word.length > 2);
}

export function searchLocalKnowledge(query: string, lang: 'es' | 'en' = 'es'): SearchResult {
  const queryTokens = normalize(query);

  if (queryTokens.length === 0) {
    return {
      answer: lang === 'es'
        ? 'Por favor, introduce una pregunta concreta sobre la formación, experiencia o habilidades de Javier.'
        : 'Please ask a specific question about Javier’s background, experience, or skills.',
      matchedSnippets: [],
      source: 'local-rag',
    };
  }

  const scoredSnippets = KNOWLEDGE_BASE.map((snippet) => {
    let score = 0;
    const snippetTokens = normalize(`${snippet.title} ${snippet.content} ${snippet.keywords.join(' ')}`);

    for (const token of queryTokens) {
      if (snippet.keywords.some((kw) => kw.includes(token))) {
        score += 3;
      }
      if (snippetTokens.includes(token)) {
        score += 1;
      }
    }

    return { snippet, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scoredSnippets.length === 0 || scoredSnippets[0].score < 2) {
    return {
      answer: lang === 'es'
        ? 'Esa información no figura en los datos verificados del CV de Javier del Pozo Zapirain. Para cualquier consulta adicional, puedes contactarle directamente en jdelpozozapirain@gmail.com.'
        : 'That information is not part of Javier del Pozo Zapirain’s verified CV. Feel free to contact him directly at jdelpozozapirain@gmail.com.',
      matchedSnippets: [],
      source: 'local-rag',
    };
  }

  // Combine top matching facts
  const topMatches = scoredSnippets.slice(0, 2).map((s) => s.snippet);
  const facts = topMatches.map((s) => s.content).join(' ');

  const answer = lang === 'es'
    ? `Según el CV oficial de Javier: ${facts}`
    : `According to Javier’s verified CV: ${facts}`;

  return {
    answer,
    matchedSnippets: topMatches,
    source: 'local-rag',
  };
}
