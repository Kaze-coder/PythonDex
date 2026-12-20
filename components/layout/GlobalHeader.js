import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import styled from "styled-components";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  useSelector,
  useDispatch,
  selectColorMode,
  selectIsClub,
  selectIsSignedIn,
  selectUserPhotoURL,
  selectUserName,
  toggleDarkModeAction,
  logoutAction,
} from "../../store/AppStoreContext";
import { NAV_COURSES } from "../../data/pythonCourseData";
import useOnClickOutside from "../../hooks/useOnClickOutside";
import { useTooltip } from "../ui/GlobalTooltipProvider";
import PixelButton from "../ui/PixelButton";
import PixelBoxContainer from "../ui/PixelBoxContainer";
import OuterAppContainer from "../ui/OuterAppContainer";
import SearchToggle from "../ui/SearchToggle";
import NotificationToggle from "../ui/NotificationToggle";
import { FlagIcon } from "../ui/PixelIcons";
import Logo from "./Logo";
import MobileNav from "./MobileNav";

const DesktopHeaderStyled = styled.div`
  position: fixed;
  top: var(--butter-bar-height, 0px);
  left: 0;
  right: 0;
  z-index: 9;
  height: 62px;
  border-bottom: 2px solid ${({ theme }) => theme.colors.border.grey.light};
  display: flex;
  justify-content: center;
  background-color: ${({ theme }) => theme.colors.background.grey.primary};

  ${({ theme }) => theme.breakpoints.xs} {
    display: none;
  }

  ${({ theme }) => theme.breakpoints.sm} {
    display: none;
    padding: 0px 24px;
  }

  ${({ theme }) => theme.breakpoints.md} {
    display: flex;
    padding: 0px 24px;
  }

  .inner-header-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${({ learningEnv }) => (learningEnv === "lumi" ? "16px" : "20px")};
    width: ${({ learningEnv }) => (learningEnv === "general" ? "1160px" : "100vw")};
    max-width: ${({ learningEnv }) => (learningEnv === "general" ? "1210px" : "100%")};
  }
`;

const MobileHeaderStyled = styled.div`
  position: fixed;
  top: var(--butter-bar-height, 0px);
  left: 0;
  right: 0;
  z-index: 9;
  height: 62px;
  border-bottom: 2px solid ${({ theme }) => theme.colors.border.grey.light};
  display: flex;
  justify-content: center;
  background-color: ${({ theme }) => theme.colors.background.grey.primary};

  ${({ theme }) => theme.breakpoints.xs} {
    display: flex;
    padding: 0px 0px;
  }

  ${({ theme }) => theme.breakpoints.sm} {
    display: flex;
    padding: 0px 16px;
  }

  ${({ theme }) => theme.breakpoints.md} {
    display: none;
  }

  .inner-header-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 0rem 0.5rem;
  }
`;

const LinkTabStyled = styled.div`
  font-family: "Mulish", sans-serif;
  height: 100%;
  display: flex;
  align-items: center;
  transition: 0.2s;
  border-bottom: 2px solid transparent;

  &.current-path {
    border-bottom: 2px solid #14adff;
  }

  button {
    border: none;
    outline: none;
    padding: 0px;
    margin: 0px;
    background: none;
    color: ${({ theme }) =>
      theme.mode === "dark" ? "rgba(255, 255, 255, 0.87)" : "black"};
    font-weight: 700;
    padding: 8px 12px;
    border-radius: 4px;
  }

  :hover {
    button {
      background: ${({ theme }) => theme.colors.backgroundHighlight};
      color: ${({ theme }) => theme.colors.highlightBlue};
    }
  }
`;

function LinkTab({
  tabName,
  link = "",
  func,
  showOnLogout = true,
  showOnLogin = true,
}) {
  const router = useRouter();
  const isCurrent = router.pathname.includes(tabName.toLowerCase());
  if (!(showOnLogout && showOnLogin)) return null;

  return (
    <LinkTabStyled className={isCurrent ? "current-path" : ""}>
      {func === undefined ? (
        <Link href={link}>
          <button>{tabName}</button>
        </Link>
      ) : (
        <button onClick={() => func()}>{tabName}</button>
      )}
    </LinkTabStyled>
  );
}

