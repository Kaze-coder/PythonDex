import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import styled, { keyframes } from "styled-components";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  useDispatch,
  useSelector,
  setModalAction,
  selectCourseData,
} from "../../store/AppStoreContext";
import useBodyScrollLock from "../../hooks/useBodyScrollLock";
import useOnClickOutside from "../../hooks/useOnClickOutside";
import { Search, Close } from "../ui/PixelIcons";
import LazyImage from "../ui/LazyImage";

const slideInDrawer = keyframes`
  from {
    right: -425px;
  }
  to {
    right: 0px;
  }
`;

const slideOutDrawer = keyframes`
  from {
    right: 0px;
  }
  to {
    right: -425px;
  }
`;

const fadeInOverlay = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const spin = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

const SearchDrawerStyled = styled.div`
  z-index: 14;
  position: fixed;
  top: 0px;
  left: 0%;
  height: 100vh;
  width: 100vw;
  font-family: "Mulish", sans-serif;
  opacity: 0;
  animation: ${fadeInOverlay} 0.2s ease-out forwards;
  pointer-events: none;

  p,
  label {
    margin: 0px;
  }

  .notification-hub-outer-container {
    width: inherit;
    height: inherit;
    position: relative;

    .notification-hub-container {
      pointer-events: auto;
      position: absolute;
      top: 0px;
      right: -425px;
      height: inherit;
      width: 425px;
      max-width: 101%;
      background-color: ${({ theme }) => theme.colors.background.grey.primary};
      border-left: 2px solid ${({ theme }) => theme.colors.border.grey.medium};
      display: flex;
      flex-direction: column;
      animation: ${slideInDrawer} 0.3s forwards;
      box-shadow: 0px 4px 32px 0px ${({ theme }) => theme.colors.background.grey.boxshadow};
      transition: right 0.3s ease-out;

      &.slide-out {
        animation: ${slideOutDrawer} 0.3s forwards;
      }

      .catagories-wrapper {
        flex: 1;
        padding: 24px 16px;
        display: flex;
        flex-direction: column;
        gap: 16px;
        overflow: auto;
      }
    }
  }
`;

const SearchDrawerHeaderStyled = styled.div`
  padding: 10px 12px 10px 12px;
  border-bottom: 2px solid ${({ theme }) => theme.colors.border.grey.light};
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: "Mulish", sans-serif;

  .search-drawer-input {
    flex: 1;
    padding: 0px 12px;
    display: flex;
    align-items: center;
    gap: 12px;

    svg {
      flex-shrink: 0;
      path {
        fill: ${({ theme }) => theme.colors.text.tertiary};
      }
    }

    input {
      flex: 1;
      font-size: 16px;
      background-color: transparent;
      outline: none;
      border: none;
      min-width: 0;
      color: ${({ theme }) => theme.colors.text.primary};
      font-style: normal;
      font-weight: 500;
      line-height: 150%;
      caret-color: ${({ theme }) => theme.colors.text.accent.blue};

      ::placeholder {
        color: ${({ theme }) => theme.colors.border.grey.dark};
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    }

    .clear-button {
      background: none;
      border: none;
      margin: 0px;
      font: inherit;
      cursor: pointer;
      outline: inherit;
      color: ${({ theme }) => theme.colors.text.accent.blue};
      font-size: 16px;
      font-style: normal;
      font-weight: 700;
      line-height: 150%;
      padding: 8px;
      border-radius: 4px;

      :hover {
        background-color: ${({ theme }) => theme.colors.background.grey.tertiary};
      }
    }
  }

  .search-drawer-close-icon {
    padding: 6px 8px 8px 8px;
    width: fit-content;
    border-radius: 4px;

    svg {
      width: 24px;
      height: 24px;
      path {
        fill: ${({ theme }) => theme.colors.text.tertiary};
      }
    }

    :hover {
      background: ${({ theme }) => theme.colors.background.grey.tertiary};

      svg {
        path {
          fill: ${({ theme }) => theme.colors.text.accent.blue};
        }
      }
    }
  }
`;

