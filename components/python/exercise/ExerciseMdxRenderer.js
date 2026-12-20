import React, { useEffect, useMemo, useRef, useState } from "react";
import styled, { keyframes } from "styled-components";
import PixelButton from "../../ui/PixelButton";

const confettiFall = keyframes`
  0% {
    transform: translateY(-20px) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: translateY(340px) rotate(540deg);
    opacity: 0;
  }
`;

const ConfettiLayer = styled.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 9999;
  overflow: hidden;

  .piece {
    position: absolute;
    top: 25%;
    width: 10px;
    height: 10px;
    animation: ${confettiFall} 1.3s ease-out forwards;
  }
`;

export function ConfettiBurst({ fire }) {
  const pieces = useMemo(() => {
    if (!fire) return [];
    const colors = ["#FACC15", "#60A5FA", "#4ADE80", "#F472B6", "#A78BFA", "#FB923C"];
    return Array.from({ length: 32 }, (_, idx) => ({
      id: idx,
      left: `${15 + ((idx * 23) % 70)}%`,
      delay: `${(idx % 6) * 0.05}s`,
      color: colors[idx % colors.length],
    }));
  }, [fire]);

  if (!fire) return null;
  return (
    <ConfettiLayer aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="piece"
          style={{ left: p.left, backgroundColor: p.color, animationDelay: p.delay }}
        />
      ))}
    </ConfettiLayer>
  );
}

const TypeWriterBox = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 18px 0 14px;

  .avatar-wrap {
    width: 44px;
    height: 44px;
    border-radius: 8px;
    border: 2px solid ${({ theme }) => theme.colors.border.grey.primary};
    background: ${({ theme }) => theme.colors.background.grey.secondary};
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    overflow: hidden;

    img {
      width: 36px;
      height: 36px;
      object-fit: contain;
    }
  }

  .message-container {
    flex: 1;
    min-height: 52px;
    padding: 10px 16px;
    border-radius: 6px;
    border: 2px solid ${({ theme }) => theme.colors.border.grey.primary};
    background: ${({ theme }) =>
      theme.mode === "dark" ? theme.colors.palette.grey["800"] : theme.colors.palette.grey["100"]};
    display: flex;
    align-items: center;

    .python-typewriter {
      font-family: "PixelGridM", sans-serif;
      font-size: 18px;
      line-height: 1.3;
      color: ${({ theme }) =>
        theme.mode === "dark" ? theme.colors.palette.grey["50"] : theme.colors.palette.grey["950"]};
      text-shadow: 0 2px 0
        ${({ theme }) =>
          theme.mode === "dark"
            ? theme.colors.palette.grey["700"]
            : theme.colors.palette.grey["200"]};
    }
  }
`;

export function PythonTypeWriter({ text }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    const full = String(text || "");
    setDisplayed("");
    let idx = 0;
    const timer = setInterval(() => {
      idx += 1;
      setDisplayed(full.slice(0, idx));
      if (idx >= full.length) clearInterval(timer);
    }, 22);
    return () => clearInterval(timer);
  }, [text]);

  return (
    <TypeWriterBox className="computer-message">
      <div className="avatar-wrap">
        <img src="/images/lumi/lumi-levitate.webp" alt="Codédex mascot" />
      </div>
      <div className="message-container">
        <span className="python-typewriter">{displayed}</span>
      </div>
    </TypeWriterBox>
  );
}

const ZoomImage = styled.div`
  margin: 16px 0;
  display: flex;
  justify-content: center;

  img.zoomable-image {
    max-width: 100%;
    border-radius: 8px;
    border: 2px solid ${({ theme }) => theme.colors.border.grey.light};
    cursor: zoom-in;
    transition: transform 0.2s ease;

    &:hover {
      transform: scale(1.02);
    }
  }
`;

const ZoomOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 10000;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  cursor: zoom-out;

  img {
    max-width: 92vw;
    max-height: 88vh;
    border-radius: 8px;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
  }
