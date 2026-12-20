import React from "react";
import styled from "styled-components";
import Skeleton from "../ui/Skeleton";
import ExerciseStatusButton from "./ExerciseStatusButton";
import BonusAndChallengeBtn from "./BonusAndChallengeBtn";
import ChallengePackBtn from "./ChallengePackBtn";

const ExerciseRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  p {
    margin: 0px;
    font-family: "Mulish", sans-serif;
  }
  .text-container {
    flex: 1;
    ${({ theme }) => theme.breakpoints.xs} {
      display: inline-block;
    }
    ${({ theme }) => theme.breakpoints.sm} {
      display: flex;
      align-items: center;
    }
  }
  .exercise-number {
    width: 140px;
    flex-shrink: 0;
    p {
      color: ${({ theme }) =>
        theme.mode === "dark"
          ? theme.colors.palette.grey["300"]
          : theme.colors.palette.grey["600"]};
      font-size: 16px;
      font-style: normal;
      font-weight: 500;
      line-height: 150%;
    }
  }
  .exercise-name {
    ${({ theme }) => theme.breakpoints.xs} {
      width: auto;
    }
    ${({ theme }) => theme.breakpoints.sm} {
      width: 50%;
    }
    p {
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
    .exercise-loader {
      ${({ theme }) => theme.breakpoints.xs} {
        width: 90%;
      }
      ${({ theme }) => theme.breakpoints.sm} {
        width: 230px;
      }
    }
  }
  .add-margin {
    margin-left: 16px;
    ${({ theme }) => theme.breakpoints.xs} {
      margin-left: 0px;
    }
    ${({ theme }) => theme.breakpoints.sm} {
      margin-left: 16px;
    }
  }
  button {
    width: 130px;
    height: fit-content;
    flex-shrink: 0;
    ${({ theme }) => theme.breakpoints.xs} {
      width: 100px;
    }
    ${({ theme }) => theme.breakpoints.sm} {
      width: 130px;
    }
  }
`;

export default function IndividualExercise({
  index,
  exerciseIndexName,
  displayName,
  exerciseStatus = null,
  exercise = null,
  isBonusArticle = false,
  isChallengePack = false,
  chapterCompleted = false,
  forSideQuest = null,
  isUserLoading = false,
  darkTheme,
  courseName = "",
}) {
  return (
    <ExerciseRow>
      <div className="text-container">
        <div className="exercise-number">
          <p>
            {isUserLoading ? (
              <Skeleton
                baseColor={darkTheme ? "#334155" : "#E2E8F0"}
                highlightColor={darkTheme ? "#475569" : "#F1F5F9"}
                borderRadius={8}
                height={18}
              />
            ) : (
              exerciseIndexName
            )}
          </p>
        </div>
        <div className="exercise-name add-margin">
          <p>
            {isUserLoading ? (
              <Skeleton
                baseColor={darkTheme ? "#334155" : "#E2E8F0"}
                highlightColor={darkTheme ? "#475569" : "#F1F5F9"}
                borderRadius={8}
                height={18}
                className="exercise-loader"
              />
            ) : (
              displayName
            )}
          </p>
        </div>
      </div>
      {!forSideQuest && (
        <ExerciseStatusButton
          exercise={exercise}
          exerciseStatus={exerciseStatus}
          isUserLoading={isUserLoading}
          darkTheme={darkTheme}
        />
      )}
      {isBonusArticle && (
        <BonusAndChallengeBtn
          courseName={courseName}
          isBonusArticle={isBonusArticle}
          chapterCompleted={chapterCompleted}
          isUserLoading={isUserLoading}
          forSideQuest={forSideQuest}
          darkTheme={darkTheme}
        />
      )}
      {isChallengePack && (
        <ChallengePackBtn
          chapterCompleted={chapterCompleted}
          isUserLoading={isUserLoading}
          forSideQuest={forSideQuest}
          darkTheme={darkTheme}
          courseName={courseName}
        />
      )}
    </ExerciseRow>
  );
}
