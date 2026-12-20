import React, { useMemo, useRef, useState } from "react";
import styled from "styled-components";
import PixelButton from "../../ui/PixelButton";

const EDITOR_THEMES = {
  "vs-dark": {
    label: "Codédex Dark",
    bg: "#161b22",
    gutterBg: "#0d1117",
    gutterText: "#6e7681",
    text: "#e6edf3",
    caret: "#facc15",
  },
  "night-owl": {
    label: "Night Owl",
    bg: "#011627",
    gutterBg: "#01111d",
    gutterText: "#4b6479",
    text: "#d6deeb",
    caret: "#80a4c2",
  },
  github: {
    label: "GitHub Light",
    bg: "#f8fafc",
    gutterBg: "#eef2f6",
    gutterText: "#64748b",
    text: "#0f172a",
    caret: "#2563eb",
  },
  monokai: {
    label: "Monokai",
    bg: "#272822",
    gutterBg: "#1e1f1c",
    gutterText: "#75715e",
    text: "#f8f8f2",
    caret: "#a6e22e",
  },
};

const PanelWrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  background: ${({ $editorTheme }) => $editorTheme.bg};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border.grey.light};

  .header-bar {
    height: 48px;
    min-height: 48px;
    padding: 0 12px 0 0;
    background: ${({ theme }) => theme.colors.background.grey.tertiary};
    border-bottom: 1px solid ${({ theme }) => theme.colors.border.grey.light};
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .file-tabs {
    display: flex;
    align-items: center;
    height: 100%;
    overflow-x: auto;

    .file-tab {
      height: 100%;
      padding: 0 16px;
      border: none;
      border-right: 1px solid ${({ theme }) => theme.colors.border.grey.light};
      background: ${({ theme }) => theme.colors.background.grey.secondary};
      color: ${({ theme }) => theme.colors.text.secondary};
      font-family: "Noto Sans Mono", monospace;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 6px;
      white-space: nowrap;

      &.active {
        background: ${({ $editorTheme }) => $editorTheme.bg};
        color: ${({ $editorTheme }) => $editorTheme.text};
        border-bottom: 2px solid #facc15;
      }
    }
  }

  .toolbar-actions {
    display: flex;
    align-items: center;
    gap: 6px;
    position: relative;

    .icon-btn {
      height: 32px;
      padding: 0 8px;
      border-radius: 5px;
      border: 1px solid ${({ theme }) => theme.colors.border.grey.light};
      background: ${({ theme }) => theme.colors.background.grey.secondary};
      color: ${({ theme }) => theme.colors.text.primary};
      font-family: "Mulish", sans-serif;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 5px;

      &:hover {
        background: ${({ theme }) => theme.colors.background.grey.primary};
      }

      img {
        width: 18px;
        height: 18px;
        object-fit: contain;
        image-rendering: pixelated;
      }
    }
  }

  .theme-menu {
    position: absolute;
    top: 40px;
    right: 0;
    z-index: 30;
    min-width: 170px;
    background: ${({ theme }) => theme.colors.background.grey.primary};
    border: 2px solid ${({ theme }) => theme.colors.border.grey.primary};
    border-radius: 8px;
    padding: 6px;
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.35);

    button {
      width: 100%;
      text-align: left;
      padding: 7px 10px;
      border: none;
      border-radius: 4px;
      background: transparent;
      color: ${({ theme }) => theme.colors.text.primary};
      font-family: "Mulish", sans-serif;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      justify-content: space-between;
      align-items: center;

      &:hover,
      &.active {
        background: ${({ theme }) => theme.colors.background.grey.tertiary};
      }
    }
  }

  .editor-surface {
    position: relative;
    flex: 1;
    min-height: 0;
    display: flex;
    overflow: hidden;
    background: ${({ $editorTheme }) => $editorTheme.bg};

    .gutter {
      width: 48px;
      flex-shrink: 0;
      background: ${({ $editorTheme }) => $editorTheme.gutterBg};
      color: ${({ $editorTheme }) => $editorTheme.gutterText};
      font-family: "Noto Sans Mono", "Hack", monospace;
      font-size: 14px;
      line-height: 1.6;
      padding: 14px 8px 14px 0;
      text-align: right;
      user-select: none;
      overflow: hidden;
    }

    textarea {
      flex: 1;
      width: 100%;
      height: 100%;
      border: none;
      outline: none;
      resize: none;
      padding: 14px 16px;
      margin: 0;
      background: transparent;
      color: ${({ $editorTheme }) => $editorTheme.text};
      caret-color: ${({ $editorTheme }) => $editorTheme.caret};
      font-family: "Noto Sans Mono", "Hack", monospace;
      font-size: 14px;
      line-height: 1.6;
      tab-size: 2;
      white-space: pre;
      overflow: auto;
    }
  }

  .action-bar {
    height: 54px;
    min-height: 54px;
    padding: 0 16px;
    background: ${({ theme }) => theme.colors.background.grey.secondary};
    border-top: 1px solid ${({ theme }) => theme.colors.border.grey.light};
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;

    .shortcut-hint {
      font-family: "Mulish", sans-serif;
      font-size: 12px;
      color: ${({ theme }) => theme.colors.text.tertiary};
    }

    .main-buttons {
      display: flex;
      gap: 10px;
      align-items: center;

      .code-eval-check-button {
        min-width: 156px;
      }

      .exercise-run-button {
        min-width: 96px;
      }
    }
  }