`;

export function ImageZoom({ src, styleObj }) {
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed) return null;

  return (
    <>
      <ZoomImage>
        <img
          src={src}
          alt="Lesson visual"
          className="zoomable-image"
          style={styleObj || { width: "45%", height: "auto" }}
          onClick={() => setOpen(true)}
          onError={() => setFailed(true)}
        />
      </ZoomImage>
      {open && (
        <ZoomOverlay onClick={() => setOpen(false)}>
          <img src={src} alt="Zoomed lesson visual" />
        </ZoomOverlay>
      )}
    </>
  );
}

const HintStyled = styled.div`
  margin: 18px 0 24px;

  .hint-wrapper {
    position: relative;
    border-radius: 8px;
    overflow: hidden;
    border: 1px solid ${({ theme }) => theme.colors.border.grey.light};

    .hint-title {
      background-color: ${({ theme }) => theme.colors.background.grey.secondary};
      padding: 14px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      cursor: pointer;
      transition: background-color 0.2s;

      .label-wrapper {
        display: flex;
        align-items: center;
        gap: 10px;

        p {
          margin: 0;
          color: ${({ theme }) => theme.colors.text.primary};
          font-family: "Mulish", sans-serif;
          font-size: 16px;
          font-weight: 700;
        }
      }

      &:hover {
        background-color: ${({ theme }) => theme.colors.background.grey.tertiary};
      }
    }

    .hint-body {
      background-color: ${({ theme }) => theme.colors.background.grey.secondary};
      padding: 0 20px 18px;
      font-family: "Mulish", sans-serif;
      border-top: 1px solid ${({ theme }) => theme.colors.border.grey.light};
    }

    .hint-tabs {
      display: flex;
      gap: 8px;
      padding-top: 12px;
      margin-bottom: 12px;

      button {
        border: 1px solid ${({ theme }) => theme.colors.border.grey.primary};
        background: ${({ theme }) => theme.colors.background.grey.primary};
        color: ${({ theme }) => theme.colors.text.secondary};
        border-radius: 4px;
        padding: 4px 12px;
        font-size: 13px;
        font-weight: 700;
        cursor: pointer;

        &.active {
          background: ${({ theme }) => theme.colors.highlightBlue};
          color: #020617;
          border-color: ${({ theme }) => theme.colors.highlightBlue};
        }
      }
    }
  }
`;

export function HintBox({ children, solutionFiles = [] }) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("hint");

  return (
    <HintStyled>
      <div className="hint-wrapper">
        <div
          className="hint-title"
          onClick={() => setOpen((v) => !v)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setOpen((v) => !v);
            }
          }}
        >
          <div className="label-wrapper">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M9 21H15M12 3C8.686 3 6 5.686 6 9C6 11.22 7.207 13.157 9 14.197V16.5C9 17.328 9.672 18 10.5 18H13.5C14.328 18 15 17.328 15 16.5V14.197C16.793 13.157 18 11.22 18 9C18 5.686 15.314 3 12 3Z"
                stroke="#FACC15"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <p>Hint</p>
          </div>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            style={{
              transform: open ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.2s",
            }}
          >
            <path
              d="M4 6L8 10L12 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {open && (
          <div className="hint-body">
            {solutionFiles.length > 0 && (
              <div className="hint-tabs">
                <button
                  type="button"
                  className={tab === "hint" ? "active" : ""}
                  onClick={() => setTab("hint")}
                >
                  Hint
                </button>
                <button
                  type="button"
                  className={tab === "solution" ? "active" : ""}
                  onClick={() => setTab("solution")}
                >
                  View Solution
                </button>
              </div>
            )}

            {tab === "hint" ? (
              <div>{children}</div>
            ) : (
              <div>
                {solutionFiles.map((sol, idx) => (
                  <div key={sol.name || idx} style={{ marginBottom: 12 }}>
                    {solutionFiles.length > 1 && (
                      <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 4, opacity: 0.75 }}>
                        {sol.name}
                      </div>
                    )}
                    <CodeBlock code={sol.code} lang="py" />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </HintStyled>
  );
}

const CodeBlockStyled = styled.div`
  position: relative;
  margin: 14px 0;
  border-radius: 6px;
  border: 1px solid ${({ theme }) => theme.colors.border.grey.light};
  background: ${({ theme }) => (theme.mode === "dark" ? "#0f172a" : "#1e293b")};
  overflow: hidden;

  .code-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 6px 12px;
    background: rgba(255, 255, 255, 0.05);
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    font-family: "Noto Sans Mono", monospace;
    font-size: 11px;
    color: #94a3b8;
    text-transform: uppercase;

    button {
      background: transparent;
      border: 1px solid rgba(255, 255, 255, 0.16);
      color: #cbd5e1;
      border-radius: 4px;
      padding: 2px 8px;
      font-size: 11px;
      cursor: pointer;
      &:hover {
        background: rgba(255, 255, 255, 0.1);
      }
    }
  }

  pre {
    margin: 0;
    padding: 12px 14px;
    overflow-x: auto;
    font-family: "Noto Sans Mono", "Hack", monospace;
    font-size: 13.5px;
    line-height: 1.55;
    color: #e2e8f0;
  }
