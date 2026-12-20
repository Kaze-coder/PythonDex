import React, { useState, useCallback, useEffect } from "react";
import styled, { keyframes } from "styled-components";
import Link from "next/link";
import {
  useSelector,
  useDispatch,
  selectColorMode,
  selectUserName,
  selectIsSignedIn,
  selectUserPhotoURL,
  selectCourseData,
  toggleDarkModeAction,
  logoutAction,
} from "../../store/AppStoreContext";
import useBodyScrollLock from "../../hooks/useBodyScrollLock";
import SearchToggle from "../ui/SearchToggle";
import NotificationToggle from "../ui/NotificationToggle";
import {
  Close,
  TextAlignJustify,
  HouseIcon,
  CourseIcon,
  FlagIcon,
} from "../ui/PixelIcons";

const MobileLinkTabWrapper = styled.div`
  font-family: "Mulish", sans-serif;

  button {
    text-align: start;
    width: 100%;
    border: none;
    outline: none;
    padding: 0px;
    margin: 0px;
    background: none;
    padding: 16px 16px;
    color: ${(props) =>
      props.theme.mode === "dark" ? "rgba(255, 255, 255, 0.87)" : "black"};
    border-bottom: 1px solid
      ${(props) => (props.theme.mode === "dark" ? "#334155" : "#E2E8F0")};
    font-feature-settings:
      "liga" off,
      "clig" off;
    font-size: 18px;
    font-weight: 700;
    line-height: 150%;
    display: flex;
    align-items: center;
    gap: 10px;

    .svg-icon-holder {
      width: 30px;
    }

    svg {
      path {
        fill: ${(props) =>
          props.theme.mode === "dark" ? "#94A3B8" : "#64748B"};
      }
    }
  }
`;

function MobileLinkTab({
  tabName,
  link,
  showOnLogout = true,
  showOnLogin = true,
  svg,
  func,
}) {
  if (!(showOnLogout && showOnLogin)) return null;

  return (
    <MobileLinkTabWrapper>
      {func === undefined ? (
        <Link href={link} legacyBehavior>
          <button>
            <span className="svg-icon-holder">{svg}</span>
            {tabName}
          </button>
        </Link>
      ) : (
        <button onClick={func}>
          <span className="svg-icon-holder">{svg}</span>
          {tabName}
        </button>
      )}
    </MobileLinkTabWrapper>
  );
}

const MobileDropDownTabWrapper = styled.div`
  font-family: "Mulish", sans-serif;
  border-bottom: 1px solid
    ${(props) => (props.theme.mode === "dark" ? "#334155" : "#E2E8F0")};

  button {
    text-align: start;
    width: 100%;
    border: none;
    outline: none;
    padding: 0px;
    margin: 0px;
    background: none;
    padding: 16px 16px;
    color: ${(props) =>
      props.theme.mode === "dark" ? "rgba(255, 255, 255, 0.87)" : "black"};
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-feature-settings:
      "liga" off,
      "clig" off;
    font-size: 18px;
    line-height: 150%;

    .svg-icon-holder {
      width: 30px;
    }

    .name-container {
      display: flex;
      gap: 10px;

      svg {
        path {
          fill: ${(props) =>
            props.theme.mode === "dark" ? "#94A3B8" : "#64748B"};
        }
      }

      img {
        border-radius: 24px;
        border: 1px solid
          ${(props) => (props.theme.mode === "dark" ? "#64748B" : "#94A3B8")};
        width: 24px;
        height: 24px;
      }
    }

    .icon-container {
      transition: 0.4s;
      transform: rotate(-90deg);
      display: flex;

      svg {
        path {
          fill: ${(props) =>
            props.theme.mode === "dark" ? "#94A3B8" : "#64748B"};
        }
      }
    }
  }

  .menu-items {
    padding-left: 2rem;
    color: ${(props) =>
      props.theme.mode === "dark" ? "rgba(255, 255, 255, 0.87)" : "black"};

    p {
      :hover {
        color: #2cbaff;
      }
    }
  }
`;

