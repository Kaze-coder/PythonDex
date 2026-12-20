import React, { useState, useEffect, useRef, useMemo } from "react";
import styled from "styled-components";
import {
  useSelector,
  selectUserLoading,
  selectChapterProgress,
  chapterCompletionPercentage,
  combineExerciseDetails,
  determinePercentageType,
} from "../../store/AppStoreContext";
import useWindowSize from "../../hooks/useWindowSize";
import CourseProgressBar from "./CourseProgressBar";
import ChapterReleaseCountdown from "./ChapterReleaseCountdown";
import ChapterInfo from "./ChapterInfo";

const ToggleWrapper = styled.div`
  padding: 0px 0px 8px 0px;
  overflow: hidden;
  transition-duration: 0.3s;
  .top-header {
    display: flex;
    align-items: center;
    gap: 32px;
    padding: 8px;
    border-radius: 4px;
    transition-duration: 0.2s;
    ${({ theme }) => theme.breakpoints.xs} {
      gap: 16px;
    }
    ${({ theme }) => theme.breakpoints.sm} {
      gap: 32px;
    }
    svg {
      text {
        font-family: "PixelGridS";
        fill: ${({ theme }) =>
          theme.mode === "dark"
            ? theme.colors.palette.grey["50"]
            : theme.colors.palette.grey["950"]};
      }
      .inactive-chapter {
        fill: ${({ theme }) =>
          theme.mode === "dark"
            ? theme.colors.palette.grey["500"]
            : theme.colors.palette.grey["400"]};
      }
      .dont-highlight {
        fill: ${({ theme }) =>
          theme.mode === "dark"
            ? theme.colors.palette.grey["500"]
            : theme.colors.palette.grey["400"]};
      }
    }
    .center-items {
      flex: 1;
      display: flex;
      ${({ theme }) => theme.breakpoints.xs} {
        flex-direction: column-reverse;
        align-items: start;
      }
      ${({ theme }) => theme.breakpoints.sm} {
        flex-direction: row;
        align-items: center;
      }
      h2 {
        flex: 1;
        height: 100%;
        margin: 0px;
        color: ${({ theme }) =>
          theme.mode === "dark"
            ? theme.colors.palette.grey["50"]
            : theme.colors.palette.grey["950"]};
        font-family: "PixelGridS";
        font-size: 24px;
        font-weight: 700;
        letter-spacing: 0.72px;
        display: flex;
        align-items: center;
        gap: 1rem;
        user-select: none;
        -webkit-user-select: none;
        -ms-user-select: none;
        -webkit-touch-callout: none;
        -o-user-select: none;
        -moz-user-select: none;
        ${({ theme }) => theme.breakpoints.xs} {
          font-size: 20px;
        }
        ${({ theme }) => theme.breakpoints.sm} {
          font-size: 24px;
        }
      }
      p {
        margin: 0px;
        font-family: "Mulish", sans-serif;
        font-style: normal;
        font-weight: 900;
        line-height: 150%;
        letter-spacing: 0.8px;
        text-transform: capitalize;
        background: linear-gradient(
          242deg,
          #a3e635 0%,
          #2cbaff 33%,
          #be53ff 66%,
          #ff7286 100%
        );
        background-clip: text;
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        ${({ theme }) => theme.breakpoints.xs} {
          font-size: 12px;
        }
        ${({ theme }) => theme.breakpoints.sm} {
          font-size: 16px;
        }
      }
    }
    :hover {
      background: ${({ theme }) =>
        theme.mode === "dark"
          ? theme.colors.palette.grey["800"]
          : theme.colors.palette.grey["100"]};
    }
  }
  .no-hover {
    :hover {
      background: none;
    }
  }
`;