`;

const DuckDrawer = styled.div`
  position: absolute;
  right: 14px;
  bottom: 64px;
  z-index: 25;
  width: 320px;
  max-width: calc(100% - 28px);
  background: ${({ theme }) => theme.colors.background.grey.primary};
  border: 2px solid ${({ theme }) => theme.colors.border.grey.primary};
  border-radius: 10px;
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.45);
  padding: 14px;
  font-family: "Mulish", sans-serif;
  color: ${({ theme }) => theme.colors.text.primary};

  .duck-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;

    .title {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 800;
      font-size: 14px;

      img {
        width: 24px;
        height: 24px;
      }
    }

    button {
      all: unset;
      cursor: pointer;
      font-size: 18px;
      color: ${({ theme }) => theme.colors.text.secondary};
    }
  }

  .duck-msg {
    background: ${({ theme }) => theme.colors.background.grey.secondary};
    border-radius: 6px;
    padding: 10px 12px;
    font-size: 13px;
    line-height: 1.5;
    margin-bottom: 10px;
  }

  .duck-actions {
    display: flex;
    gap: 8px;
  }
`;

export default function CodeEditorPanel({
  files,
  activeFile,
  onSelectFile,
  onChangeCode,
  onRun,
  onSubmitAnswer,
  isRunning,
  skipCodeEval,
  isCompleted,
  exerciseTitle,
  solutionFiles,
  onLoadSolution,
}) {
  const [themeKey, setThemeKey] = useState("vs-dark");
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [duckOpen, setDuckOpen] = useState(false);
  const gutterRef = useRef(null);
  const textareaRef = useRef(null);

  const editorTheme = EDITOR_THEMES[themeKey] || EDITOR_THEMES["vs-dark"];
  const currentCode = files[activeFile] ?? "";
  const fileNames = Object.keys(files);

  const lineCount = useMemo(() => {
    const count = currentCode.split("\n").length;
    return Math.max(15, count);
  }, [currentCode]);

  const handleScroll = () => {
    if (gutterRef.current && textareaRef.current) {
      gutterRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const handleKeyDown = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      onRun();
      return;
    }

    if (e.key === "Tab") {
      e.preventDefault();
      const el = e.target;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const nextValue = currentCode.slice(0, start) + "  " + currentCode.slice(end);
      onChangeCode(activeFile, nextValue);
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + 2;
      });
    }
  };

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(currentCode).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    }
  };

  return (
    <PanelWrapper $editorTheme={editorTheme}>
      <div className="header-bar">
        <div className="file-tabs">
          {fileNames.map((name) => (
            <button
              key={name}
              type="button"
              className={`file-tab ${name === activeFile ? "active" : ""}`}
              onClick={() => onSelectFile(name)}
            >
              <span>🐍</span>
              <span>{name}</span>
            </button>
          ))}
        </div>

        <div className="toolbar-actions">
          <button type="button" className="icon-btn" onClick={handleCopy} title="Copy code">
            {copied ? "Copied!" : "Copy"}
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={() => setThemeMenuOpen((v) => !v)}
            title="Editor theme"
          >
            <img src="/images/unlockableItems/editor-theme-brush.png" alt="" />
            <span>Theme</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={() => setDuckOpen((v) => !v)}
            title="Ask Lumi for help"
          >
            <img src="/images/lumi/lumi-idle.webp" alt="" />
            <span>Help</span>
          </button>

          {themeMenuOpen && (
            <div className="theme-menu">
              {Object.entries(EDITOR_THEMES).map(([key, val]) => (
                <button
                  key={key}
                  type="button"
                  className={key === themeKey ? "active" : ""}
                  onClick={() => {
                    setThemeKey(key);
                    setThemeMenuOpen(false);
                  }}
                >
                  <span>{val.label}</span>
                  {key === themeKey && <span>✓</span>}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="editor-surface">
        <div className="gutter" ref={gutterRef} aria-hidden="true">
          {Array.from({ length: lineCount }, (_, idx) => (
            <div key={idx}>{idx + 1}</div>
          ))}
        </div>
        <textarea
          ref={textareaRef}
          aria-label={`Python editor for ${activeFile}`}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          value={currentCode}
          onChange={(e) => onChangeCode(activeFile, e.target.value)}
          onScroll={handleScroll}
          onKeyDown={handleKeyDown}
        />
      </div>

      {duckOpen && (
        <DuckDrawer>
          <div className="duck-head">
            <div className="title">
              <img src="/images/lumi/lumi-idle.webp" alt="Lumi" />
              <span>Lumi Assistant</span>
            </div>
            <button type="button" onClick={() => setDuckOpen(false)} aria-label="Close helper">
              ×
            </button>
          </div>
          <div className="duck-msg">
            Stuck on <strong>{exerciseTitle}</strong>? Press <strong>Ctrl+Enter</strong> to run
            your code, check the terminal output below, or load the starter/solution code to compare.
          </div>
          {solutionFiles?.length > 0 && (
            <div className="duck-actions">
              <PixelButton
                variant="blue"
                size="small"
                onClick={() => {
                  onLoadSolution();
                  setDuckOpen(false);
                }}
                style={{ width: "100%" }}
              >
                Insert Solution
              </PixelButton>
            </div>
          )}
        </DuckDrawer>
      )}

      <div className="action-bar">
        <span className="shortcut-hint">Ctrl+Enter to Run</span>
        <div className="main-buttons">
          <PixelButton
            variant="subtle"
            size="small"
            className="exercise-run-button"
            onClick={onRun}
            disabled={isRunning}
          >
            {isRunning ? "Running..." : "▶ Run"}
          </PixelButton>
          <PixelButton
            variant="yellow"
            size="small"
            className="code-eval-check-button"
            onClick={onSubmitAnswer}
            disabled={isRunning}
          >
            {skipCodeEval
              ? isCompleted
                ? "Completed ✓"
                : "Mark Complete"
              : "Check Answer"}
          </PixelButton>
        </div>
      </div>
    </PanelWrapper>
  );
}