function MobileDropDownTab({
  tabName,
  menuItems,
  showOnLogout = true,
  showOnLogin = true,
  svg,
  setDropDownValue,
}) {
  if (!(showOnLogout && showOnLogin)) return null;

  return (
    <MobileDropDownTabWrapper className="dropdown-tab">
      <button onClick={() => setDropDownValue({ list: menuItems, tabName })}>
        <span className="name-container">
          <span className="svg-icon-holder">{svg}</span>
          {tabName}
        </span>
        <span className="icon-container">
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
      </button>
    </MobileDropDownTabWrapper>
  );
}

const DropDownViewWrapper = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  color: ${(props) =>
    props.theme.mode === "dark" ? "rgba(255, 255, 255, 0.87)" : "black"};

  a {
    all: unset;
  }

  .back-button {
    padding: 8px 16px;
    color: ${(props) => props.theme.colors.highlightBlue};
    font-feature-settings:
      "liga" off,
      "clig" off;
    font-family: "Mulish", sans-serif;
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: 150%;
    display: flex;
    align-items: center;
    gap: 8px;

    svg {
      transform: rotate(90deg);
      path {
        fill: ${(props) => props.theme.colors.highlightBlue};
      }
    }
  }

  .link-container {
    margin-top: 8px;
    flex: 1;
    overflow: scroll;

    .link {
      padding: 8px 16px;
      transition: 0.2s;
      display: flex;
      align-items: center;
      gap: 12px;
      border-radius: 4px;

      p {
        margin: 0px;
        font-feature-settings:
          "liga" off,
          "clig" off;
        font-family: "Mulish", sans-serif;
        font-size: 16px;
        font-style: normal;
        font-weight: 500;
        line-height: 150%;
      }

      svg {
        width: 20px;
        height: 20px;
      }

      :hover {
        background: ${(props) => props.theme.colors.backgroundHighlight};
        color: ${(props) => props.theme.colors.highlightBlue};
      }
    }
  }
`;

function DropDownView({ dropDownValue, setDropDownValue }) {
  return (
    <DropDownViewWrapper>
      <div className="back-button nes-pointer" onClick={() => setDropDownValue(null)}>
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
        Back to menu
      </div>
      <div className="link-container">
        {dropDownValue.list.map((item) => (
          <Link href={item.func ? "#" : item.link} key={item.name}>
            <div
              className="link nes-pointer"
              onClick={
                item.func
                  ? (e) => {
                      e.preventDefault();
                      item.func();
                    }
                  : undefined
              }
            >
              {item.icon && item.icon}
              <p>{item.name}</p>
            </div>
          </Link>
        ))}
      </div>
    </DropDownViewWrapper>
  );
}

const slideIn = keyframes`
  from {
    right: calc(-1 * var(--nav-width));
  }
  to {
    right: 0px;
  }
`;

const slideOut = keyframes`
  from {
    right: 0px;
  }
  to {
    right: calc(-1 * var(--nav-width));
  }
