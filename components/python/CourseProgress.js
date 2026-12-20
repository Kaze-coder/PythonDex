import React from "react";
import styled from "styled-components";
import {
  useSelector,
  selectNumProjectsToComplete,
  selectCourseTotalExercises,
  selectIndividualCourseCompleted,
  selectCourseTotalXp,
  selectCourseXpEarned,
} from "../../store/AppStoreContext";
import PixelContainer from "../ui/PixelContainer";
import { CertBlueIcon } from "../ui/PixelIcons";
import CourseIndividualProgress from "./CourseIndividualProgress";

const ProgressCard = styled(PixelContainer)`
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  p {
    margin: 0px;
  }
  .title-container {
    .crouse-title {
      color: ${({ theme }) =>
        theme.mode === "dark"
          ? theme.colors.palette.grey["50"]
          : theme.colors.palette.grey["950"]};
      font-family: "Mulish", sans-serif;
      font-size: 18px;
      font-style: normal;
      font-weight: 700;
      line-height: 150%;
    }
  }
`;

const ICONS = {
  book: <CertBlueIcon />,
  art: (
    <svg xmlns="http://www.w3.org/2000/svg" width="33" height="33" viewBox="0 0 33 33" fill="none">
      <rect x="4.5" y="4.5" width="24" height="2" fill="#020617" />
      <rect x="4.5" y="26.5" width="24" height="2" fill="#020617" />
      <rect x="2.5" y="6.5" width="2" height="20" fill="#020617" />
      <rect x="28.5" y="6.5" width="2" height="20" fill="#020617" />
      <rect x="4.5" y="6.5" width="24" height="18" fill="#14ADFF" />
      <rect x="20.5" y="16.5" width="4" height="8" fill="#A3E635" />
      <rect x="18.5" y="16.5" width="2" height="8" fill="#A3E635" />
      <rect x="16.5" y="18.5" width="2" height="6" fill="#A3E635" />
      <rect x="4.5" y="20.5" width="4" height="4" fill="#A3E635" />
      <rect x="6.5" y="20.5" width="6" height="4" fill="#A3E635" />
      <rect x="8.5" y="20.5" width="2" height="2" fill="#A3E635" />
      <rect width="4" height="4" transform="matrix(-1 0 0 1 16.5 20.5)" fill="#A3E635" />
      <rect x="24.5" y="18.5" width="4" height="6" fill="#A3E635" />
      <rect x="4.5" y="20.5" width="2" height="2" fill="#84CC16" />
      <rect x="10.5" y="10.5" width="4" height="4" fill="#FDE047" />
      <rect x="20.5" y="16.5" width="2" height="2" fill="#BEF264" />
      <rect x="22.5" y="16.5" width="2" height="2" fill="#BEF264" />
      <rect x="16.5" y="18.5" width="2" height="2" fill="#BEF264" />
      <rect x="26.5" y="18.5" width="2" height="2" fill="#BEF264" />
      <rect x="18.5" y="16.5" width="2" height="2" fill="#BEF264" />
      <rect x="14.5" y="18.5" width="2" height="2" fill="#BEF264" />
      <rect x="6.5" y="20.5" width="8" height="2" fill="#BEF264" />
      <rect x="22.5" y="10.5" width="4" height="2" fill="white" />
      <rect x="6.5" y="14.5" width="2" height="2" fill="white" />
      <rect x="26.5" y="8.5" width="2" height="2" fill="white" />
      <rect x="20.5" y="12.5" width="6" height="2" fill="white" />
      <rect x="4.5" y="6.5" width="2" height="20" fill="#EAB308" />
      <rect x="4.5" y="6.5" width="24" height="2" fill="#EAB308" />
      <rect x="4.5" y="24.5" width="24" height="2" fill="#EAB308" />
      <rect x="26.5" y="6.5" width="2" height="20" fill="#EAB308" />
    </svg>
  ),
  star: (
    <svg xmlns="http://www.w3.org/2000/svg" width="33" height="33" viewBox="0 0 33 33" fill="none">
      <g clipPath="url(#clip0_793_79456)">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M14.5 0.5H18.5V2.5H14.5V0.5ZM12.5 6.5V2.5H14.5V6.5H12.5ZM10.5 10.5V6.5H12.5V10.5H10.5ZM6.5 12.5V10.5H10.5V12.5H6.5ZM2.5 14.5V12.5H6.5V14.5H2.5ZM2.5 18.5H0.5V14.5H2.5V18.5ZM6.5 20.5H2.5V18.5H6.5V20.5ZM10.5 22.5H6.5V20.5H10.5V22.5ZM12.5 26.5H10.5V22.5H12.5V26.5ZM14.5 30.5V26.5H12.5V30.5H14.5ZM18.5 30.5V32.5H14.5V30.5H18.5ZM20.5 26.5V30.5H18.5V26.5H20.5ZM22.5 22.5V26.5H20.5V22.5H22.5ZM26.5 20.5V22.5H22.5V20.5H26.5ZM30.5 18.5V20.5H26.5V18.5H30.5ZM30.5 14.5H32.5V18.5H30.5V14.5ZM26.5 12.5H30.5V14.5H26.5V12.5ZM22.5 10.5H26.5V12.5H22.5V10.5ZM20.5 6.5H22.5V10.5H20.5V6.5ZM20.5 6.5V2.5H18.5V6.5H20.5Z"
          fill="#020617"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M14.5 2.5H18.5V6.5H20.5V10.5H22.5V12.5H26.5V14.5H30.5V18.5H26.5V20.5H22.5V22.5H20.5V26.5H18.5V30.5H14.5V26.5H12.5V22.5H10.5V20.5H6.5V18.5H2.5V14.5H6.5V12.5H10.5V10.5H12.5V6.5H14.5V2.5Z"
          fill="#EAB308"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M18.5 2.5H16.5V16.5H18.5H20.5H22.5H26.5V12.5H22.5V10.5H20.5V6.5H18.5V2.5Z"
          fill="#FDE047"
        />
        <rect x="26.5" y="14.5" width="4" height="2" fill="#FDE047" />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M18.5 2.5H16.5V6.5H18.5V10.5H20.5V12.5H22.5V14.5H26.5V16.5H30.5V14.5H26.5V12.5H22.5V10.5H20.5V6.5H18.5V2.5Z"
          fill="white"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M2.5 16.5H14.5H16.5V30.5H14.5V26.5H12.5V22.5H10.5V20.5H6.5V18.5H2.5V16.5Z"
          fill="#CA8A04"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M16.5 16.5H2.5V18.5H6.5V20.5H10.5V22.5H12.5V26.5H14.5V30.5H16.5V26.5V22.5V20.5V18.5V16.5Z"
          fill="#CA8A04"
        />
      </g>
      <defs>
        <clipPath id="clip0_793_79456">
          <rect width="32" height="32" fill="white" transform="translate(0.5 0.5)" />
        </clipPath>
      </defs>
    </svg>
  ),
};

