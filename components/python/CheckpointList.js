import React from "react";
import styled from "styled-components";
import {
  useSelector,
  useDispatch,
  selectIsGitHubStudent,
  setModalAction,
} from "../../store/AppStoreContext";
import PixelButton from "../ui/PixelButton";
import StatusCard from "../ui/StatusCard";

const CheckpointBox = styled.div`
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

export default function CheckpointList({
  projectStatus,
  darkTheme,
  description,
  internalCourseName,
}) {
  const dispatch = useDispatch();
  const isUserGitHubStudent = useSelector(selectIsGitHubStudent);
  const statusText =
    projectStatus?.reviewed === "needs-edit"
      ? "We reviewed your project and your reviewer has requested some corrections."
      : projectStatus?.reviewed
      ? "Your Checkpoint Project has been submitted!"
      : "You submitted a Checkpoint Project for review!";

  return (
    <CheckpointBox>
      {(projectStatus?.postLink || isUserGitHubStudent) && (
        <StatusCard
          textContent={
            isUserGitHubStudent
              ? "Project reviews by mentors are not currently available for users accessing Club through the GitHub Student Developer Pack, but feel free to follow along with the project instructions."
              : statusText
          }
          type={
            isUserGitHubStudent
              ? "pending"
              : projectStatus?.reviewed === "needs-edit"
              ? "error"
              : projectStatus?.reviewed
              ? "complete"
              : "pending"
          }
        />
      )}
      <p>{description}</p>
      <PixelButton
        variant="blue"
        onClick={() =>
          dispatch(
            setModalAction({
              type: "courseCutscene",
              status: "show",
              properties: {
                courseName: internalCourseName,
                type: "checkpointProject",
              },
            })
          )
        }
      >
        Choose a Project
      </PixelButton>
    </CheckpointBox>
  );
}