`;

const MobileDrawerOverlay = styled.div`
  z-index: 14;
  position: fixed;
  top: 0px;
  left: 0%;
  height: 100dvh;
  width: 100vw;
  font-family: "Mulish", sans-serif;
  opacity: 0;
  animation: opac 0.2s ease-out forwards;

  &.closing {
    animation: opacOut 0.3s ease-out forwards;
  }

  pointer-events: none;
  background-color: ${({ theme }) => theme.colors.background.grey.overlay};

  p,
  label {
    margin: 0px;
  }

  @keyframes opac {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes opacOut {
    from {
      opacity: 1;
    }
    to {
      opacity: 0;
    }
  }

  .outer-mobile-nav-wrapper {
    width: inherit;
    height: inherit;
    position: relative;
    --nav-width: calc(100vw - 1rem);

    .inner-mobile-nav-wrapper {
      pointer-events: auto;
      position: absolute;
      top: 0px;
      right: calc(-1 * var(--nav-width));
      height: inherit;
      width: var(--nav-width);
      background-color: ${({ theme }) => theme.colors.background.grey.primary};
      border-left: 2px solid ${({ theme }) => theme.colors.border.grey.medium};
      display: flex;
      flex-direction: column;
      animation: ${slideIn} 0.3s forwards;
      box-shadow: 0px 4px 32px 0px
        ${({ theme }) => theme.colors.background.grey.boxshadow};
      transition: right 0.3s ease-out;

      &.slide-out {
        animation: ${slideOut} 0.3s forwards;
      }

      .mobile-tabs-header {
        padding: 18px 14px;
        display: flex;
        align-items: center;
        gap: 16px;
        border-bottom: 2px solid ${({ theme }) => theme.colors.border.grey.light};

        .close-btn {
          padding: 8px;
          margin: -8px;
          border-radius: 4px;
          transition: 0.2s;

          :hover {
            background: ${({ theme }) => theme.colors.background.grey.tertiary};

            svg path {
              fill: ${({ theme }) => theme.colors.text.accent.blue};
            }
          }
        }

        svg {
          width: 24px;
          height: 24px;

          path {
            fill: ${({ theme }) => theme.colors.text.tertiary};
          }
        }

        p {
          color: ${({ theme }) => theme.colors.text.primary};
          font-size: 20px;
          font-style: normal;
          font-weight: 700;
          line-height: 120%;
        }
      }

      .tabs-list {
        padding: 12px;
        flex: 1;
        overflow: auto;
        display: flex;
        flex-direction: column;
      }
    }
  }

  border-bottom: 2px solid
    ${(props) => (props.theme.mode === "dark" ? "#334155" : "#E2E8F0")};

  .dropdown-tab:last-child {
    border: none;
  }
`;

function ThemeSwitchSvg({ colorMode }) {
  return colorMode === "light" ? (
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
  );
}

const ProfileSvg = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12.4997 1.6665H7.49967V3.33312H5.83321V8.33312H7.49988V3.33317H12.4997V1.6665ZM12.4997 8.33317H7.49967V9.99984H12.4997V8.33317ZM12.4999 3.33312H14.1665V8.33312H12.4999V3.33312ZM3.33301 13.3331H4.99967V11.6665H14.9997V13.3332H4.99967V16.6665H14.9998V13.3331H16.6665V18.3331H16.6663V18.3332H3.33301V18.3331V16.6665V13.3331Z"
      fill="#94A3B8"
    />
  </svg>
);

const SettingsSvg = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M3.33366 3.3335H8.33366V5.8335H18.3337V7.50016H8.33366V10.0002H3.33366V7.50016H1.66699V5.8335H3.33366V3.3335ZM5.00033 5.00016V8.3335H6.66699V5.00016H5.00033ZM11.667 10.0002H16.667V12.5002H18.3337V14.1668H16.667V16.6668H11.667V14.1668H1.66699V12.5002H11.667V10.0002ZM13.3337 11.6668V15.0002H15.0003V11.6668H13.3337Z"
      fill="#94A3B8"
    />
  </svg>
);

const PricingSvg = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M10.9998 2.5H12.9998V6.5H19V8.5H7.00003V11.5H5.00003V8.5H5V6.5H10.9998V2.5ZM5 18.5H11V22.5H13V18.5H19V16.5H5V18.5ZM19 11.5H5V13.5H17V16.5H19V13.5H19V11.5Z"
      fill="#94A3B8"
    />
  </svg>
);

const LEARN_MENU_ITEMS = [
  { name: "All Courses", link: "/courses" },
  { name: "Python", link: "/python" },
  { name: "Intermediate Python", link: "/intermediate-python" },
  { name: "NumPy", link: "/numpy" },
  { name: "SQL", link: "/sql" },
  { name: "HTML", link: "/html" },
  { name: "CSS", link: "/css" },
  { name: "JavaScript", link: "/javascript" },
  { name: "Intermediate JavaScript", link: "/intermediate-javascript" },
  { name: "React", link: "/react" },
  { name: "Command Line", link: "/command-line" },
  { name: "Git & GitHub", link: "/git-github" },
  { name: "p5.js", link: "/p5js" },
  { name: "GenAI", link: "/gen-ai" },
  { name: "C++", link: "/cpp" },
  { name: "C#", link: "/c-sharp" },
  { name: "Java", link: "/java" },
  { name: "Intermediate Java", link: "/intermediate-java" },
  { name: "Node.js", link: "/nodejs" },
  { name: "Data Structures & Algorithms", link: "/data-structures-and-algorithms" },
  { name: "Phaser", link: "/phaser" },
  { name: "Pandas", link: "/pandas" },
  { name: "Machine Learning", link: "/machine-learning" },
  { name: "GitHub Copilot", link: "/github-copilot" },
  { name: "Lua", link: "/lua" },
  { name: "Matplotlib", link: "/matplotlib" },
  { name: "UI/UX Design", link: "/ui-ux-design" },
];

function MobileTabDropdown({ toggleMenu }) {
  useBodyScrollLock();
  const dispatch = useDispatch();
  const colorMode = useSelector(selectColorMode) || "dark";
  const username = useSelector(selectUserName) || "coder";
  const isSignedIn = useSelector(selectIsSignedIn);
  const photoURL = useSelector(selectUserPhotoURL);
  const [closing, setClosing] = useState(false);
  const [dropDownValue, setDropDownValue] = useState(null);

  const toggleTheme = useCallback(() => {
    const next = colorMode === "light" ? "dark" : "light";
    dispatch(toggleDarkModeAction({ colorMode: next }));
  }, [colorMode, dispatch]);

  const handleLogout = useCallback(() => {
    dispatch(logoutAction());
    toggleMenu();
  }, [dispatch, toggleMenu]);

  return (
    <MobileDrawerOverlay
      className={closing ? "closing" : ""}
      style={{ paddingBottom: dropDownValue ? "16px" : undefined }}
    >
      <div className="outer-mobile-nav-wrapper">
        <div className={`inner-mobile-nav-wrapper ${closing ? "slide-out" : ""}`}>
          <div className="mobile-tabs-header">
            <div
              className="close-btn nes-pointer"
              onClick={() => {
                setClosing(true);
                setTimeout(() => {
                  toggleMenu();
                }, 300);
              }}
            >
              <Close />
            </div>
            <p>{dropDownValue && dropDownValue.tabName ? dropDownValue.tabName : "Menu"}</p>
          </div>
          <div className="tabs-list">
            {dropDownValue ? (
              <DropDownView
                dropDownValue={dropDownValue}
                setDropDownValue={setDropDownValue}
              />
            ) : (
              <>
                <MobileLinkTab
                  tabName="Python Course"
                  link="/python"
                  svg={<CourseIcon color="#94A3B8" />}
                  func={() => {
                    toggleMenu();
                  }}
                />
                <MobileDropDownTab
                  tabName={`@${username}`}
                  menuItems={[
                    { name: "Python Course", link: "/python", icon: <CourseIcon color="#94A3B8" /> },
                    { name: "Switch theme", link: "", func: toggleTheme, icon: <ThemeSwitchSvg colorMode={colorMode} /> },
                    { name: "Sign Out", link: "", func: handleLogout, icon: <ProfileSvg /> },
                  ]}
                  showOnLogout={isSignedIn}
                  svg={photoURL ? <img src={photoURL} alt="user profile" /> : <ProfileSvg />}
                  setDropDownValue={setDropDownValue}
                />
                <MobileLinkTab
                  tabName="Switch theme"
                  link="/login"
                  showOnLogin={!isSignedIn}
                  func={toggleTheme}
                  svg={<ThemeSwitchSvg colorMode={colorMode} />}
                />
                <MobileLinkTab
                  tabName="Sign in"
                  link="/login"
                  showOnLogin={!isSignedIn}
                  svg={<ProfileSvg />}
                />
                <MobileLinkTab
                  tabName="Sign up"
                  link="/signup"
                  showOnLogin={!isSignedIn}
                  svg={<ProfileSvg />}
                />
              </>
            )}
          </div>
        </div>
      </div>
    </MobileDrawerOverlay>
  );
}

const MobileCourseNavDropDownWrapper = styled.div`
  position: absolute;
  left: 0px;
  top: 83px;
  height: fit-content;
  width: 100%;
  background-color: ${({ theme }) => theme.colors.background.grey.primary};
  overflow: auto;
  max-height: calc(100vh - 62px);
  padding: 12px 12px 0px 12px;
  border-bottom: 2px solid
    ${(props) => (props.theme.mode === "dark" ? "#334155" : "#E2E8F0")};

  .dropdown-tab:last-child {
    border: none;
  }
`;

function MobileCourseNavDropDown({ courseConfig, toggleMenu }) {
  const dispatch = useDispatch();
  const colorMode = useSelector(selectColorMode) || "dark";
  const isSignedIn = useSelector(selectIsSignedIn);
  const courseData = useSelector(selectCourseData(courseConfig.internalCourseName || "python"));
  const [dropDownValue, setDropDownValue] = useState(null);

  const toggleTheme = useCallback(() => {
    const next = colorMode === "light" ? "dark" : "light";
    dispatch(toggleDarkModeAction({ colorMode: next }));
  }, [colorMode, dispatch]);

  return (
    <MobileCourseNavDropDownWrapper style={{ paddingBottom: dropDownValue ? "16px" : undefined }}>
      {dropDownValue ? (
        <DropDownView dropDownValue={dropDownValue} setDropDownValue={setDropDownValue} />
      ) : (
        <>
          <MobileLinkTab
            tabName={`${courseData?.catalogName || "Python"} course page`}
            link={courseConfig.courseLink || "/python"}
            svg={<CourseIcon color="#94A3B8" />}
          />
          <MobileLinkTab
            tabName="Report a bug"
            link="https://www.codedex.io/contact"
            svg={<FlagIcon />}
          />
          <MobileLinkTab
            tabName="Switch theme"
            link="/login"
            func={toggleTheme}
            svg={<ThemeSwitchSvg colorMode={colorMode} />}
          />
          {!isSignedIn ? (
            <MobileLinkTab tabName="Sign in" link="/login" svg={<ProfileSvg />} />
          ) : (
            <MobileLinkTab
              tabName="Sign out"
              link="/python"
              func={() => {
                dispatch(logoutAction());
                if (toggleMenu) toggleMenu();
              }}
              svg={<ProfileSvg />}
            />
          )}
        </>
      )}
    </MobileCourseNavDropDownWrapper>
  );
}

const MobileTabsContainerStyled = styled.div`
  display: flex;
  align-items: center;
  gap: 1.75rem;

  .icon-container {
    padding: 8px;
    margin: 0 -8px;
    border-radius: 4px;
    transition: 0.2s;
    color: ${({ theme }) => theme.colors.text.tertiary};

    :hover {
      background: ${({ theme }) => theme.colors.background.grey.tertiary};
      color: ${({ theme }) => theme.colors.text.accent.blue};
    }
  }

  ${({ theme }) => theme.breakpoints.xs} {
    margin-right: 0.3rem;
  }

  ${({ theme }) => theme.breakpoints.sm} {
    margin-right: 0rem;
  }
`;

export default function MobileNav({ navFor = "general", courseConfig = {} }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isSignedIn = useSelector(selectIsSignedIn);

  function toggleMenu() {
    setMenuOpen((prev) => !prev);
  }

  return (
    <MobileTabsContainerStyled>
      <SearchToggle inCourseLE={navFor === "course"} />
      <NotificationToggle loggedIn={isSignedIn} navFor={navFor} />
      <div className="icon-container nes-pointer" onClick={toggleMenu}>
        {menuOpen ? <Close /> : <TextAlignJustify />}
      </div>
      {menuOpen &&
        (navFor === "course" ? (
          <MobileCourseNavDropDown courseConfig={courseConfig} toggleMenu={toggleMenu} />
        ) : (
          <MobileTabDropdown toggleMenu={toggleMenu} />
        ))}
    </MobileTabsContainerStyled>
  );
}