export default function ChapterToggle({
  links,
  chapters,
  chapter,
  index,
  setChapterIndex,
  chapterIndex,
  courseProjectsData,
  internalCourseName,
  courseUrl,
  isUserClub,
  darkTheme,
}) {
  const [isOpen, setIsOpen] = useState(index === 0 || chapters?.length <= 2);
  const isUserLoading = useSelector(selectUserLoading);
  const {
    chapterIndex: internalChapterIndex,
    internalChapterName,
    bonusArticle,
    challengePack,
    type,
    isClub,
  } = chapter;

  const chapterProgress = useSelector(
    selectChapterProgress({
      courseName: internalCourseName,
      chapterName: internalChapterName,
    })
  );

  const [expandedHeight, setExpandedHeight] = useState("auto");
  const collapsedHeight = "64px";
  const [certificateChecked, setCertificateChecked] = useState(null);
  const { width } = useWindowSize();
  const containerRef = useRef(null);

  const { percentage: rawPercentage } = useMemo(
    () =>
      chapterCompletionPercentage({
        internalChapterData: chapter,
        chapterData: chapterProgress,
      }),
    [chapter, chapterProgress]
  );

  const exercises = useMemo(
    () =>
      combineExerciseDetails({
        arr1: chapter.challenges,
        arr2: chapter.internalChallengeNames,
        exerciseXp: chapter.xP,
        chapters,
        internalChapterName,
        internalCourseName,
        chapterIndex: internalChapterIndex,
        courseLinks: links,
        completedExercises: chapterProgress?.challenges,
        courseUrl,
      }),
    [
      chapter.challenges,
      chapter.internalChallengeNames,
      chapter.xP,
      chapters,
      courseUrl,
      internalChapterIndex,
      internalChapterName,
      internalCourseName,
      links,
      chapterProgress?.challenges,
    ]
  );

  const displayPercentage = useMemo(
    () =>
      determinePercentageType({
        type,
        courseProjectsData: { ...courseProjectsData, certData: null },
        percentage: rawPercentage,
      }),
    [type, courseProjectsData, rawPercentage]
  );

  useEffect(() => {
    function updateHeight() {
      if (containerRef.current) {
        setExpandedHeight(`${containerRef.current.scrollHeight}px`);
      }
    }
    const timer = setTimeout(updateHeight, 0);
    window.addEventListener("resize", updateHeight);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", updateHeight);
    };
  }, [courseProjectsData, isUserLoading, certificateChecked, isOpen, exercises?.length]);

  return (
    <ToggleWrapper
      ref={containerRef}
      style={{ height: isOpen ? expandedHeight : collapsedHeight }}
    >
      <div
        className={`top-header ${chapters?.length > 2 ? "nes-pointer" : ""} ${
          chapters?.length <= 2 ? "no-hover" : ""
        }`}
        onClick={() =>
          setChapterIndex(() => {
            if (chapters?.length <= 2) return chapterIndex;
            setIsOpen(!isOpen);
            return chapterIndex === index ? null : index;
          })
        }
      >
        <CourseProgressBar
          index={index}
          percentage={displayPercentage}
          chapterIndex={chapterIndex}
          internalChapterIndex={internalChapterIndex}
          type={type || "null"}
          windowWidth={width}
          darkTheme={darkTheme}
          chapterLength={chapters?.length}
        />
        <div className="center-items">
          <h2>
            {chapter.chapterName}{" "}
            {chapter?.countDown && (
              <ChapterReleaseCountdown data={chapter.countDown} />
            )}
          </h2>
          {isClub === true && !isUserClub && <p>CLUB</p>}
        </div>
        {chapters?.length > 2 && (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="25"
            height="24"
            viewBox="0 0 25 24"
            fill="none"
            style={{
              transform: isOpen ? "rotate(0deg)" : "rotate(-180deg)",
              transition: ".4s",
              marginLeft: "-12px",
            }}
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M7.5 16H5.5V14H7.5V12H9.5V10H11.5V8H13.5V10H15.5V12H17.5V14H19.5V16H17.5V14H15.5V12H13.5V10H11.5V12H9.5V14H7.5V16Z"
              fill="#94A3B8"
            />
          </svg>
        )}
      </div>
      <ChapterInfo
        chapter={chapter}
        exercises={exercises}
        bonusArticle={bonusArticle}
        challengePack={challengePack}
        chapterCompleted={rawPercentage === 100}
        type={type || "null"}
        courseProjectsData={courseProjectsData}
        internalCourseName={internalCourseName}
        isUserLoading={isUserLoading}
        setCertificateChecked={setCertificateChecked}
        darkTheme={darkTheme}
      />
    </ToggleWrapper>
  );
}
