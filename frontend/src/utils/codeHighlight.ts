import Prism from 'prismjs';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-c';

export const detectLanguage = (code: string): 'c' | 'python' | 'javascript' => {
  const cPatterns = /#include|printf\s*\(|int\s+main|->|scanf\s*\(/;
  const pyPatterns = /def\s+\w+\s*\(|import\s+\w+|print\s*\(|elif\s+|:\s*$/m;
  if (cPatterns.test(code)) return 'c';
  if (pyPatterns.test(code)) return 'python';
  return 'javascript';
};

export const highlightCode = (
  code: string,
  lang: 'c' | 'python' | 'javascript',
): string => {
  const grammar = Prism.languages[lang];
  if (!grammar) return Prism.util.encode(code) as string;
  return Prism.highlight(code, grammar, lang);
};