const SearchCatagoryStyled = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  .catagory-label {
    color: ${({ theme }) => theme.colors.text.tertiary};
    font-size: 12px;
    font-style: normal;
    font-weight: 600;
    line-height: 150%;
    letter-spacing: 1.68px;
    text-transform: uppercase;
    padding: 0px 12px;
  }

  .results-wrapper {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
`;

const SearchResultStyled = styled.div`
  padding: 8px 12px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 16px;
  transition-duration: 0.2s;

  :hover {
    background-color: ${({ theme }) => theme.colors.background.grey.secondary};
    transition-duration: 0.2s;
  }

  .search-result-img-wrapper {
    flex-shrink: 0;
    width: 40px;
    height: 40px;
    border-radius: 4px;
  }

  .result-copy {
    min-width: 0;
    width: 0;
    flex: 1;

    .result-copy-header {
      color: ${({ theme }) => theme.colors.text.primary};
      font-size: 16px;
      font-style: normal;
      font-weight: 600;
      line-height: 150%;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .result-copy-subheader {
      color: ${({ theme }) => theme.colors.text.tertiary};
      font-size: 14px;
      font-style: normal;
      font-weight: 500;
      line-height: 150%;
      text-overflow: ellipsis;
      white-space: nowrap;
      overflow: hidden;
      min-width: 0;
    }
  }
`;

const SearchNoResultsStyled = styled.div`
  min-height: 202px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;

  img {
    width: 100px;
    height: 100px;
    aspect-ratio: 1 / 1;
  }

  .no-search-results {
    color: ${({ theme }) => theme.colors.text.tertiary};
    text-align: center;
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 150%;
    display: flex;
    flex-direction: column;
    align-items: center;

    span {
      font-weight: 700;
      word-wrap: break-word;
      overflow-wrap: anywhere;
      max-width: 90%;
      text-align: center;
    }
  }
`;

const SearchLoaderStyled = styled.div`
  height: 202px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;

  .searching-for {
    color: ${({ theme }) => theme.colors.text.tertiary};
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 150%;
    word-wrap: break-word;
    overflow-wrap: anywhere;
    max-width: 90%;
    text-align: center;
  }

  .spinner {
    animation: ${spin} 1s linear infinite;
  }
`;

function buildPythonSearchIndex(courseData) {
  const courseItem = {
    id: "python",
    header: courseData?.catalogName || "Python",
    subheader: courseData?.description || "Learn Python fundamentals interactively.",
    imgSrc: courseData?.bannerImageLink || "/images/python/python-banner.webp",
    link: "/python",
    keywords: "python course beginner legend of python",
  };

  const chapterItems = [];
  const exerciseItems = [];
  const links = (courseData?.links || []).slice(1);
  let linkCursor = 0;

  (courseData?.chapters || []).forEach((ch) => {
    const firstSlug = links[linkCursor] || "01-setting-up";
    chapterItems.push({
      id: ch.internalChapterName,
      header: `Ch. ${ch.chapterIndex + 1}: ${ch.chapterName}`,
      subheader: ch.chapterDescription,
      imgSrc: ch.titleImage || ch.badgeImage || "/images/python/python-banner.webp",
      link: `/python/${firstSlug}`,
      keywords: `${ch.chapterName} ${ch.chapterDescription} chapter ${ch.chapterIndex + 1}`,
    });

    (ch.challenges || []).forEach((title, idx) => {
      const slug = links[linkCursor] || "";
      linkCursor += 1;
      const xp = ch.xP?.[idx] || 10;
      exerciseItems.push({
        id: slug || ch.internalChallengeNames?.[idx] || title,
        header: title,
        subheader: `Chapter ${ch.chapterIndex + 1} · ${ch.chapterName} · +${xp} XP`,
        imgSrc: ch.titleImage || "/images/python/python-banner.webp",
        link: slug ? `/python/${slug}` : "/python",
        keywords: `${title} ${slug} ${ch.chapterName} ${ch.internalChallengeNames?.[idx] || ""}`,
      });
    });
  });

  if (links.includes("final-project") && !exerciseItems.some((e) => e.id === "final-project")) {
    exerciseItems.push({
      id: "final-project",
      header: "Final Project",
      subheader: "Capstone Python project · +25 XP",
      imgSrc: courseData?.courseCompleteBadge?.imgSrc || "/images/badges/goldenCourseBadges/python.png",
      link: "/python/final-project",
      keywords: "final project rock paper scissors calculator area",
    });
  }

  return { courseItem, chapterItems, exerciseItems };
}

export default function SearchDrawer() {
  useBodyScrollLock();
  const dispatch = useDispatch();
  const router = useRouter();
  const courseData = useSelector(selectCourseData("python"));

  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [closing, setClosing] = useState(false);

  const containerRef = useRef(null);
  const closeTimerRef = useRef(null);

  const { courseItem, chapterItems, exerciseItems } = useMemo(
    () => buildPythonSearchIndex(courseData),
    [courseData]
  );

  const closePopup = useCallback(() => {
    setClosing(true);
    closeTimerRef.current = setTimeout(() => {
      dispatch(setModalAction({ type: "", status: "hide", properties: {} }));
    }, 300);
  }, [dispatch]);

  useEffect(() => () => clearTimeout(closeTimerRef.current), []);

  useOnClickOutside(containerRef, closePopup);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setDebouncedQuery("");
      setIsSearching(false);
      return;
    }
    setIsSearching(true);
    const t = setTimeout(() => {
      setDebouncedQuery(searchQuery.trim());
      setIsSearching(false);
    }, 200);
    return () => clearTimeout(t);
  }, [searchQuery]);

  const categories = useMemo(() => {
    const q = debouncedQuery.toLowerCase();
    if (!q) {
      return [
        {
          type: "course",
          label: "Python Course",
          items: [courseItem],
        },
        {
          type: "exercises",
          label: "Popular Python Exercises",
          items: exerciseItems.slice(0, 6),
        },
        {
          type: "chapters",
          label: "Chapters",
          items: chapterItems.slice(0, 4),
        },
      ];
    }

    const match = (item) =>
      `${item.header} ${item.subheader} ${item.keywords}`.toLowerCase().includes(q);

    const matchedCourse = match(courseItem) ? [courseItem] : [];
    const matchedExercises = exerciseItems.filter(match);
    const matchedChapters = chapterItems.filter(match);

    const list = [];
    if (matchedCourse.length > 0) {
      list.push({ type: "course", label: "Course", items: matchedCourse });
    }
    if (matchedExercises.length > 0) {
      list.push({
        type: "exercises",
        label: `Exercises (${matchedExercises.length})`,
        items: matchedExercises.slice(0, 12),
      });
    }
    if (matchedChapters.length > 0) {
      list.push({
        type: "chapters",
        label: `Chapters (${matchedChapters.length})`,
        items: matchedChapters,
      });
    }
    return list;
  }, [debouncedQuery, courseItem, exerciseItems, chapterItems]);

  const showNoResults = Boolean(debouncedQuery) && !isSearching && categories.length === 0;

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      closePopup();
      return;
    }
    if (e.key === "Enter" && categories.length > 0 && categories[0].items.length > 0) {
      router.push(categories[0].items[0].link);
      closePopup();
    }
  };

  return (
    <SearchDrawerStyled id="global-notification">
      <div className="notification-hub-outer-container">
        <div
          className={`notification-hub-container ${closing ? "slide-out" : ""}`}
          ref={containerRef}
        >
          <SearchDrawerHeaderStyled>
            <div className="search-drawer-input">
              <Search />
              <input
                placeholder="Search Python exercises, chapters..."
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="clear-button nes-pointer"
                  onClick={() => setSearchQuery("")}
                >
                  Clear
                </button>
              )}
            </div>
            <div className="search-drawer-close-icon nes-pointer" onClick={closePopup}>
              <Close />
            </div>
          </SearchDrawerHeaderStyled>

          <div className="catagories-wrapper">
            {isSearching && (
              <SearchLoaderStyled>
                <svg
                  className="spinner"
                  xmlns="http://www.w3.org/2000/svg"
                  width="29"
                  height="30"
                  viewBox="0 0 29 30"
                  fill="none"
                >
                  <path
                    d="M29 15C29 12.1322 28.1496 9.32874 26.5563 6.94423C24.963 4.55972 22.6984 2.70122 20.0489 1.60375C17.3994 0.506276 14.4839 0.219128 11.6712 0.778613C8.85847 1.3381 6.27481 2.71909 4.24695 4.74695C2.21909 6.77481 0.838099 9.35847 0.278613 12.1712C-0.280872 14.9839 0.00627612 17.8994 1.10375 20.5489C2.20122 23.1984 4.05972 25.463 6.44423 27.0563C8.82874 28.6496 11.6322 29.5 14.5 29.5V26.6355C12.1987 26.6355 9.94913 25.953 8.03569 24.6745C6.12225 23.396 4.6309 21.5788 3.75024 19.4527C2.86958 17.3266 2.63916 14.9871 3.08811 12.73C3.53707 10.473 4.64524 8.39974 6.27249 6.77249C7.89974 5.14524 9.97298 4.03707 12.23 3.58811C14.4871 3.13916 16.8266 3.36958 18.9527 4.25024C21.0788 5.1309 22.896 6.62225 24.1745 8.53569C25.453 10.4491 26.1355 12.6987 26.1355 15H29Z"
                    fill="#14ADFF"
                  />
                </svg>
                <p className="searching-for">Searching &ldquo;{searchQuery}&rdquo; ...</p>
              </SearchLoaderStyled>
            )}

            {showNoResults && (
              <SearchNoResultsStyled>
                <img src="/images/character_gifs/search.gif" alt="searching gif" />
                <p className="no-search-results">
                  Uh oh, we didn&apos;t find anything for <span>&ldquo;{debouncedQuery}&rdquo;</span>
                </p>
              </SearchNoResultsStyled>
            )}

            {!isSearching &&
              categories.map((cat) => (
                <SearchCatagoryStyled key={cat.type}>
                  <label className="catagory-label">{cat.label}</label>
                  <div className="results-wrapper">
                    {cat.items.map((item) => (
                      <Link
                        key={item.id}
                        href={item.link}
                        style={{ textDecoration: "none" }}
                        onClick={closePopup}
                      >
                        <SearchResultStyled>
                          <LazyImage
                            src={item.imgSrc}
                            className="search-result-img-wrapper"
                            alt={item.header}
                          />
                          <div className="result-copy">
                            <p className="result-copy-header">{item.header}</p>
                            <p className="result-copy-subheader">{item.subheader}</p>
                          </div>
                        </SearchResultStyled>
                      </Link>
                    ))}
                  </div>
                </SearchCatagoryStyled>
              ))}
          </div>
        </div>
      </div>
    </SearchDrawerStyled>
  );
}
