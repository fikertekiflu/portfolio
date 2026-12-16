'use client';

import React, { useState, useRef, useEffect } from 'react';
import { TERMINAL_COMMANDS } from '@/data/portfolioData';

interface HistoryItem {
  id: string;
  command: string;
  output: string;
}

export default function InteractiveTerminal() {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      id: 'welcome',
      command: 'welcome',
      output: `Fikerte's Developer Shell v2.4 — interactive portfolio sandbox
Type 'help' to list commands, or click any shortcut pill below.`,
    },
  ]);

  const terminalContentRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (history.length > 1 && terminalContentRef.current) {
      terminalContentRef.current.scrollTop = terminalContentRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    if (trimmed === 'clear') {
      setHistory([]);
      setInputVal('');
      return;
    }

    const result = TERMINAL_COMMANDS[trimmed]
      ? (TERMINAL_COMMANDS[trimmed] as string)
      : `command not found: "${trimmed}". Type 'help' for available commands.`;

    setHistory((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${prev.length}`,
        command: cmd,
        output: result,
      },
    ]);
    setInputVal('');

    if (trimmed === 'sudo hire') {
      setTimeout(() => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }, 600);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(inputVal);
    }
  };

  const quickCommands = ['help', 'about', 'experience', 'skills', 'projects', 'sudo hire', 'clear'];

  return (
    <section id="terminal" className="section-wrap">
      <div className="container reveal">
        <div className="section-header">
          <div className="section-eyebrow">
            <span className="section-eyebrow-num">03</span>
            <span className="section-eyebrow-line" />
            <span>Interactive Shell</span>
          </div>
          <h2 className="section-title">
            Developer <em>playground.</em>
          </h2>
          <p className="section-desc">
            Prefer the command line? Query my background, tech stack, and shipped projects directly in this lightweight shell.
          </p>
        </div>

        {/* Outer Warm Stone Frame */}
        <div
          style={{
            background: '#ECE8DF',
            padding: '0.85rem',
            borderRadius: '26px',
            border: '1px solid var(--border-hairline)',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          {/* Warm Espresso Ink Console */}
          <div
            style={{
              background: '#1C1B18',
              borderRadius: '18px',
              overflow: 'hidden',
              border: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          >
            {/* Console Header */}
            <div
              style={{
                padding: '0.85rem 1.25rem',
                background: '#24231F',
                borderBottom: '1px solid rgba(255, 255, 255, 0.07)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <span style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#E27A66' }} />
                <span style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#E5BC6E' }} />
                <span style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#7DC29E' }} />
                <span
                  style={{
                    marginLeft: '0.65rem',
                    fontSize: '0.76rem',
                    fontFamily: 'var(--font-code)',
                    color: '#A7A39A',
                  }}
                >
                  fikir@studio: ~ (zsh)
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#7DC29E' }} />
                <span
                  style={{
                    fontSize: '0.7rem',
                    fontFamily: 'var(--font-code)',
                    color: '#7DC29E',
                    letterSpacing: '0.06em',
                  }}
                >
                  READY
                </span>
              </div>
            </div>

            {/* Output Area */}
            <div
              ref={terminalContentRef}
              onClick={() => inputRef.current?.focus()}
              style={{
                padding: '1.5rem',
                fontFamily: 'var(--font-code)',
                fontSize: '0.84rem',
                lineHeight: 1.72,
                maxHeight: '390px',
                minHeight: '220px',
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                cursor: 'text',
              }}
            >
              {history.map((item) => (
                <div key={item.id}>
                  {item.command !== 'welcome' && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#F5F2EB' }}>
                      <span style={{ color: '#7DC29E' }}>fikir@portfolio:~$</span>
                      <span>{item.command}</span>
                    </div>
                  )}
                  <div
                    style={{
                      color: item.output.startsWith('command not found') ? '#F09D82' : '#CBC6BC',
                      whiteSpace: 'pre-wrap',
                      marginTop: item.command === 'welcome' ? 0 : '0.35rem',
                    }}
                  >
                    {item.output}
                  </div>
                </div>
              ))}

              {/* Command Input */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <label
                  htmlFor="portfolio-terminal-input"
                  style={{ color: '#7DC29E', flexShrink: 0, cursor: 'text' }}
                >
                  fikir@portfolio:~$
                </label>
                <input
                  id="portfolio-terminal-input"
                  name="terminalCommand"
                  ref={inputRef}
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="type a command (try 'help')..."
                  aria-label="Interactive terminal command input"
                  autoComplete="off"
                  spellCheck={false}
                  style={{
                    flex: 1,
                    background: 'transparent',
                    border: 'none',
                    outline: 'none',
                    color: '#F7F5F0',
                    fontFamily: 'var(--font-code)',
                    fontSize: '0.84rem',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Warm Ivory Quick Command Bar */}
          <div
            style={{
              padding: '0.9rem 0.5rem 0.25rem',
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.45rem',
            }}
          >
            <span
              style={{
                fontSize: '0.72rem',
                fontFamily: 'var(--font-code)',
                color: 'var(--ink-muted)',
                marginRight: '0.25rem',
              }}
            >
              Shortcuts:
            </span>
            {quickCommands.map((cmd) => {
              const isHighlight = cmd === 'sudo hire';
              return (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => handleCommand(cmd)}
                  style={{
                    fontSize: '0.74rem',
                    fontFamily: 'var(--font-code)',
                    fontWeight: isHighlight ? 600 : 500,
                    padding: '0.3rem 0.72rem',
                    borderRadius: '999px',
                    background: isHighlight ? 'var(--accent-primary)' : 'var(--bg-surface)',
                    color: isHighlight ? '#F7F5F0' : 'var(--ink-primary)',
                    border: isHighlight
                      ? '1px solid var(--accent-primary)'
                      : '1px solid var(--border-strong)',
                    boxShadow: 'var(--shadow-sm)',
                    transition: 'transform 150ms ease, background-color 150ms ease',
                  }}
                >
                  {cmd}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
