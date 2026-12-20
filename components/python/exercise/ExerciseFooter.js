import React, { useMemo, useState } from "react";
import styled from "styled-components";
import Link from "next/link";
import { useSelector, selectCourseData, selectUserProgressState } from "../../../store/AppStoreContext";
import PixelButton from "../../ui/PixelButton";

const FooterBar = styled.footer`
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  z-index: 20;
  height: 60px;
  background: ${({ theme }) => theme.colors.background.grey.secondary};
  border-top: 2px solid ${({ theme }) => theme.colors.border.grey.light};
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;

  .challenge-details {
    display: flex;
    align-items: center;
    gap: 14px;
    min-width: 0;

    .toc-btn {
      width: 38px;
      height: 38px;
      border-radius: 6px;
      border: 1px solid ${({ theme }) => theme.colors.border.grey.primary};
      background: ${({ theme }) => theme.colors.background.grey.primary};
      color: ${({ theme }) => theme.colors.text.primary};
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;

      &:hover {
        background: ${({ theme }) => theme.colors.background.grey.tertiary};
      }
    }

    .title-xp {
      display: flex;
      flex-direction: column;
      min-width: 0;

      .challenge-title-text {
        color: ${({ theme }) => theme.colors.text.primary};
        font-family: "Mulish", sans-serif;
        font-size: 15px;
        font-weight: 700;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .num-xp {
        font-family: "Mulish", sans-serif;
        color: ${({ theme }) => theme.colors.text.secondary};
        font-size: 12px;
        font-weight: 700;
        display: flex;
        align-items: center;
        gap: 8px;

        .badge-pill {
          padding: 1px 8px;
          border-radius: 999px;
          background: ${({ theme }) => theme.colors.background.grey.tertiary};
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.06em;

          &.complete {
            background: rgba(34, 197, 94, 0.18);
            color: #4ade80;
          }
        }
      }
    }
  }

  .nav-buttons {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
  }
`;

const TocBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 9998;
  background: rgba(2, 6, 23, 0.65);
  display: flex;
`;

const TocDrawer = styled.aside`
  width: 380px;
  max-width: 90vw;
  height: 100%;
  background: ${({ theme }) => theme.colors.background.grey.primary};
  border-right: 2px solid ${({ theme }) => theme.colors.border.grey.primary};
  display: flex;
  flex-direction: column;
  overflow: hidden;

  .toc-head {
    padding: 16px 20px;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border.grey.light};
    display: flex;
    align-items: center;
    justify-content: space-between;

    h3 {
      margin: 0;
      font-family: "PixelGridM", sans-serif;
      font-size: 18px;
      color: ${({ theme }) => theme.colors.text.primary};
    }

    button {
      all: unset;
      cursor: pointer;
      font-size: 24px;
      color: ${({ theme }) => theme.colors.text.secondary};
    }
  }

  .toc-body {
    flex: 1;
    overflow-y: auto;
    padding: 12px 16px 32px;
    font-family: "Mulish", sans-serif;

    .chapter-group {
      margin-bottom: 16px;

      .chapter-label {
        font-size: 12px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: ${({ theme }) => theme.colors.text.tertiary};
        margin: 8px 6px;
      }

      .ex-link {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 9px 10px;
        border-radius: 6px;
        text-decoration: none;
        color: ${({ theme }) => theme.colors.text.primary};
        font-size: 14px;
        font-weight: 600;
        margin-bottom: 2px;

        &:hover {
          background: ${({ theme }) => theme.colors.background.grey.secondary};
        }

        &.current {
          background: rgba(44, 186, 255, 0.16);
          color: #38bdf8;
          font-weight: 800;
        }

        .status-dot {
          font-size: 12px;
          color: #4ade80;
          font-weight: 800;
        }
      }
    }
  }
`;

export default function ExerciseFooter({
  exercise,
  previousLink,
  nextLink,
  isCompleted,
}) {
  const [tocOpen, setTocOpen] = useState(false);
  const courseData = useSelector(selectCourseData("python"));
  const progress = useSelector(selectUserProgressState);

  const tocGroups = useMemo(() => {
    const links = courseData?.links || [];
    const chapters = courseData?.chapters || [];
    const groups = [];
    let cursor = 1; // links[0] is "00-onboarding-index" or skipped; 01-setting-up is links[1]

    for (const ch of chapters) {
      if (ch.type === "checkpoint-project" || ch.type === "certificate-tracker") {
        continue;
      }
      if (ch.type === "final-project") {
        groups.push({
          title: ch.chapterName,
          items: [
            {
              slug: "final-project",
              title: "Final Project",
              chapterName: "final-project",
              internalName: "final-project",
              xp: 25,
            },
          ],
        });
        continue;
      }
      const items = (ch.challenges || []).map((title, idx) => {
        const slug = links[cursor++] || "";
        return {
          slug,
          title,
          chapterName: ch.internalChapterName,
          internalName: ch.internalChallengeNames?.[idx] || "",
          xp: ch.xP?.[idx] || 10,
        };
      });
      if (items.length > 0) {
        groups.push({
          title: `Chapter ${ch.chapterIndex + 1}: ${ch.chapterName}`,
          items,
        });
      }
    }
    return groups;
  }, [courseData]);

  const pythonChapters = progress?.python?.chapters || {};

  return (
    <>
      <FooterBar>
        <div className="challenge-details">
          <button
            type="button"
            className="toc-btn"
            onClick={() => setTocOpen(true)}
            aria-label="Open course table of contents"
            title="Table of Contents"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 6H20M4 12H20M4 18H14"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <div className="title-xp">
            <span className="challenge-title-text">{exercise?.title}</span>
            <div className="num-xp">
              <span>{exercise?.chapterDisplayName}</span>
              <span className={`badge-pill ${isCompleted ? "complete" : ""}`}>
                {isCompleted ? "Completed" : `+${exercise?.xP || 10} XP`}
              </span>
            </div>
          </div>
        </div>

        <div className="nav-buttons">
          <Link href={previousLink || "/python"} style={{ all: "unset" }}>
            <PixelButton variant="subtle" size="small">
              ← Back
            </PixelButton>
          </Link>
          <Link href={nextLink || "/python"} style={{ all: "unset" }}>
            <PixelButton variant="blue" size="small">
              {nextLink && nextLink !== "/python" ? "Next →" : "Finish →"}
            </PixelButton>
          </Link>
        </div>
      </FooterBar>

      {tocOpen && (
        <TocBackdrop onClick={() => setTocOpen(false)}>
          <TocDrawer onClick={(e) => e.stopPropagation()} aria-label="Course table of contents">
            <div className="toc-head">
              <h3>The Legend of Python</h3>
              <button type="button" onClick={() => setTocOpen(false)} aria-label="Close">
                ×
              </button>
            </div>
            <div className="toc-body">
              {tocGroups.map((group) => (
                <div key={group.title} className="chapter-group">
                  <div className="chapter-label">{group.title}</div>
                  {group.items.map((item) => {
                    const done =
                      pythonChapters?.[item.chapterName]?.challenges?.[item.internalName]?.status ===
                      "complete";
                    const current = item.slug === exercise?.slug;
                    return (
                      <Link
                        key={item.slug}
                        href={`/python/${item.slug}`}
                        className={`ex-link ${current ? "current" : ""}`}
                        onClick={() => setTocOpen(false)}
                      >
                        <span>{item.title}</span>
                        <span className="status-dot">{done ? "✓" : `+${item.xp}`}</span>
                      </Link>
                    );
                  })}
                </div>
              ))}
            </div>
          </TocDrawer>
        </TocBackdrop>
      )}
    </>
  );
}
