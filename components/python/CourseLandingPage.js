import React from "react";
import {
  useSelector,
  selectColorMode,
  selectCourseData,
  selectIsClub,
} from "../../store/AppStoreContext";
import { PARALLAX_BANNERS } from "../../data/pythonCourseData";
import ParallaxCourseBanner from "./ParallaxCourseBanner";
import CourseChapterAndStatsContainer from "./CourseChapterAndStatsContainer";
import CoursesProjectPreview from "./CoursesProjectPreview";

export default function CourseLandingPage({
  internalCourseName = "python",
  bannerWidth = 800,
  enrollment,
}) {
  const darkTheme = (useSelector(selectColorMode) || "dark") === "dark";
  const { catalogName, tags, description, chapters, links, courseUrl, community } =
    useSelector(selectCourseData(internalCourseName));
  const isUserClub = useSelector(selectIsClub);

  return (
    <div style={{ backgroundColor: darkTheme ? "#020617" : "#FFFFFF" }}>
      <ParallaxCourseBanner
        courseDescription={description}
        courseName={catalogName}
        internalCourseName={internalCourseName}
        tags={tags}
        bannerProps={PARALLAX_BANNERS[internalCourseName]}
        bannerWidth={bannerWidth}
        enrollment={enrollment}
      />
      <CourseChapterAndStatsContainer
        courseUrl={courseUrl}
        links={links}
        internalCourseName={internalCourseName}
        chapters={chapters}
        isUserClub={isUserClub}
        darkTheme={darkTheme}
        community={community}
        catalogName={catalogName}
      />
      <CoursesProjectPreview darkTheme={darkTheme} internalCourseName={internalCourseName} />
    </div>
  );
}