const DropdownTabStyled = styled.div`
  font-family: "Mulish", sans-serif;
  height: 100%;
  display: flex;
  align-items: center;
  transition: 0.2s;
  border-bottom: 2px solid transparent;
  position: relative;

  a {
    text-decoration: none;
  }

  button {
    border: none;
    outline: none;
    padding: 0px;
    margin: 0px;
    background: none;
    color: ${({ theme }) =>
      theme.mode === "dark" ? "rgba(255, 255, 255, 0.87)" : "black"};
    font-weight: 700;
    padding: 8px 12px;
    border-radius: 4px;
    display: flex;
    gap: 8px;
    z-index: 12;
    position: relative;

    .arrow-to-rotate {
      transition: 0.4s;
      line-height: 1.3;

      svg {
        path {
          fill: ${({ theme }) =>
            theme.mode === "dark" ? "#CBD5E1" : "#64748B"};
        }
      }
    }

    .hover-gap-filler {
      position: absolute;
      top: 30%;
      right: -20%;
      height: 50px;
    }
  }

  :hover {
    button {
      background: ${({ theme }) => theme.colors.backgroundHighlight};
      color: ${({ theme }) => theme.colors.highlightBlue};

      .arrow-to-rotate {
        transform: rotate(180deg);

        svg {
          path {
            fill: ${({ theme }) => theme.colors.highlightBlue};
          }
        }
      }
    }
  }

  &.tab-current-path {
    border-bottom: 2px solid #14adff;
  }
`;

function DropdownTab({
  tabName,
  DropDownComponent,
  hoverGapWidth = 10,
  currentPath,
  defaultTabLink,
}) {
  const [hovered, setHovered] = useState(false);
  const [open, setOpen] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (hovered) {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      setOpen(true);
    } else {
      timerRef.current = setTimeout(() => {
        setOpen(false);
        timerRef.current = null;
      }, 300);
    }
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [hovered]);

  const btn = (
    <button className="nes-pointer">
      {tabName}
      <span className="arrow-to-rotate">
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M5.83317 6.6665H4.1665V8.33317H5.83317V9.99984H7.49984V11.6665H9.1665V13.3332H10.8332V11.6665H12.4998V9.99984H14.1665V8.33317H15.8332V6.6665H14.1665V8.33317H12.4998V9.99984H10.8332V11.6665H9.1665V9.99984H7.49984V8.33317H5.83317V6.6665Z"
            fill="#64748B"
          />
        </svg>
      </span>
      {open && <div className="hover-gap-filler" style={{ width: hoverGapWidth }} />}
    </button>
  );

  return (
    <DropdownTabStyled
      className={currentPath ? "tab-current-path" : ""}
      onMouseEnter={() => {
        if (!timerRef.current) setHovered(true);
      }}
      onMouseLeave={() => setHovered(false)}
      style={{ position: tabName === "Learn" ? "static" : "relative" }}
    >
      {defaultTabLink ? <Link href={defaultTabLink}>{btn}</Link> : btn}
      {open && (
        <div
          style={{
            animation: hovered ? "fadeIn 0.3s ease-in-out" : "fadeOut 0.3s ease-in-out",
            zIndex: -1,
          }}
        >
          {DropDownComponent}
        </div>
      )}
    </DropdownTabStyled>
  );
}

const PracticeDropDownStyled = styled.div`
  position: absolute;
  top: calc(6px + 100%);
  left: 50%;
  transform: translate(-50%, 0%);
  animation: fadein 0.3s ease-in-out;
  animation-fill-mode: forwards;
  color: ${({ theme }) =>
    theme.mode === "dark" ? "rgba(255, 255, 255, 0.87)" : "black"};

  p {
    margin: 0px;
  }

  .profile-dropdown {
    width: 225px;
    height: fit-content;
    background-color: ${({ theme }) => theme.colors.background.grey.primary};
    font-family: "Mulish", sans-serif;
    padding: 0.75rem;
    display: flex;
    flex-direction: column;
    gap: 8px;

    .dropdown-item {
      transition: 0.2s;
      background-color: transparent;
      padding: 8px 12px;
      display: flex;
      border-radius: 4px;

      p {
        font-weight: 600;
        font-feature-settings:
          "liga" off,
          "clig" off;
      }

      :hover {
        background: ${({ theme }) => theme.colors.backgroundHighlight};
        color: ${({ theme }) => theme.colors.highlightBlue};
      }
    }

    .current-path {
      background: ${({ theme }) => theme.colors.backgroundHighlight};
      color: ${({ theme }) => theme.colors.highlightBlue};
    }
  }

  @keyframes fadein {
    0% {
      margin-top: 1rem;
      opacity: 0;
    }
    100% {
      margin-top: 0rem;
      opacity: 1;
    }
  }

  a {
    all: unset;
  }
`;