export default function CourseProgress({
  internalCourseName,
  courseProjectsData,
  darkTheme,
}) {
  const numProjects = useSelector(
    selectNumProjectsToComplete({ courseName: internalCourseName })
  );
  const totalExercises = useSelector(
    selectCourseTotalExercises({ courseName: internalCourseName })
  );
  const completedExercises = useSelector(
    selectIndividualCourseCompleted({ courseName: internalCourseName })
  );
  const totalXp = useSelector(
    selectCourseTotalXp({ courseName: internalCourseName })
  );
  const earnedXp = useSelector(
    selectCourseXpEarned({ courseName: internalCourseName })
  );

  let completedProjects = 0;
  if (courseProjectsData?.checkpointProgress?.reviewed === true) {
    completedProjects += 1;
  }
  if (courseProjectsData?.finalProgress?.reviewed === true) {
    completedProjects += 1;
  }

  return (
    <ProgressCard borderColor={darkTheme ? "475569" : "CBD5E1"}>
      <div className="title-container">
        <p className="crouse-title">Course Progress</p>
      </div>
      <CourseIndividualProgress
        svg={ICONS.book}
        title="Exercises"
        num1={completedExercises > totalExercises ? totalExercises : completedExercises || 0}
        num2={totalExercises}
        darkTheme={darkTheme}
      />
      {numProjects != 0 && (
        <CourseIndividualProgress
          svg={ICONS.art}
          title="Projects Completed"
          num1={completedProjects}
          num2={numProjects}
          darkTheme={darkTheme}
        />
      )}
      <CourseIndividualProgress
        svg={ICONS.star}
        title="XP Earned"
        num1={earnedXp > totalXp ? totalXp : earnedXp || 0}
        num2={totalXp}
        darkTheme={darkTheme}
      />
    </ProgressCard>
  );
}