`;

function CodeBlock({ code, lang = "py" }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    }
  };

  return (
    <CodeBlockStyled>
      <div className="code-head">
        <span>{lang || "code"}</span>
        <button type="button" onClick={handleCopy}>
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </CodeBlockStyled>
  );
}

const FeedbackBox = styled.div`
  margin: 14px 0 8px;
  padding: 12px 16px;
  border-radius: 6px;
  border: 2px solid
    ${({ $variant }) =>
      $variant === "success" ? "#22c55e" : $variant === "error" ? "#ef4444" : "#facc15"};
  background: ${({ $variant }) =>
    $variant === "success"
      ? "rgba(34, 197, 94, 0.12)"
      : $variant === "error"
        ? "rgba(239, 68, 68, 0.12)"
        : "rgba(250, 204, 21, 0.12)"};
  color: ${({ theme }) => theme.colors.text.primary};
  font-family: "Mulish", sans-serif;
  font-size: 14px;
  line-height: 1.5;

  strong {
    display: block;
    margin-bottom: 4px;
    font-size: 15px;
  }
`;

const RendererWrapper = styled.div`
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  height: 100%;
  background: ${({ theme }) => theme.colors.background.grey.primary};

  &::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  &::-webkit-scrollbar-thumb {
    background: ${({ theme }) => (theme.mode === "light" ? "#c1c1c1" : "#3d444d")};
  }
  &::-webkit-scrollbar-track {
    background-color: ${({ theme }) => theme.colors.background.grey.primary};
  }

  .header-bar {
    background-color: ${({ theme }) => theme.colors.background.grey.tertiary};
    height: 48px;
    min-height: 48px;
    padding: 0 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border.grey.light};

    p {
      margin: 0;
      color: ${({ theme }) => theme.colors.text.secondary};
      font-family: "Mulish", sans-serif;
      font-size: 16px;
      font-weight: 700;
    }

    .xp-pill {
      font-family: "PixelGridM", sans-serif;
      font-size: 13px;
      color: #facc15;
    }
  }

  .challenge-container {
    padding: 4px 24px 36px;
    color: ${({ theme }) => theme.colors.text.primary};
    font-family: "Mulish", sans-serif;
    font-size: 15.5px;
    line-height: 1.7;

    h1,
    h2,
    h3 {
      font-family: "Mulish", sans-serif;
      color: ${({ theme }) => theme.colors.text.primary};
      font-weight: 800;
      margin: 22px 0 10px;
    }

    h2 {
      font-size: 20px;
      padding-bottom: 6px;
      border-bottom: 1px solid ${({ theme }) => theme.colors.border.grey.light};
    }

    h3 {
      font-size: 17px;
    }

    p {
      margin: 10px 0;
    }

    ul,
    ol {
      margin: 10px 0;
      padding-left: 22px;
      li {
        margin: 6px 0;
      }
    }

    a {
      color: ${({ theme }) => theme.colors.highlightBlue};
      text-decoration: underline;
    }

    code.inline-code {
      font-family: "Noto Sans Mono", monospace;
      font-size: 0.88em;
      padding: 2px 6px;
      border-radius: 4px;
      background: ${({ theme }) => theme.colors.background.grey.tertiary};
      color: ${({ theme }) => (theme.mode === "dark" ? "#93c5fd" : "#1d4ed8")};
    }

    blockquote {
      margin: 14px 0;
      padding: 10px 14px;
      border-left: 4px solid ${({ theme }) => theme.colors.highlightBlue};
      background: ${({ theme }) => theme.colors.background.grey.secondary};
      border-radius: 0 6px 6px 0;
    }

    .math-block {
      margin: 14px 0;
      padding: 12px 16px;
      border-radius: 6px;
      background: ${({ theme }) => theme.colors.background.grey.secondary};
      border: 1px solid ${({ theme }) => theme.colors.border.grey.light};
      font-family: "Noto Sans Mono", monospace;
      font-size: 14.5px;
      text-align: center;
      color: ${({ theme }) => theme.colors.text.primary};
    }

    kbd {
      display: inline-block;
      padding: 1px 6px;
      font-family: "Noto Sans Mono", monospace;
      font-size: 12px;
      font-weight: 700;
      border-radius: 4px;
      border: 1px solid ${({ theme }) => theme.colors.border.grey.primary};
      background: ${({ theme }) => theme.colors.background.grey.secondary};
      box-shadow: 0 1px 0 ${({ theme }) => theme.colors.border.grey.primary};
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin: 14px 0;
      font-size: 14px;
      th,
      td {
        border: 1px solid ${({ theme }) => theme.colors.border.grey.light};
        padding: 8px 12px;
        text-align: left;
      }
      th {
        background: ${({ theme }) => theme.colors.background.grey.secondary};
        font-weight: 700;
      }
    }
  }
