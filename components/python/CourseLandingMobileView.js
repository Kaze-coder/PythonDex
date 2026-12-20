import React, { useState } from "react";
import styled from "styled-components";
import CourseTabNavigation from "./CourseTabNavigation";
import CourseChapters from "./CourseChapters";
import UserCourseProfile from "./UserCourseProfile";
import CourseProgress from "./CourseProgress";
import CourseBadges from "./CourseBadges";
import CourseCheatSheets from "./CourseCheatSheets";
import CourseCommunity from "./CourseCommunity";

const MobileViewWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  .tab-components {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
`;

export default function CourseLandingMobileView({
  chapters,
  courseProjectsData,
  internalCourseName,
  links,
  courseUrl,
  isUserClub,
  darkTheme,
  community,
  catalogName,
}) {
  const [selectedTab, setSelectedTab] = useState("chapters");

  const tabs = {
    chapters: {
      component: (
        <CourseChapters
          chapters={chapters}
          courseProjectsData={courseProjectsData}
          internalCourseName={internalCourseName}
          courseUrl={courseUrl}
          links={links}
          isUserClub={isUserClub}
          darkTheme={darkTheme}
          catalogName={catalogName}
        />
      ),
      displayName: "Chapters",
      internalName: "chapters",
    },
    progress: {
      component: (
        <>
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
        </>
      ),
      displayName: "Progress",
      internalName: "progress",
    },
    resources: {
      component: (
        <>
          <CourseCheatSheets
            internalCourseName={internalCourseName}
            darkTheme={darkTheme}
          />
          <CourseCommunity darkTheme={darkTheme} community={community} />
        </>
      ),
      displayName: "Resources",
      internalName: "resources",
    },
  };

  return (
    <MobileViewWrapper>
      <CourseTabNavigation
        tabs={tabs}
        selectedTab={selectedTab}
        setSelectedTab={setSelectedTab}
      />
      <div className="tab-components">{tabs[selectedTab].component}</div>
    </MobileViewWrapper>
  );
}
