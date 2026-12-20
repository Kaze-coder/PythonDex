import React, { useState, useEffect, useRef } from "react";
import styled from "styled-components";
import {
  useSelector,
  useDispatch,
  selectModal,
  setModalAction,
} from "../../store/AppStoreContext";
import CourseChapters from "./CourseChapters";
import UserCourseProfile from "./UserCourseProfile";
import CourseProgress from "./CourseProgress";
import CourseBadges from "./CourseBadges";
import CourseCheatSheets from "./CourseCheatSheets";
import CourseCommunity from "./CourseCommunity";
import CourseLandingMobileView from "./CourseLandingMobileView";

const DesktopGrid = styled.div`
  ${({ theme }) => theme.breakpoints.xs} {
    display: none;
  }
  ${({ theme }) => theme.breakpoints.sm} {
    display: none;
  }
  ${({ theme }) => theme.breakpoints.md} {
    display: grid;
  }
  padding: 48px 0px;
  grid-template-columns: minmax(0, 5fr) minmax(0, 1.7fr);
  gap: 32px;
  .right-components {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
`;

const MobileContainer = styled.div`
  ${({ theme }) => theme.breakpoints.xs} {
    display: grid;
  }
  ${({ theme }) => theme.breakpoints.sm} {
    display: grid;
  }
  ${({ theme }) => theme.breakpoints.md} {
    display: none;
  }
`;

const OuterAppWrapper = styled.div`
  margin: 0 auto;
  ${({ theme }) => theme.breakpoints.xs} {
    max-width: 100%;
    margin: 0px 16px;
  }
  ${({ theme }) => theme.breakpoints.md} {
    max-width: 100%;
    margin: 0px 28px;
  }
  ${({ theme }) => theme.breakpoints.lg} {
    margin: 0 auto;
    max-width: 1152px;
  }
`;

export default function CourseChapterAndStatsContainer({
  internalCourseName,
  chapters,
  links,
  courseUrl,
  isUserClub,
  darkTheme,
  community,
  catalogName,
}) {
  const modal = useSelector(selectModal);
  const dispatch = useDispatch();
  const [courseProjectsData] = useState({});
  const wasCertPopupOpenRef = useRef(false);

  wasCertPopupOpenRef.current = modal?.type === "requestCertPopup";

  useEffect(() => {
    return () => {
      if (wasCertPopupOpenRef.current) {
        dispatch(setModalAction({ type: "", status: "hide", properties: {} }));
      }
    };
  }, [internalCourseName, dispatch]);

  return (
    <OuterAppWrapper className="app-container">
      <DesktopGrid>
        <CourseChapters
          links={links}
          courseUrl={courseUrl}
          chapters={chapters}
          courseProjectsData={courseProjectsData}
          internalCourseName={internalCourseName}
          isUserClub={isUserClub}
          darkTheme={darkTheme}
          catalogName={catalogName}
        />
        <div className="right-components">
          <UserCourseProfile darkTheme={darkTheme} />
          <CourseProgress
            internalCourseName={internalCourseName}
            courseProjectsData={courseProjectsData}
            darkTheme={darkTheme}
          />
          <CourseBadges
            internalCourseName={internalCourseName}
            darkTheme={darkTheme}
          />
          <CourseCheatSheets
            darkTheme={darkTheme}
            internalCourseName={internalCourseName}
          />
          <CourseCommunity darkTheme={darkTheme} community={community} />
        </div>
      </DesktopGrid>
      <MobileContainer>
        <CourseLandingMobileView
          chapters={chapters}
          courseProjectsData={courseProjectsData}
          internalCourseName={internalCourseName}
          links={links}
          courseUrl={courseUrl}
          isUserClub={isUserClub}
          darkTheme={darkTheme}
          community={community}
          catalogName={catalogName}
        />
      </MobileContainer>
    </OuterAppWrapper>
  );
}