function PracticeDropDown({ practiceLinks }) {
  const router = useRouter();
  const colorMode = useSelector(selectColorMode) || "dark";

  return (
    <PracticeDropDownStyled>
      <PixelBoxContainer
        className="profile-dropdown"
        borderColor={colorMode === "dark" ? "475569" : "CBD5E1"}
      >
        {practiceLinks.map((item) => (
          <Link href={item.link} key={item.link}>
            <div
              className={`dropdown-item nes-pointer ${
                router.pathname.includes(item.link) ? "current-path" : ""
              }`}
            >
              <p>{item.displayName}</p>
            </div>
          </Link>
        ))}
      </PixelBoxContainer>
    </PracticeDropDownStyled>
  );
}

const CommunityDropDownStyled = styled.div`
  position: absolute;
  top: calc(6px + 100%);
  left: 50%;
  transform: translate(-50%, 0%);
  animation: fadein 0.3s ease-in-out;
  animation-fill-mode: forwards;
  color: ${({ theme }) =>
    theme.mode === "dark" ? "rgba(255, 255, 255, 0.87)" : "black"};

  p {
    margin: 0px;
  }

  .profile-dropdown {
    width: 225px;
    height: fit-content;
    background-color: ${({ theme }) => theme.colors.background.grey.primary};
    font-family: "Mulish", sans-serif;
    padding: 0.75rem;
    display: flex;
    flex-direction: column;
    gap: 8px;

    .dropdown-item {
      transition: 0.2s;
      background-color: transparent;
      padding: 8px 12px;
      display: flex;
      border-radius: 4px;

      p {
        font-weight: 600;
        font-feature-settings:
          "liga" off,
          "clig" off;
      }

      :hover {
        background: ${({ theme }) => theme.colors.backgroundHighlight};
        color: ${({ theme }) => theme.colors.highlightBlue};
      }
    }

    .current-path {
      background: ${({ theme }) => theme.colors.backgroundHighlight};
      color: ${({ theme }) => theme.colors.highlightBlue};
    }
  }

  @keyframes fadein {
    0% {
      margin-top: 1rem;
      opacity: 0;
    }
    100% {
      margin-top: 0rem;
      opacity: 1;
    }
  }

  a {
    all: unset;
  }
`;

function CommunityDropDown({ links }) {
  const router = useRouter();
  const colorMode = useSelector(selectColorMode) || "dark";

  return (
    <CommunityDropDownStyled>
      <PixelBoxContainer
        className="profile-dropdown"
        borderColor={colorMode === "dark" ? "475569" : "CBD5E1"}
      >
        {links.map((item) => (
          <Link href={item.link} key={item.link}>
            <div
              className={`dropdown-item nes-pointer ${
                router.pathname === item.link ? "current-path" : ""
              }`}
            >
              <p>{item.displayName}</p>
            </div>
          </Link>
        ))}
      </PixelBoxContainer>
    </CommunityDropDownStyled>
  );
}