`;

const BadgeModalBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 10001;
  background: rgba(0, 0, 0, 0.65);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`;

const BadgeModalCard = styled.div`
  width: 440px;
  max-width: 94vw;
  background: ${({ theme }) => theme.colors.background.grey.primary};
  border: 3px solid ${({ theme }) => theme.colors.border.grey.primary};
  border-radius: 12px;
  padding: 28px 24px;
  text-align: center;
  position: relative;
  color: ${({ theme }) => theme.colors.text.primary};
  font-family: "Mulish", sans-serif;

  .close-btn {
    all: unset;
    position: absolute;
    top: 10px;
    right: 16px;
    font-size: 26px;
    cursor: pointer;
  }

  h2 {
    font-family: "PixelGridM", sans-serif;
    font-size: 20px;
    margin: 0 0 16px;
  }

  img.badge-img {
    width: 160px;
    height: 160px;
    object-fit: contain;
    margin: 0 auto 16px;
    border-radius: 16px;
    border: 3px solid #0f172a;
    background: #111827;
    padding: 8px;
  }

  p {
    font-size: 15px;
    line-height: 1.5;
    margin: 0 0 20px;
    color: ${({ theme }) => theme.colors.text.secondary};
  }
`;

export function BadgeDialog({ isOpen, onClose, badgeImage, chapterDisplayName, badgeMessage }) {
  if (!isOpen) return null;
  return (
    <BadgeModalBackdrop onClick={onClose} role="dialog" aria-modal="true">
      <BadgeModalCard onClick={(e) => e.stopPropagation()}>
        <button type="button" className="close-btn" onClick={onClose} aria-label="Close">
          ×
        </button>
        <h2>New Badge Unlocked!</h2>
        {badgeImage && <img src={badgeImage} alt={chapterDisplayName} className="badge-img" />}
        <h3 style={{ margin: "0 0 8px", fontSize: 18 }}>{chapterDisplayName}</h3>
        <p>{badgeMessage || "Awesome work completing this chapter!"}</p>
        <PixelButton variant="yellow" onClick={onClose} style={{ width: "100%" }}>
          Keep Coding!
        </PixelButton>
      </BadgeModalCard>
    </BadgeModalBackdrop>
  );
}

