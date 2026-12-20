import React from "react";
import styled, { keyframes } from "styled-components";

const jumpAnim = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
  100% { transform: translateY(0px); }
`;

const rainbowAnim = keyframes`
  0% { background-position: 100% 50%; }
  50% { background-position: 0% 50%; }
  100% { background-position: 100% 50%; }
`;

const TerminalStyled = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  background-color: ${({ theme }) => (theme.mode === "dark" ? "#0b1120" : "#0f172a")};
  color: #e2e8f0;
  font-family: "Noto Sans Mono", "Hack", monospace;

  &.failed-test {
    outline: 2px solid #ef4444;
    outline-offset: -2px;
  }

  &.terminal-jump {
    animation: ${jumpAnim} 0.35s ease-out;
  }

  .header-bar {
    height: 44px;
    min-height: 44px;
    padding: 0 16px;
    background: ${({ theme }) => theme.colors.background.grey.tertiary};
    border-bottom: 1px solid ${({ theme }) => theme.colors.border.grey.light};
    display: flex;
    align-items: center;
    justify-content: space-between;

    .left {
      display: flex;
      align-items: center;
      gap: 10px;
      font-family: "Mulish", sans-serif;
      font-size: 14px;
      font-weight: 700;
      color: ${({ theme }) => theme.colors.text.secondary};
    }

    .status-pill {
      font-family: "Noto Sans Mono", monospace;
      font-size: 11px;
      padding: 2px 8px;
      border-radius: 999px;
      background: rgba(148, 163, 184, 0.16);
      color: #94a3b8;

      &.ok {
        background: rgba(34, 197, 94, 0.18);
        color: #4ade80;
      }
      &.err {
        background: rgba(239, 68, 68, 0.18);
        color: #f87171;
      }
    }

    .clear-btn {
      border: 1px solid ${({ theme }) => theme.colors.border.grey.light};
      background: transparent;
      color: ${({ theme }) => theme.colors.text.secondary};
      font-family: "Mulish", sans-serif;
      font-size: 12px;
      font-weight: 700;
      padding: 3px 10px;
      border-radius: 4px;
      cursor: pointer;

      &:hover {
        background: ${({ theme }) => theme.colors.background.grey.secondary};
      }
    }
  }

  .output-wrap {
    position: relative;
    flex: 1;
    min-height: 0;
    overflow: auto;
    padding: 14px 16px;
    font-size: 13.5px;
    line-height: 1.55;

    .prompt-line {
      color: #64748b;
      margin-bottom: 6px;
      font-size: 12.5px;
    }

    pre {
      margin: 0;
      white-space: pre-wrap;
      word-break: break-word;
      font-family: inherit;
    }

    .stdout {
      color: #f8fafc;
    }

    .stderr {
      color: #f87171;
      margin-top: 6px;
    }

    .terminal-rainbow {
      background-image: repeating-linear-gradient(
        90deg,
        #f87171,
        #fb923c,
        #facc15,
        #4ade80,
        #60a5fa,
        #c084fc,
        #f87171
      );
      background-size: 300% 100%;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      animation: ${rainbowAnim} 8s linear infinite;
      font-weight: 700;
      margin-top: 8px;
    }
  }

  .terminal-overlay {
    position: absolute;
    inset: 44px 0 42px 0;
    z-index: 2;
    background: ${({ theme }) => theme.colors.background.grey.primary};
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 14px;
    padding: 20px;
    font-family: "Mulish", sans-serif;
    color: ${({ theme }) => theme.colors.text.secondary};
    font-size: 15px;
    text-align: center;

    p {
      margin: 0;
    }
  }

  .stdin-bar {
    min-height: 42px;
    padding: 6px 12px;
    background: #111827;
    border-top: 1px solid #1e293b;
    display: flex;
    align-items: center;
    gap: 8px;

    label {
      font-family: "Mulish", sans-serif;
      font-size: 12px;
      font-weight: 700;
      color: #94a3b8;
      white-space: nowrap;
    }

    input {
      flex: 1;
      background: #0b1120;
      border: 1px solid #334155;
      border-radius: 4px;
      padding: 5px 10px;
      color: #f8fafc;
      font-family: "Noto Sans Mono", monospace;
      font-size: 12.5px;
      outline: none;

      &:focus {
        border-color: #38bdf8;
      }
    }
  }
`;

export default function TerminalPanel({
  hasRun,
  isRunning,
  output,
  stdin,
  onChangeStdin,
  onClear,
  passedPulse,
  failedPulse,
}) {
  const statusClass =
    output?.exitCode === 0 && !output?.stderr
      ? "ok"
      : output?.stderr || (output?.exitCode && output.exitCode !== 0)
        ? "err"
        : "";

  const statusText = isRunning
    ? "Running..."
    : !hasRun
      ? "Ready"
      : output?.timedOut
        ? "Timed out"
        : output?.exitCode === 0
          ? "Exited (0)"
          : `Exited (${output?.exitCode ?? 1})`;

  return (
    <TerminalStyled
      className={`${passedPulse ? "terminal-jump" : ""} ${failedPulse ? "failed-test" : ""}`}
    >
      <div className="header-bar">
        <div className="left">
          <span>Terminal</span>
          <span className={`status-pill ${statusClass}`}>{statusText}</span>
        </div>
        <button type="button" className="clear-btn" onClick={onClear}>
          Clear
        </button>
      </div>

      {!hasRun && !isRunning && (
        <div className="terminal-overlay">
          <svg xmlns="http://www.w3.org/2000/svg" width="38" height="28" viewBox="0 0 40 28" fill="none">
            <path
              d="M2 2H38V26H2V2ZM4 4V24H36V4H4ZM8 9L14 14L8 19L9.5 20.5L17 14L9.5 7.5L8 9ZM18 18H28V20H18V18Z"
              fill="#94A3B8"
            />
          </svg>
          <p>
            Click <strong>Run</strong> to view your results
          </p>
        </div>
      )}

      <div className="output-wrap" data-testid="terminal-output">
        {hasRun && (
          <>
            <div className="prompt-line">$ python main.py</div>
            {output?.stdout ? (
              <pre className="stdout">{output.stdout}</pre>
            ) : (
              !output?.stderr && <pre className="prompt-line">(no output)</pre>
            )}
            {output?.stderr && <pre className="stderr">{output.stderr}</pre>}
            {passedPulse && (
              <div className="terminal-rainbow">✨ Exercise passed! Great job!</div>
            )}
          </>
        )}
      </div>

      <div className="stdin-bar">
        <label htmlFor="python-stdin">stdin:</label>
        <input
          id="python-stdin"
          type="text"
          value={stdin}
          onChange={(e) => onChangeStdin(e.target.value)}
          placeholder="Optional inputs for input() separated by \n (e.g. 10\n20)"
        />
      </div>
    </TerminalStyled>
  );
}
