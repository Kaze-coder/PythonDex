import React, { useState, useEffect } from "react";
import styled from "styled-components";
import Link from "next/link";
import {
  useSelector,
  selectIsSignedIn,
  selectCourseUrl,
  selectIsGitHubStudent,
  selectCourseTotalXp,
  selectCourseXpEarned,
} from "../../store/AppStoreContext";
import PixelButton from "../ui/PixelButton";
import StatusCard from "../ui/StatusCard";

const FinalProjectBox = styled.div`
  padding: 24px;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? theme.colors.palette.grey["900"]
      : theme.colors.palette.grey["50"]};
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  p {
    margin: 0px;
    color: ${({ theme }) =>
      theme.mode === "dark"
        ? theme.colors.palette.grey["50"]
        : theme.colors.palette.grey["950"]};
    font-family: "Mulish", sans-serif;
    font-size: 16px;
    font-weight: 500;
  }
  button {
    width: fit-content;
  }
`;

export default function FinalProjectList({
  projectStatus,
  internalCourseName,
  description,
}) {
  const [unlocked, setUnlocked] = useState(false);
  const isSignedIn = useSelector(selectIsSignedIn);
  const courseUrl = useSelector(selectCourseUrl(internalCourseName));
  const isUserGitHubStudent = useSelector(selectIsGitHubStudent);
  const totalXp = useSelector(selectCourseTotalXp({ courseName: internalCourseName }));
  const earnedXp = useSelector(selectCourseXpEarned({ courseName: internalCourseName }));

  useEffect(() => {
    if (isSignedIn && earnedXp >= totalXp && totalXp > 0) {
      setUnlocked(true);
    }
  }, [isSignedIn, totalXp, earnedXp]);

  const statusText =
    projectStatus?.reviewed === "needs-edit"
      ? "We reviewed your project and your reviewer has requested some corrections."
      : projectStatus?.postLink
      ? "Your Final Project has been submitted!"
      : "You submitted a Final Project for review!";

  return (
    <FinalProjectBox>
      {!unlocked && (
        <StatusCard
          textContent="Complete all exercises to unlock the Final Project"
          type="incomplete"
        />
      )}
      {((unlocked && projectStatus?.postLink) || isUserGitHubStudent) && (
        <StatusCard
          textContent={
            isUserGitHubStudent
              ? "Project reviews by mentors are not currently available for users accessing Club through the GitHub Student Developer Pack, but feel free to follow along with the project instructions."
              : statusText
          }
          type={
            isUserGitHubStudent
              ? "pending"
              : projectStatus?.postLink
              ? "complete"
              : "pending"
          }
        />
      )}
      <p>{description}</p>
      <PixelButton variant="blue" disabled={!unlocked}>
        <Link href={`${courseUrl}/final-project`}>Final Project</Link>
      </PixelButton>
    </FinalProjectBox>
  );
}
