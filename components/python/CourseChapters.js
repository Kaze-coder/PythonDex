import React, { useState } from "react";
import styled from "styled-components";
import PixelContainer from "../ui/PixelContainer";
import ChapterToggle from "./ChapterToggle";
import CourseAICtaBot from "./CourseAICtaBot";

const ChaptersWrapper = styled.div`
  flex: 1;
  position: relative;
  .course-chapter-container {
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    ${({ theme }) => theme.breakpoints.xs} {
      padding: 16px 10px;
    }
    ${({ theme }) => theme.breakpoints.sm} {
      padding: 16px 33px 16px 16px;
    }
  }
  .line {
    width: 3px;
    height: calc(100% - 53px);
    position: absolute;
    top: 26px;
    left: 47px;
    z-index: 1;
    ${({ theme }) => theme.breakpoints.xs} {
      display: none;
    }
    ${({ theme }) => theme.breakpoints.sm} {
      display: inline-block;
    }
  }
`;

export default function CourseChapters({
  chapters,
  courseProjectsData,
  internalCourseName,
  links,
  courseUrl,
  isUserClub,
  darkTheme,
  catalogName,
}) {
  const [chapterIndex, setChapterIndex] = useState(0);

  return (
    <ChaptersWrapper>
      <PixelContainer
        borderColor={darkTheme ? "475569" : "CBD5E1"}
        className="course-chapter-container"
      >
        <div
          className="line"
          style={{ backgroundColor: darkTheme ? "#334156" : "#E2E8F0" }}
        />
        {chapters.map((chapter, idx) => (
          <ChapterToggle
            key={chapter.internalChapterName || `chapter-${idx}`}
            courseUrl={courseUrl}
            links={links}
            chapters={chapters}
            chapter={chapter}
            index={idx}
            setChapterIndex={setChapterIndex}
            chapterIndex={chapterIndex}
            courseProjectsData={courseProjectsData}
            internalCourseName={internalCourseName}
            isUserClub={isUserClub}
            darkTheme={darkTheme}
          />
        ))}
      </PixelContainer>
      <CourseAICtaBot
        text={`Want to learn more about ${catalogName}?`}
        catalogName={catalogName}
      />
    </ChaptersWrapper>
  );
}