const LearnDropDownStyled = styled.div`
  position: absolute;
  top: calc(100%);
  left: 0px;
  animation-fill-mode: forwards;
  color: ${({ theme }) =>
    theme.mode === "dark" ? "rgba(255, 255, 255, 0.87)" : "black"};
  width: 100%;
  height: fit-content;
  max-height: calc(100dvh - 62px);
  overflow-y: auto;
  overscroll-behavior: none;
  border-bottom: 2px solid
    ${({ theme }) => (theme.mode === "dark" ? "#334155" : "#E2E8F0")};
  background-color: ${({ theme }) => theme.colors.background.grey.primary};
  font-family: "Mulish", sans-serif;
  font-weight: 600;
  animation: fadeIn 0.3s ease-in-out;
  animation-fill-mode: forwards;

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes fadeOut {
    from {
      opacity: 1;
    }
    to {
      opacity: 0;
    }
  }

  p {
    margin: 0px;
  }

  .learn-dropdown-container {
    padding: 32px 0px;
    display: grid;
    grid-template-columns: 2.5fr 4fr;

    .recommended-container {
      border-right: 1px solid
        ${({ theme }) => (theme.mode === "dark" ? "#334155" : "#E2E8F0")};
      margin-right: 16px;

      .title {
        color: ${({ theme }) => (theme.mode === "dark" ? "#94a3b8" : "#64748B")};
        font-feature-settings:
          "liga" off,
          "clig" off;
        font-size: 12px;
        font-weight: 600;
        line-height: 150%;
        letter-spacing: 1.68px;
        text-transform: uppercase;
        margin-left: 11px;
      }

      .recommended-courses {
        padding-top: 12px;
        padding-right: 16px;

        .course {
          padding: 12px;
          display: flex;
          align-items: center;
          gap: 1rem;
          border-radius: 8px;

          img {
            transition-duration: 0.2s;
            width: 48px;
            height: 48px;
            object-fit: cover;
            border-radius: 4px;
          }

          .text-content {
            p:first-child {
              font-weight: 500;
              color: ${({ theme }) =>
                theme.mode === "dark" ? "#ffffff" : "#020617"};
            }

            p:last-child {
              color: ${({ theme }) =>
                theme.mode === "dark" ? "#cbd5e1" : "#475569"};
              font-weight: 500;
            }
          }

          :hover {
            background: ${({ theme }) => theme.colors.backgroundHighlight};

            .text-content {
              p:first-child {
                color: ${({ theme }) => theme.colors.highlightBlue};
              }
            }
          }
        }
      }

      .all-courses-button {
        width: 100%;
        margin-top: 25px;
        display: flex;
        align-items: center;

        svg {
          margin-left: 8px;
          margin-bottom: 4px;
          filter: drop-shadow(0px 2px 0px #0080d4);

          path {
            fill: white;
          }
        }
      }
    }

    .tracks-container {
      display: flex;
      justify-content: space-between;
      gap: 16px;

      .track {
        flex-grow: 1;
        flex-basis: 0;
        min-width: 0;

        .title {
          color: ${({ theme }) => (theme.mode === "dark" ? "#94a3b8" : "#64748B")};
          font-feature-settings:
            "liga" off,
            "clig" off;
          font-size: 12px;
          font-weight: 600;
          line-height: 150%;
          letter-spacing: 1.68px;
          text-transform: uppercase;
          margin-left: 12.5px;
        }

        .course-list {
          padding-top: 12px;
          display: flex;
          flex-direction: column;
          gap: 4px;

          .individual-course {
            padding: 8px 12px;
            border-radius: 4px;
            transition: 0.2s;

            img {
              width: 25px;
              height: auto;
              flex-shrink: 0;
            }

            .club-only-tag {
              margin-left: 8px;
              white-space: nowrap;
              font-size: 12px;
              font-style: normal;
              font-weight: 900;
              line-height: 150%;
              letter-spacing: 0.6px;
              background: linear-gradient(
                242deg,
                #a3e635 0%,
                #2cbaff 33%,
                #be53ff 66%,
                #ff7286 100%
              );
              background-clip: text;
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
            }

            :hover {
              background: ${({ theme }) => theme.colors.backgroundHighlight};
              color: ${({ theme }) => theme.colors.highlightBlue};
            }
          }

          .current-course-path {
            background: ${({ theme }) => theme.colors.backgroundHighlight};
            color: ${({ theme }) => theme.colors.highlightBlue};
          }
        }
      }
    }
  }
`;

const RECOMMENDED_COURSES = [
  {
    title: "Python",
    description: "Learn the basics of programming with beginner-friendly exercises.",
    imageUrl: "/images/python/nav-paython-image.png",
    link: "/python",
  },
  {
    title: "SQL",
    description: "Learn to store, query, and manage data in relational databases.",
    imageUrl: "/images/python/nav-paython-image.png",
    link: "/sql",
  },
];

function isCurrentCourse(pathname, link) {
  return pathname === link || pathname.startsWith(`${link}/`);
}