function formatMath(expr) {
  return String(expr || "")
    .replace(/\{([^}]*)\s*\\over\s*([^}]*)\}/g, "($1) / ($2)")
    .replace(/\\sqrt\{([^}]*)\}/g, "√($1)")
    .replace(/\^\{([^}]*)\}/g, "^($1)")
    .replace(/[{}]/g, "")
    .trim();
}

function renderInline(text) {
  if (!text) return null;
  const cleaned = String(text).replace(/&nbsp;/g, " ");
  const parts = [];
  let rest = cleaned;
  let key = 0;

  while (rest.length > 0) {
    const codeMatch = rest.match(/^(.*?)`([^`]+)`(.*)$/s);
    const linkMatch = rest.match(/^(.*?)\[([^\]]+)\]\((https?:\/\/[^)]+)\)(.*)$/s);
    const htmlLinkMatch = rest.match(/^(.*?)<a\s+href="([^"]+)"[^>]*>(.*?)<\/a>(.*)$/is);
    const kbdMatch = rest.match(/^(.*?)<kbd>(.*?)<\/kbd>(.*)$/is);
    const brMatch = rest.match(/^(.*?)<br\s*\/?>(.*)$/is);
    const mathMatch = rest.match(/^(.*?)\$([^$\n]+)\$(.*)$/s);
    const boldMatch = rest.match(/^(.*?)\*\*([^*]+)\*\*(.*)$/s);
    const italicMatch = rest.match(/^(.*?)\*([^*]+)\*(.*)$/s);

    const candidates = [
      codeMatch && { type: "code", idx: codeMatch[1].length, m: codeMatch },
      linkMatch && { type: "link", idx: linkMatch[1].length, m: linkMatch },
      htmlLinkMatch && { type: "htmlLink", idx: htmlLinkMatch[1].length, m: htmlLinkMatch },
      kbdMatch && { type: "kbd", idx: kbdMatch[1].length, m: kbdMatch },
      brMatch && { type: "br", idx: brMatch[1].length, m: brMatch },
      mathMatch && { type: "math", idx: mathMatch[1].length, m: mathMatch },
      boldMatch && { type: "bold", idx: boldMatch[1].length, m: boldMatch },
      italicMatch && { type: "italic", idx: italicMatch[1].length, m: italicMatch },
    ].filter(Boolean);

    if (candidates.length === 0) {
      parts.push(rest);
      break;
    }

    candidates.sort((a, b) => a.idx - b.idx);
    const first = candidates[0];
    if (first.m[1]) parts.push(first.m[1]);

    if (first.type === "code") {
      parts.push(
        <code key={key++} className="inline-code">
          {first.m[2]}
        </code>
      );
      rest = first.m[3];
    } else if (first.type === "link") {
      parts.push(
        <a key={key++} href={first.m[3]} target="_blank" rel="noreferrer">
          {first.m[2]}
        </a>
      );
      rest = first.m[4];
    } else if (first.type === "htmlLink") {
      parts.push(
        <a key={key++} href={first.m[2]} target="_blank" rel="noreferrer">
          {first.m[3]}
        </a>
      );
      rest = first.m[4];
    } else if (first.type === "kbd") {
      parts.push(<kbd key={key++}>{first.m[2]}</kbd>);
      rest = first.m[3];
    } else if (first.type === "br") {
      parts.push(<br key={key++} />);
      rest = first.m[2];
    } else if (first.type === "math") {
      parts.push(<em key={key++}>{formatMath(first.m[2])}</em>);
      rest = first.m[3];
    } else if (first.type === "bold") {
      parts.push(<strong key={key++}>{first.m[2]}</strong>);
      rest = first.m[3];
    } else {
      parts.push(<em key={key++}>{first.m[2]}</em>);
      rest = first.m[3];
    }
  }

  return parts;
}

function parseMarkdownBlocks(md, solutionFiles) {
  const lines = String(md || "").replace(/\r\n/g, "\n").split("\n");
  const blocks = [];
  let i = 0;
  let k = 0;

  while (i < lines.length) {
    const prevI = i;
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Self-closing <br />
    if (/^<br\s*\/?>$/i.test(trimmed)) {
      blocks.push(<div key={k++} style={{ height: 8 }} />);
      i++;
      continue;
    }

    // Block math $$ ... $$
    if (trimmed.startsWith("$$")) {
      const mathLines = [];
      if (trimmed.length > 2 && trimmed.endsWith("$$")) {
        mathLines.push(trimmed.slice(2, -2));
        i++;
      } else {
        i++;
        while (i < lines.length && !lines[i].trim().startsWith("$$")) {
          mathLines.push(lines[i]);
          i++;
        }
        i++;
      }
      blocks.push(
        <div key={k++} className="math-block">
          {formatMath(mathLines.join(" "))}
        </div>
      );
      continue;
    }

    // Markdown image ![alt](url)
    const imgMatch = trimmed.match(/^!\[([^\]]*)\]\((https?:\/\/[^)]+)\)$/);
    if (imgMatch) {
      blocks.push(
        <ImageZoom
          key={k++}
          src={imgMatch[2]}
          styleObj={{ width: "80%", height: "auto" }}
        />
      );
      i++;
      continue;
    }

    // <PythonTypeWriter text="..." />
    if (trimmed.startsWith("<PythonTypeWriter")) {
      const m = trimmed.match(/text="([^"]+)"/);
      blocks.push(<PythonTypeWriter key={k++} text={m ? m[1] : ""} />);
      i++;
      continue;
    }

    // <ImageZoom src="..." ... />
    if (trimmed.startsWith("<ImageZoom")) {
      let fullTag = trimmed;
      while (!fullTag.includes("/>") && i + 1 < lines.length) {
        i++;
        fullTag += " " + lines[i].trim();
      }
      const srcM = fullTag.match(/src="([^"]+)"/);
      const wM = fullTag.match(/width:\s*"([^"]+)"/);
      if (srcM) {
        blocks.push(
          <ImageZoom
            key={k++}
            src={srcM[1]}
            styleObj={{ width: wM ? wM[1] : "45%", height: "auto" }}
          />
        );
      }
      i++;
      continue;
    }

    // <TwitterShareButton ... />
    if (trimmed.startsWith("<TwitterShareButton")) {
      let fullTag = trimmed;
      while (!fullTag.includes("/>") && i + 1 < lines.length) {
        i++;
        fullTag += " " + lines[i].trim();
      }
      const tweetM = fullTag.match(/tweet="([^"]+)"/);
      const text = encodeURIComponent(tweetM ? tweetM[1] : "I'm learning Python!");
      blocks.push(
        <div key={k++} style={{ margin: "16px 0" }}>
          <a
            href={`https://x.com/intent/post?text=${text}`}
            target="_blank"
            rel="noreferrer"
            style={{ textDecoration: "none" }}
          >
            <PixelButton variant="blue" size="small">
              Share on X / Twitter
            </PixelButton>
          </a>
        </div>
      );
      i++;
      continue;
    }

    // <Hint> ... </Hint>
    if (trimmed.startsWith("<Hint")) {
      const inner = [];
      if (!trimmed.includes("</Hint>")) {
        i++;
        while (i < lines.length && !lines[i].trim().startsWith("</Hint>")) {
          inner.push(lines[i]);
          i++;
        }
      }
      blocks.push(
        <HintBox key={k++} solutionFiles={solutionFiles}>
          {parseMarkdownBlocks(inner.join("\n"), [])}
        </HintBox>
      );
      i++;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith("```")) {
      const lang = trimmed.slice(3).trim();
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      blocks.push(<CodeBlock key={k++} code={codeLines.join("\n")} lang={lang} />);
      i++;
      continue;
    }

    // Headings
    const hMatch = trimmed.match(/^(#{1,3})\s+(.*)$/);
    if (hMatch) {
      const level = hMatch[1].length;
      const Tag = level === 1 ? "h1" : level === 2 ? "h2" : "h3";
      blocks.push(<Tag key={k++}>{renderInline(hMatch[2])}</Tag>);
      i++;
      continue;
    }

    // Markdown table
    if (trimmed.startsWith("|") && i + 1 < lines.length && lines[i + 1].trim().startsWith("|")) {
      const headers = trimmed
        .split("|")
        .slice(1, -1)
        .map((s) => s.trim());
      i += 2; // skip separator
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(
          lines[i]
            .trim()
            .split("|")
            .slice(1, -1)
            .map((s) => s.trim())
        );
        i++;
      }
      blocks.push(
        <table key={k++}>
          <thead>
            <tr>
              {headers.map((h, idx) => (
                <th key={idx}>{renderInline(h)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, rIdx) => (
              <tr key={rIdx}>
                {r.map((cell, cIdx) => (
                  <td key={cIdx}>{renderInline(cell)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
      continue;
    }

    // Blockquote
    if (trimmed.startsWith(">")) {
      const qLines = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        qLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      blocks.push(<blockquote key={k++}>{renderInline(qLines.join(" "))}</blockquote>);
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i++;
      }
      blocks.push(
        <ul key={k++}>
          {items.map((it, idx) => (
            <li key={idx}>{renderInline(it)}</li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      blocks.push(
        <ol key={k++}>
          {items.map((it, idx) => (
            <li key={idx}>{renderInline(it)}</li>
          ))}
        </ol>
      );
      continue;
    }

    // Paragraph (includes inline HTML tags like <a> / <kbd>)
    const pLines = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith("```") &&
      !lines[i].trim().startsWith("$$") &&
      !lines[i].trim().startsWith(">") &&
      !/^<(PythonTypeWriter|ImageZoom|TwitterShareButton|Hint|\/Hint)/i.test(
        lines[i].trim()
      ) &&
      !/^<br\s*\/?>$/i.test(lines[i].trim()) &&
      !/^!\[[^\]]*\]\(/.test(lines[i].trim()) &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      pLines.push(lines[i].trim());
      i++;
    }
    if (pLines.length > 0) {
      blocks.push(<p key={k++}>{renderInline(pLines.join(" "))}</p>);
    }

    // Guarantee forward progress
    if (i === prevI) {
      i++;
    }
  }

  return blocks;
}

export default function ExerciseMdxRenderer({
  exercise,
  feedback,
  fireConfetti,
  showBadgeModal,
  onCloseBadgeModal,
  isCompleted,
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
  }, [exercise?.slug]);

  const renderedBlocks = useMemo(
    () => parseMarkdownBlocks(exercise?.markdown || "", exercise?.solutionFiles || []),
    [exercise?.markdown, exercise?.solutionFiles]
  );

  return (
    <RendererWrapper className="mdx-container" id="mdx-container" ref={containerRef}>
      <div className="header-bar">
        <p>Exercise</p>
        <span className="xp-pill">
          {isCompleted ? `✓ Completed (+${exercise?.xP || 10} XP)` : `+${exercise?.xP || 10} XP`}
        </span>
      </div>

      <div className="challenge-container">
        {feedback && (
          <FeedbackBox $variant={feedback.type}>
            <strong>{feedback.title}</strong>
            <div>{feedback.message}</div>
          </FeedbackBox>
        )}

        {renderedBlocks}
      </div>

      <ConfettiBurst fire={fireConfetti} />

      <BadgeDialog
        isOpen={showBadgeModal}
        onClose={onCloseBadgeModal}
        badgeImage={exercise?.badgeImage}
        chapterDisplayName={exercise?.chapterDisplayName}
        badgeMessage={exercise?.badgeMessage}
      />
    </RendererWrapper>
  );
}
