import React from "react";
import styled from "styled-components";
import Skeleton from "../ui/Skeleton";
import IndividualExercise from "./IndividualExercise";

const ListBox = styled.div`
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
    ${({ theme }) => theme.breakpoints.xs} {
      gap: 16px;
    }
    ${({ theme }) => theme.breakpoints.sm} {
      gap: 12px;
    }
  }
`;

export default function ExerciseList({
  exercises,
  bonusArticle,
  challengePack,
  courseName,
  chapterCompleted,
  chapter = null,
  isUserLoading = false,
  darkTheme,
}) {
  return (
    <ListBox>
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
        {exercises &&
          exercises.map((ex, idx) => (
            <IndividualExercise
              key={ex.internalName}
              exerciseIndexName={`Exercise ${ex.displayIndex}`}
              displayName={ex.displayName}
              exerciseStatus={ex.status}
              exercise={ex}
              index={idx}
              isUserLoading={isUserLoading}
              darkTheme={darkTheme}
              courseName={courseName}
            />
          ))}
        {bonusArticle &&
          bonusArticle.map((article, idx) => (
            <IndividualExercise
              key={article?.internalName || `bonus-${idx}`}
              isBonusArticle
              exerciseIndexName="Bonus Article"
              displayName={
                chapterCompleted
                  ? article?.description
                  : "Complete chapter to unlock"
              }
              index={1}
              chapterCompleted={chapterCompleted}
              forSideQuest={article}
              isUserLoading={isUserLoading}
              darkTheme={darkTheme}
              courseName={courseName}
            />
          ))}
        {challengePack && (
          <IndividualExercise
            key={`pack-${challengePack.internalName || "pack"}`}
            isChallengePack
            exerciseIndexName="Challenge Pack"
            displayName={
              chapterCompleted
                ? challengePack?.description
                : "Complete chapter to unlock"
            }
            index={1}
            forSideQuest={challengePack}
            chapterCompleted={chapterCompleted}
            isUserLoading={isUserLoading}
            darkTheme={darkTheme}
            courseName={courseName}
          />
        )}
      </div>
    </ListBox>
  );
}
