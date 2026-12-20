import React from "react";
import styled from "styled-components";
import Link from "next/link";
import {
  useSelector,
  selectAllCoursesData,
  selectCoursePrerequisites,
  selectCourseTimeToComplete,
  selectCourseHasCertificate,
} from "../../store/AppStoreContext";
import { CourseIcon, PixelTimer } from "../ui/PixelIcons";
import UserAvatarStack, { formatCompactNumber } from "../ui/UserAvatarStack";

const PrereqContainer = styled.div`
  color: #fff;
  fill: #fff;
  font-family: "Mulish", sans-serif;
  font-size: 14px;
  font-style: normal;
  font-weight: 600;
  line-height: 150%;
  display: flex;
  flex-wrap: wrap;
  gap: 28px;
  align-items: center;
  justify-content: center;
  a {
    color: #fff;
    text-decoration: underline;
  }
  dl {
    margin: 0;
    padding: 0;
    display: flex;
    align-items: center;
    gap: 4px;
    white-space: nowrap;
  }
  dl {
    flex-shrink: 0;
  }
  dl:first-child {
    flex-shrink: 1;
    min-width: 0;
  }
  dt {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
    font-weight: 600;
    svg {
      display: block;
    }
  }
  dd {
    margin: 0;
    padding: 0;
    min-width: 0;
  }
  ul {
    margin: 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
  }
  li {
    white-space: nowrap;
  }
  .also-learning-wrapper {
    display: flex;
    flex-direction: row-reverse;
    gap: 8px;
    color: #fff;
  }
  .avatar-count {
    color: #fff;
    white-space: nowrap;
  }
  .avatar-wrapper {
    flex-shrink: 0;
  }
  .avatar-wrapper img {
    outline-color: #94a3b8;
  }
`;

export default function CoursePrereqInfo({ internalCourseName, enrollment = null }) {
  const allCourses = useSelector(selectAllCoursesData);
  const prereqs = useSelector(selectCoursePrerequisites({ courseName: internalCourseName }));
  const timeToComplete = useSelector(
    selectCourseTimeToComplete({ courseName: internalCourseName })
  );
  const hasCertificate = useSelector(
    selectCourseHasCertificate({ courseName: internalCourseName })
  );

  const enrolledCount = enrollment?.enrolledCount ?? enrollment?.enrollmentCount ?? null;
  const hasLatestUsers = (enrollment?.latestUsers?.length || 0) > 2;

  if (!prereqs?.length && !timeToComplete && (enrolledCount ?? 0) <= 0) {
    return null;
  }

  const hasCount = enrolledCount !== null;

  return (
    <PrereqContainer>
      {prereqs?.length > 0 && (
        <dl>
          <dt>
            <CourseIcon color="#fff" width={18} height={19} />
            {prereqs.length > 1 ? "Prerequisites:" : "Prerequisite:"}
          </dt>
          <dd>
            <ul>
              {prereqs.map((courseKey, idx) => (
                <li key={courseKey}>
                  <Link href={`/${courseKey}`}>
                    {allCourses?.[courseKey]?.catalogName || courseKey}
                  </Link>
                  {idx < prereqs.length - 1 && ","}
                </li>
              ))}
            </ul>
          </dd>
        </dl>
      )}
      {hasCertificate && (
        <dl>
          <dt>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="17"
              height="17"
              viewBox="0 0 17 17"
              fill="none"
            >
              <path
                d="M11.667 16.667H5V15H7.5V11.667H5V10H11.667V11.667H9.16699V15H11.667V16.667ZM13.333 1.66699H16.667V8.33301H15V3.33301H13.333V8.33301H15V10H11.667V1.66699H5V10H1.66699V8.33301H3.33301V3.33301H1.66699V8.33301H0V1.66699H3.33301V0H13.333V1.66699Z"
                fill="white"
              />
            </svg>
            Earn a Certificate
          </dt>
        </dl>
      )}
      {timeToComplete > 0 && (
        <dl>
          <dt>
            <PixelTimer color="#fff" width={13} height={14} viewBox="2 2.25 13 13.5" />
            Time to complete:
          </dt>
          <dd>{timeToComplete}h</dd>
        </dl>
      )}
      {hasCount ? (
        hasLatestUsers ? (
          <UserAvatarStack
            users={enrollment.latestUsers}
            count={enrolledCount ?? 0}
            label="learners"
            size={22}
          />
        ) : enrolledCount !== null && (enrolledCount ?? 0) > 0 ? (
          <>+{formatCompactNumber(enrolledCount)} learners</>
        ) : null
      ) : null}
    </PrereqContainer>
  );
}