function LearnDropDown({ courses }) {
  const router = useRouter();

  return (
    <LearnDropDownStyled>
      <OuterAppContainer>
        <div className="learn-dropdown-container">
          <div className="recommended-container">
            <p className="title">Recommended</p>
            <div className="recommended-courses">
              {RECOMMENDED_COURSES.map((course) => (
                <Link href={course.link} style={{ all: "unset" }} key={course.title}>
                  <div className="course nes-pointer">
                    <img src={course.imageUrl} alt="course-image" />
                    <div className="text-content">
                      <p>{course.title}</p>
                      <p>{course.description}</p>
                    </div>
                  </div>
                </Link>
              ))}
              <Link href="/courses" style={{ all: "unset" }}>
                <PixelButton
                  variant="blue"
                  className="all-courses-button nes-pointer"
                  size="small"
                >
                  <span>All Courses</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M6.6665 15.8334L6.6665 14.1667L8.33317 14.1667L8.33317 15.8334L6.6665 15.8334ZM6.6665 4.16675L6.6665 5.83341L8.33317 5.83341L8.33317 4.16675L6.6665 4.16675ZM8.33317 5.83341L8.33317 7.50008L9.99984 7.50008L9.99984 5.83341L8.33317 5.83341ZM11.6665 9.16675L11.6665 7.50008L9.99984 7.50008L9.99984 9.16675L11.6665 9.16675ZM11.6665 10.8334L13.3332 10.8334L13.3332 9.16675L11.6665 9.16675L11.6665 10.8334ZM9.99984 12.5001L9.99984 10.8334L11.6665 10.8334L11.6665 12.5001L9.99984 12.5001ZM9.99984 12.5001L8.33317 12.5001L8.33317 14.1667L9.99984 14.1667L9.99984 12.5001Z"
                      fill="white"
                    />
                  </svg>
                </PixelButton>
              </Link>
            </div>
          </div>
          <div className="tracks-container">
            {courses.map((track) => {
              if (Array.isArray(track)) {
                return (
                  <div className="track" key={track[0].category}>
                    {track.map((sub, idx) => (
                      <React.Fragment key={sub.category}>
                        <p
                          className="title"
                          style={idx > 0 ? { paddingTop: "2.15rem" } : undefined}
                        >
                          {sub.category}
                        </p>
                        <div className="course-list">
                          {sub.courseList.map((c) => (
                            <Link href={c.link} style={{ all: "unset" }} key={c.link}>
                              <p
                                className={`nes-pointer individual-course ${
                                  isCurrentCourse(router.pathname, c.link)
                                    ? "current-course-path"
                                    : ""
                                }`}
                              >
                                {c.name}
                                {c.clubOnly && <span className="club-only-tag">CLUB</span>}
                              </p>
                            </Link>
                          ))}
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                );
              }
              return (
                <div className="track" key={track.category}>
                  <p className="title">{track.category}</p>
                  <div className="course-list">
                    {track.courseList.map((c) => (
                      <Link href={c.link} style={{ all: "unset" }} key={c.link}>
                        <p
                          className={`nes-pointer individual-course ${
                            isCurrentCourse(router.pathname, c.link)
                              ? "current-course-path"
                              : ""
                          }`}
                        >
                          {c.name}
                          {c.clubOnly && <span className="club-only-tag">CLUB</span>}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </OuterAppContainer>
    </LearnDropDownStyled>
  );
}

const AnonDarkModeStyled = styled.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;

  .icon-container {
    padding: 8px;
    margin: 0 -8px;
    border-radius: 4px;
    transition: 0.2s;

    :hover {
      background: ${({ theme }) => theme.colors.background.grey.tertiary};
      color: ${({ theme }) => theme.colors.highlightBlue};

      svg {
        path {
          fill: ${({ theme }) => theme.colors.text.accent.blue};
        }
      }
    }
  }
`;

function AnonDarkMode({ loggedIn }) {
  const dispatch = useDispatch();
  const colorMode = useSelector(selectColorMode) || "dark";
  const iconRef = useRef(null);
  const tooltip = useTooltip();

  const toggle = useCallback(() => {
    const next = colorMode === "light" ? "dark" : "light";
    dispatch(toggleDarkModeAction({ colorMode: next }));
  }, [colorMode, dispatch]);

  if (loggedIn) return null;

  return (
    <AnonDarkModeStyled>
      <div
        className="icon-container nes-pointer"
        ref={iconRef}
        onClick={toggle}
        onMouseEnter={() => tooltip.showTooltip("Switch Theme", iconRef.current, "bottom")}
        onMouseLeave={() => tooltip.hideTooltip()}
      >
        {colorMode === "light" ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M13 0H11V4H13V0ZM0 11V13H4V11H0ZM24 11V13H20V11H24ZM13 24H11V20H13V24ZM8 6H16V8H8V6ZM6 8H8V16H6V8ZM8 18V16H16V18H8ZM18 16H16V8H18V16ZM20 2H22V4H20V2ZM20 4V6H18V4H20ZM22 22H20V20H22V22ZM20 20H18V18H20V20ZM4 2H2V4H4V6H6V4H4V2ZM2 22H4V20H6V18H4V20H2V22Z"
              fill="#64748B"
            />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M6 2H14V4H12V6H10V4H6V2ZM4 6V4H6V6H4ZM4 16H2V6H4V16ZM6 18H4V16H6V18ZM8 20H6V18H8V20ZM18 20V22H8V20H18ZM20 18V20H18V18H20ZM18 14H20V18H22V10H20V12H18V14ZM12 14V16H18V14H12ZM10 12H12V14H10V12ZM10 12V6H8V12H10Z"
              fill="#94A3B8"
            />
          </svg>
        )}
      </div>
    </AnonDarkModeStyled>
  );
}

const HeaderProfileDropdownStyled = styled.div`
  position: absolute;
  top: calc(6px + 100%);
  right: 0%;
  animation: fadein 0.3s ease-in-out;
  animation-fill-mode: forwards;
  color: ${({ theme }) => (theme.mode === "dark" ? "rgba(255, 255, 255, 0.87)" : "black")};

  p {
    margin: 0px;
  }

  .profile-dropdown {
    width: 196px;
    height: fit-content;
    background-color: ${({ theme }) => theme.colors.background.grey.primary};
    font-family: "Mulish", sans-serif;
    padding: 8px 8px;
    display: flex;
    flex-direction: column;
    gap: 5px;

    .dropdown-item {
      padding: 8px 12px;
      transition: 0.2s;
      border-radius: 4px;

      a {
        text-decoration: none;
        color: inherit;
      }

      p,
      a {
        font-weight: 600;
        font-feature-settings: "liga" off, "clig" off;
        display: flex;
        align-items: center;
        gap: 12px;

        span {
          line-height: 1;

          svg {
            width: 20px;
            height: 20px;

            path {
              fill: ${({ theme }) => theme.colors.textTertiary};
            }
          }
        }
      }

      :hover {
        background: ${({ theme }) => theme.colors.backgroundHighlight};
        color: ${({ theme }) => theme.colors.highlightBlue};

        svg {
          path {
            fill: ${({ theme }) => theme.colors.highlightBlue};
          }
        }
      }
    }
  }

  @keyframes fadein {
    0% {
      margin-top: 1rem;
      opacity: 0;
    }
    100% {
      margin-top: 0rem;
      opacity: 1;
    }
  }
`;

function HeaderProfileDropdown({ closeDropdown }) {
  const dispatch = useDispatch();
  const colorMode = useSelector(selectColorMode) || "dark";
  const username = useSelector(selectUserName) || "coder";

  const handleSignOut = useCallback(() => {
    dispatch(logoutAction());
    if (closeDropdown) closeDropdown();
  }, [dispatch, closeDropdown]);

  const handleToggleTheme = useCallback(() => {
    const next = colorMode === "light" ? "dark" : "light";
    dispatch(toggleDarkModeAction({ colorMode: next }));
  }, [colorMode, dispatch]);

  const items = useMemo(
    () => [
      {
        internalName: "profile",
        displayName: "Python Course",
        link: "/python",
        icon: (
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12.5007 1.66699H7.50065V3.33361H5.83419V8.33361H7.50085V3.33366H12.5007V1.66699ZM12.5007 8.33366H7.50065V10.0003H12.5007V8.33366ZM12.5009 3.33361H14.1675V8.33361H12.5009V3.33361ZM3.33398 13.3336H5.00065V11.667H15.0007V13.3337H5.00065V16.667H15.0008V13.3336H16.6675V18.3336H16.6673V18.3337H3.33398V18.3336V16.667V13.3336Z"
              fill="#64748B"
            />
          </svg>
        ),
      },
      {
        internalName: "dark-mode",
        displayName: "Switch theme",
        func: handleToggleTheme,
        icon:
          colorMode === "light" ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M13 0H11V4H13V0ZM0 11V13H4V11H0ZM24 11V13H20V11H24ZM13 24H11V20H13V24ZM8 6H16V8H8V6ZM6 8H8V16H6V8ZM8 18V16H16V18H8ZM18 16H16V8H18V16ZM20 2H22V4H20V2ZM20 4V6H18V4H20ZM22 22H20V20H22V22ZM20 20H18V18H20V20ZM4 2H2V4H4V6H6V4H4V2ZM2 22H4V20H6V18H4V20H2V22Z"
                fill="#64748B"
              />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M6 2H14V4H12V6H10V4H6V2ZM4 6V4H6V6H4ZM4 16H2V6H4V16ZM6 18H4V16H6V18ZM8 20H6V18H8V20ZM18 20V22H8V20H18ZM20 18V20H18V18H20ZM18 14H20V18H22V10H20V12H18V14ZM12 14V16H18V14H12ZM10 12H12V14H10V12ZM10 12V6H8V12H10Z"
                fill="#94A3B8"
              />
            </svg>
          ),
      },
      {
        internalName: "sign-out",
        displayName: "Sign Out",
        func: handleSignOut,
        icon: (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M2.16667 0.5H13.8333H15.5V2.16667V3.83333H13.8333V2.16667H2.16667V13.8333H13.8333V12.1667H15.5V13.8333V15.5H13.8333H2.16667H0.5V13.8333V2.16667V0.5H2.16667ZM15.5 7.16667H13.8333V5.5H12.1667V3.83333H10.5V5.5H12.1667V7.16667H3.83333V8.83333L12.1667 8.83333V10.5H10.5V12.1667H12.1667V10.5H13.8333V8.83333L15.5 8.83333V7.16667Z"
              fill="#64748B"
            />
          </svg>
        ),
      },
    ],
    [colorMode, handleSignOut, handleToggleTheme]
  );

  return (
    <HeaderProfileDropdownStyled>
      <PixelBoxContainer
        className="profile-dropdown"
        borderColor={colorMode === "dark" ? "475569" : "CBD5E1"}
      >
        <div
          className="dropdown-item"
          style={{
            borderBottom: `1px solid ${colorMode === "dark" ? "#334155" : "#E2E8F0"}`,
            borderRadius: 0,
            marginBottom: "2px",
            paddingBottom: "8px",
          }}
        >
          <p style={{ fontSize: "13px", opacity: 0.8 }}>@{username}</p>
        </div>
        {items.map((item) => (
          <div
            key={item.internalName}
            className="dropdown-item nes-pointer"
            onClick={item.func ? item.func : undefined}
          >
            {item.link ? (
              <Link href={item.link} onClick={closeDropdown}>
                <p>
                  {item.icon && <span>{item.icon}</span>}
                  {item.displayName}
                </p>
              </Link>
            ) : (
              <p>
                {item.icon && <span>{item.icon}</span>}
                {item.displayName}
              </p>
            )}
          </div>
        ))}
      </PixelBoxContainer>
    </HeaderProfileDropdownStyled>
  );
}

const HeaderProfileContainerStyled = styled.div`
  height: 100%;

  .user-pfp-container {
    position: relative;
    display: flex;
    align-items: center;
    height: 100%;
    transition: 0.2s;

    .user-profile-image {
      width: 40px;
      height: 40px;
      max-width: 40px;
      border-radius: 40px;
      border: 2px solid ${({ theme }) => (theme.mode === "dark" ? "#64748b" : "#94A3B8")};
      transition: 0.4s;
      object-fit: cover;
    }

    :hover {
      .user-profile-image {
        border: 2px solid ${({ theme }) => (theme.mode === "dark" ? "#2cbaff" : "#0080d4")};
      }
    }
  }
`;

function HeaderProfileContainer({ loggedIn, photoURL }) {
  const containerRef = useRef(null);
  const [open, setOpen] = useState(false);

  useOnClickOutside(containerRef, () => setOpen(false));

  if (!loggedIn || !photoURL) return null;

  return (
    <HeaderProfileContainerStyled>
      <div className="user-pfp-container" ref={containerRef}>
        <img
          src={photoURL}
          alt="Logged in user profile picture"
          className="nes-pointer user-profile-image"
          onClick={() => setOpen((prev) => !prev)}
        />
        {open && (
          <div>
            <HeaderProfileDropdown closeDropdown={() => setOpen(false)} />
          </div>
        )}
      </div>
    </HeaderProfileContainerStyled>
  );
}

function ActionButton({ loggedIn }) {
  if (loggedIn) return null;
  return (
    <Link href="/signup" style={{ all: "unset" }}>
      <PixelButton variant="yellow" size="small">
        <span>Sign up</span>
      </PixelButton>
    </Link>
  );
}

const TabsContainerStyled = styled.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;

  .nav-container-links {
    display: flex;
    align-items: center;
    gap: 8px;
    height: inherit;

    .icon-container {
      padding: 8px;
      border-radius: 4px;
      transition: 0.2s;

      svg {
        path {
          fill: ${({ theme }) => theme.colors.text.tertiary};
        }
      }

      :hover {
        background: ${({ theme }) => theme.colors.background.grey.tertiary};
        color: ${({ theme }) => theme.colors.highlightBlue};

        svg {
          path {
            fill: ${({ theme }) => theme.colors.text.accent.blue};
          }
        }
      }
    }
  }

  .nav-user-actions {
    display: flex;
    align-items: center;
    gap: 28px;
  }
`;

function TabsContainer({ inCourseLE, render = "general", onOpenSettings }) {
  const bugRef = useRef(null);
  const settingsRef = useRef(null);
  const tooltip = useTooltip();
  const isSignedIn = useSelector(selectIsSignedIn);
  const photoURL = useSelector(selectUserPhotoURL);

  return (
    <TabsContainerStyled
      style={{
        justifyContent: inCourseLE ? "end" : "space-between",
        gap: render === "course" ? "20px" : "8px",
      }}
    >
      {render === "course" ? (
        <div className="nav-container-links">
          {onOpenSettings && (
            <button
              type="button"
              className="icon-container nes-pointer"
              ref={settingsRef}
              onClick={onOpenSettings}
              onMouseEnter={() => tooltip.showTooltip("Course settings", settingsRef.current, "bottom")}
              onMouseLeave={() => tooltip.hideTooltip()}
              style={{ border: "none", background: "transparent", cursor: "pointer" }}
              aria-label="Course settings"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.488.488 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"
                  fill="currentColor"
                />
              </svg>
            </button>
          )}
          <Link
            className="icon-container nes-pointer"
            ref={bugRef}
            onMouseEnter={() => tooltip.showTooltip("Report a bug", bugRef.current, "bottom")}
            onMouseLeave={() => tooltip.hideTooltip()}
            href="https://www.codedex.io/contact"
            target="_blank"
          >
            <FlagIcon />
          </Link>
        </div>
      ) : (
        <div className="nav-container-links" />
      )}

      <div className="nav-user-actions">
        <SearchToggle inCourseLE={inCourseLE} disableSearchToggle={render === "lumi"} />
        <NotificationToggle loggedIn={isSignedIn} inCourseLE={inCourseLE} />
        <AnonDarkMode loggedIn={isSignedIn} />
        <ActionButton loggedIn={isSignedIn} />
        <HeaderProfileContainer loggedIn={isSignedIn} photoURL={photoURL} />
      </div>
    </TabsContainerStyled>
  );
}

export default function GlobalHeader({
  learningEnv = "general",
  sql = false,
  buildObject = "",
  username = "",
  exerciseInfo = {},
  dailyChallengeTitle = null,
  onOpenSettings,
}) {
  const inCourseLE =
    learningEnv !== "general" && learningEnv !== "community" && learningEnv !== "lumi";

  return (
    <>
      <DesktopHeaderStyled learningEnv={learningEnv} sql={sql} id="global-header">
        <div className="inner-header-container">
          <Logo
            buildObject={buildObject}
            username={username}
            exerciseInfo={exerciseInfo}
            dailyChallengeTitle={dailyChallengeTitle}
            learningEnv={learningEnv}
          />
          <TabsContainer
            courses={NAV_COURSES}
            inCourseLE={inCourseLE}
            render={learningEnv}
            onOpenSettings={onOpenSettings}
          />
        </div>
      </DesktopHeaderStyled>

      <MobileHeaderStyled learningEnv={learningEnv} sql={sql} id="mobile-global-header">
        <div className="inner-header-container">
          <Logo exerciseInfo={exerciseInfo} learningEnv={learningEnv} />
          <MobileNav />
        </div>
      </MobileHeaderStyled>

      <div style={{ position: "fixed", top: "-20rem", fontSize: "12px", opacity: "0" }}>
        {NAV_COURSES.map((track) =>
          Array.isArray(track) ? (
            <React.Fragment key={track[0].category}>
              <div>
                {track[0].courseList.map((c) => (
                  <a href={c.link} key={c.name}>
                    {c.name}
                  </a>
                ))}
              </div>
              <div>
                {track[1].courseList.map((c) => (
                  <a href={c.link} key={c.name}>
                    {c.name}
                  </a>
                ))}
              </div>
            </React.Fragment>
          ) : (
            <div key={track.category}>
              {track.courseList.map((c) => (
                <a href={c.link} key={c.name}>
                  {c.name}
                </a>
              ))}
            </div>
          )
        )}
      </div>
    </>
  );
}
