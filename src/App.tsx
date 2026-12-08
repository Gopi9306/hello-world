import { useState } from 'react';
import { ArrowRight, Check, Copy, ExternalLink } from 'lucide-react';
import { GREETINGS } from './data/greetings';

function buildSnippet(lang: string, dir: 'ltr' | 'rtl', text: string): string[] {
  const dirAttr = dir === 'rtl' ? ' dir="rtl"' : '';
  return [
    'export function App() {',
    `  return <h1 lang="${lang}"${dirAttr}>${text}</h1>;`,
    '}',
  ];
}

export function App() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const active = GREETINGS[selectedIndex];
  const codeLines = buildSnippet(active.lang, active.dir, active.text);
  const codePointCount = Array.from(active.text).length;
  const byteLength = new TextEncoder().encode(active.text).length;

  const handleCopy = async () => {
    const snippet = codeLines.join('\n');
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleNextScript = () => {
    setSelectedIndex((prev) => (prev + 1) % GREETINGS.length);
    setCopied(false);
  };

  return (
    <div className="page-shell">
      <header className="site-header">
        <a className="brand-mark" href="#top" id="top">
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="9" cy="9" r="6" stroke="#b93815" strokeWidth="1.5" />
            <path
              d="M9 1.5V4.5M9 13.5V16.5M1.5 9H4.5M13.5 9H16.5"
              stroke="#b93815"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <span>Hello World</span>
        </a>

        <div className="brand-meta">
          <span className="header-version">React 19</span>
          <a
            className="header-link"
            href="https://github.com/Gopi9306/hello-world"
            target="_blank"
            rel="noreferrer"
          >
            <span>Source</span>
            <ExternalLink size={16} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </header>

      <main className="specimen-main">
        <section className="statement-column" aria-labelledby="specimen-heading">
          <h1
            id="specimen-heading"
            className="specimen-heading"
            lang={active.lang}
            dir={active.dir}
          >
            {active.text}
          </h1>

          <p className="specimen-subhead">
            A React specimen built with Vite and published through GitHub Actions
          </p>

          <div className="action-row">
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleCopy}
            >
              {copied ? (
                <Check size={16} strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Copy size={16} strokeWidth={1.5} aria-hidden="true" />
              )}
              <span>{copied ? 'Copied JSX' : 'Copy JSX'}</span>
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleNextScript}
            >
              <span>Next script</span>
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </section>

        <section className="proof-sheet" aria-label="Specimen proof sheet">
          <div className="sheet-header">
            <h2 className="sheet-title">Specimen proof</h2>
            <span className="sheet-stamp">
              {selectedIndex + 1}/{GREETINGS.length}
            </span>
          </div>

          <div className="script-tablist" role="tablist" aria-label="Greeting language">
            {GREETINGS.map((entry, index) => (
              <button
                key={entry.id}
                type="button"
                role="tab"
                aria-selected={index === selectedIndex}
                className="script-tab"
                onClick={() => {
                  setSelectedIndex(index);
                  setCopied(false);
                }}
              >
                {entry.language}
              </button>
            ))}
          </div>

          <pre className="code-block" aria-label="React JSX snippet">
            <code>
              {codeLines.map((line, lineIndex) => (
                <span key={lineIndex} className="code-line">
                  <span className="code-ln">{lineIndex + 1}</span>
                  <span>
                    {lineIndex === 0 ? (
                      <>
                        <span className="code-keyword">export function</span> App() {'{'}
                      </>
                    ) : (
                      line
                    )}
                  </span>
                </span>
              ))}
            </code>
          </pre>

          <dl className="spec-list">
            <div className="spec-row">
              <dt className="spec-term">Reading</dt>
              <dd className="spec-value">
                {active.transliteration ?? active.text}
              </dd>
            </div>
            <div className="spec-row">
              <dt className="spec-term">Direction</dt>
              <dd className="spec-value">
                {active.dir === 'rtl' ? 'Right to left' : 'Left to right'}
              </dd>
            </div>
            <div className="spec-row">
              <dt className="spec-term">Code points</dt>
              <dd className="spec-value">{codePointCount}</dd>
            </div>
            <div className="spec-row">
              <dt className="spec-term">UTF-8 size</dt>
              <dd className="spec-value">{byteLength} B</dd>
            </div>
          </dl>
        </section>
      </main>

      <footer className="site-footer">
        <span>Built with React and Vite</span>
        <span>Deployed on GitHub Pages</span>
      </footer>
    </div>
  );
}

export default App;
