import React from "react";
import styled from "styled-components";
import Link from "next/link";
import {
  useSelector,
  selectIsSignedIn,
  selectUserCurrentCourseBadges,
} from "../../store/AppStoreContext";
import { CHEAT_SHEETS } from "../../data/pythonCourseData";
import PixelContainer from "../ui/PixelContainer";

const CheatSheetsCard = styled(PixelContainer)`
  display: flex;
  flex-direction: column;
  padding: 24px;
  p {
    margin: 0px;
  }
  .title-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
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
    .badge-count {
      color: ${({ theme }) =>
        theme.mode === "dark"
          ? theme.colors.palette.grey["400"]
          : theme.colors.palette.grey["500"]};
      text-align: center;
      font-family: "Mulish", sans-serif;
      font-size: 12px;
      font-style: normal;
      font-weight: 700;
      line-height: 150%;
    }
  }
  .description {
    margin-top: 4px;
    color: ${({ theme }) =>
      theme.mode === "dark"
        ? theme.colors.palette.grey["400"]
        : theme.colors.palette.grey["500"]};
    font-family: "Mulish", sans-serif;
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 150%;
  }
  .cs-list {
    margin-top: 16px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    .item {
      display: flex;
      align-items: center;
      gap: 18px;
      p {
        color: #94a3b8;
        font-family: "Mulish", sans-serif;
        font-size: 16px;
        font-style: normal;
        font-weight: 500;
        line-height: 150%;
      }
      .unlocked {
        color: ${({ theme }) =>
          theme.mode === "dark"
            ? theme.colors.palette.grey["50"]
            : theme.colors.palette.grey["950"]};
        font-weight: 700;
        transition: 0.2s;
        display: flex;
        align-items: center;
        gap: 12px;
        :hover {
          color: ${({ theme }) =>
            theme.mode === "dark"
              ? theme.colors.palette.blue["400"]
              : theme.colors.palette.grey["700"]};
          text-decoration: underline;
          text-decoration-thickness: 1px;
          svg {
            path {
              fill: #2cbaff;
            }
          }
        }
      }
    }
  }
`;

const COURSE_DESCRIPTIONS = {
  python: "Unlock printables with Python functions and concepts.",
  javascript: "Unlock printables with JavaScript functions and concepts.",
  "command-line": "Unlock various terminal commands and their uses.",
  cpp: "Unlock printables with C++ functions and concepts",
  java: "Unlock printables with Java functions and concepts",
  html: "Unlock printables with HTML concepts",
  css: "Unlock printables with CSS properties and concepts.",
  "git-github": "Unlock printables with Git & GitHub commands and concepts.",
  numpy: "Unlock printables with NumPy functions and concepts.",
  matplotlib: "Unlock printables with Matplotlib functions and concepts.",
};

export default function CourseCheatSheets({ darkTheme, internalCourseName }) {
  const isSignedIn = useSelector(selectIsSignedIn);
  const earnedBadges = useSelector(
    selectUserCurrentCourseBadges({ courseName: internalCourseName })
  );
  const sheets = CHEAT_SHEETS[internalCourseName];

  if (!earnedBadges || !sheets) return null;

  const unlockedCount = sheets.filter((s) =>
    earnedBadges.includes(s.badge)
  ).length;

  return (
    <CheatSheetsCard borderColor={darkTheme ? "475569" : "CBD5E1"}>
      {" "}
      <div className="title-container">
        <p className="crouse-title">Cheat Sheets</p>
        <p className="badge-count">
          {isSignedIn ? unlockedCount : "0"} / {sheets.length}
        </p>
      </div>
      <p className="description">{COURSE_DESCRIPTIONS[internalCourseName]}</p>
      <div className="cs-list">
        {sheets.map((sheet) => {
          const isUnlocked = isSignedIn && earnedBadges.includes(sheet.badge);
          return (
            <div key={sheet.name} className="item">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M6 2H26V4H6V2ZM6 28V4H4V28H6ZM26 28V30H6V28H26ZM26 28V4H28V28H26Z"
                  fill="#020617"
                />
                <rect
                  x="6"
                  y="4"
                  width="20"
                  height="24"
                  fill={isUnlocked ? "#DDD6FE" : "#d0dff4"}
                />
                <rect
                  x="6"
                  y="26"
                  width="20"
                  height="2"
                  fill={isUnlocked ? "#A78BFA" : "#93a2b7"}
                />
                <rect
                  x="24"
                  y="4"
                  width="2"
                  height="24"
                  fill={isUnlocked ? "#A78BFA" : "#93a2b7"}
                />
                <rect
                  x="10"
                  y="8"
                  width="12"
                  height="2"
                  fill={isUnlocked ? "#6D28D9" : "#435267"}
                />
                <rect
                  x="10"
                  y="12"
                  width="12"
                  height="2"
                  fill={isUnlocked ? "#6D28D9" : "#435267"}
                />
                <rect
                  x="10"
                  y="16"
                  width="8"
                  height="2"
                  fill={isUnlocked ? "#6D28D9" : "#435267"}
                />
              </svg>
              {isUnlocked ? (
                <Link
                  href={sheet.link}
                  target="_blank"
                  style={{ all: "unset" }}
                >
                  <p className="unlocked nes-pointer">
                    {sheet.name}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 18 18"
                      fill="none"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M15.75 8.25V3.75V2.25H14.25H9.75V3.75H12.75V5.25H11.25V6.75H9.75V8.25H8.25V9.75H6.75V11.25H8.25V9.75H9.75V8.25H11.25V6.75H12.75V5.25H14.25V8.25H15.75ZM8.25 3.75H3.75H2.25V5.25V14.25V15.75H3.75H12.75H14.25V14.25V9.75H12.75V14.25H3.75V5.25H8.25V3.75Z"
                        fill="white"
                      />
                    </svg>
                  </p>
                </Link>
              ) : (
                <p>{sheet.unlocks}</p>
              )}
            </div>
          );
        })}
      </div>
    </CheatSheetsCard>
  );
}
