import React from "react";
import styled from "styled-components";
import Link from "next/link";
import Skeleton from "../ui/Skeleton";
import PixelButton from "../ui/PixelButton";
import { SparkleIcon } from "../ui/PixelIcons";
import IndividualExercise from "./IndividualExercise";

const ComingSoonBox = styled.div`
  padding: 24px;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? theme.colors.palette.grey["900"]
      : theme.colors.palette.grey["50"]};
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  .chapter-description {
    margin: 0px;
    color: ${({ theme }) =>
      theme.mode === "dark"
        ? theme.colors.palette.grey["50"]
        : theme.colors.palette.grey["950"]};
    font-family: "Mulish", sans-serif;
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 150%;
  }
  .exercise-list {
    display: flex;
    flex-direction: column;
    position: relative;
    ${({ theme }) => theme.breakpoints.xs} {
      gap: 16px;
    }
    ${({ theme }) => theme.breakpoints.sm} {
      gap: 12px;
    }
    .ai-redirect {
      position: absolute;
      top: 0px;
      right: -6px;
      width: calc(100% + 12px);
      height: 100%;
      background: ${({ theme }) =>
        theme.mode === "dark"
          ? `linear-gradient(
        180deg,
        rgba(15, 23, 42, 0) -79.91%,
        rgba(15, 23, 42, .8) 91.96%
      );`
          : `linear-gradient(
        180deg,
        rgba(248, 250, 252, 0) -79.91%,
        rgba(248, 250, 252, 0.8) 91.96%
      );`};
      backdrop-filter: blur(5px);
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 16px;
      p {
        margin: 0px;
      }
      .chapter-name,
      .description {
        color: ${({ theme }) => theme.colors.text.primary};
        font-size: 18px;
        font-style: normal;
        font-weight: 700;
        line-height: 150%;
        font-family: "Mulish", sans-serif;
      }
      .description {
        font-size: 16px;
        font-weight: 600;
        text-align: center;
      }
    }
  }
`;

const PLACEHOLDER_EXERCISES = [
  { internalName: "coming-soon-1", displayName: "Coming Soon", status: "locked" },
  { internalName: "coming-soon-2", displayName: "Coming Soon", status: "locked" },
  { internalName: "coming-soon-3", displayName: "Coming Soon", status: "locked" },
  { internalName: "coming-soon-4", displayName: "Coming Soon", status: "locked" },
  { internalName: "coming-soon-5", displayName: "Coming Soon", status: "locked" },
];

export default function ComingSoon({
  chapter = null,
  isUserLoading = false,
  darkTheme,
  forAi = false,
  internalCourseName,
}) {
  return (
    <ComingSoonBox>
      <p className="chapter-description">
        {isUserLoading ? (
          <Skeleton
            baseColor={darkTheme ? "#334155" : "#E2E8F0"}
            highlightColor={darkTheme ? "#475569" : "#F1F5F9"}
            borderRadius={8}
            height={18}
          />
        ) : (
          <>{chapter?.chapterDescription || "Learning to code"}</>
        )}
      </p>
      <div className="exercise-list">
        {PLACEHOLDER_EXERCISES.map((ex, idx) => (
          <IndividualExercise
            key={`coming-soon-${idx}`}
            exerciseIndexName="Exercise"
            displayName={ex.displayName}
            exerciseStatus={ex.status}
            exercise={ex}
            index={idx}
            isUserLoading={isUserLoading}
            darkTheme={darkTheme}
          />
        ))}
        {forAi && (
          <div className="ai-redirect">
            <p className="chapter-name">{chapter?.chapterName} coming soon!</p>
            <p className="description">
              While you wait, explore more about this topic <br />
              with our AI Code Bot.
            </p>
            <Link
              href={`/${internalCourseName}/article-gen?chapter=${internalCourseName}-${chapter?.internalChapterName}`}
              style={{ all: "unset" }}
            >
              <PixelButton>
                <SparkleIcon /> Learn more
              </PixelButton>
            </Link>
          </div>
        )}
      </div>
    </ComingSoonBox>
  );
}
