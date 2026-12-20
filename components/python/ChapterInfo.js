import React from "react";
import styled from "styled-components";
import ExerciseList from "./ExerciseList";
import CheckpointList from "./CheckpointList";
import FinalProjectList from "./FinalProjectList";
import CertificateTracker from "./CertificateTracker";
import ComingSoon from "./ComingSoon";

const ChapterInfoGrid = styled.div`
  margin-top: 16px;
  display: grid;
  ${({ theme }) => theme.breakpoints.xs} {
    grid-template-columns: 1fr;
    padding: 0px 0px;
  }
  ${({ theme }) => theme.breakpoints.sm} {
    grid-template-columns: 1fr 9.8fr;
    padding: 0px 0px 0px 8px;
  }
`;

export default function ChapterInfo({
  chapter,
  exercises,
  bonusArticle,
  challengePack,
  chapterCompleted,
  type = "null",
  courseProjectsData,
  internalCourseName,
  isUserLoading,
  setCertificateChecked,
  darkTheme,
}) {
  const views = {
    null: (
      <ExerciseList
        chapter={chapter}
        exercises={exercises}
        bonusArticle={bonusArticle}
        challengePack={challengePack}
        chapterCompleted={chapterCompleted}
        isUserLoading={isUserLoading}
        darkTheme={darkTheme}
        courseName={internalCourseName}
      />
    ),
    "checkpoint-project": (
      <CheckpointList
        projectStatus={courseProjectsData?.checkpointProgress}
        darkTheme={darkTheme}
        description={chapter?.chapterDescription}
        internalCourseName={internalCourseName}
      />
    ),
    "final-project": (
      <FinalProjectList
        projectStatus={courseProjectsData?.finalProgress}
        internalCourseName={internalCourseName}
        description={chapter?.chapterDescription}
      />
    ),
    "certificate-tracker": (
      <CertificateTracker
        projectStatus={courseProjectsData}
        setCertificateChecked={setCertificateChecked}
        internalCourseName={internalCourseName}
      />
    ),
    "coming-soon": (
      <ComingSoon
        chapter={chapter}
        darkTheme={darkTheme}
        internalCourseName={internalCourseName}
      />
    ),
    "coming-soon-ai": (
      <ComingSoon
        chapter={chapter}
        darkTheme={darkTheme}
        forAi
        internalCourseName={internalCourseName}
      />
    ),
  };

  return (
    <ChapterInfoGrid>
      <div className="space-filler" />
      {views[type]}
    </ChapterInfoGrid>
  );
}
