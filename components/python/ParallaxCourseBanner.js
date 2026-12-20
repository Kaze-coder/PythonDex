import React, { useState, useEffect, useRef, useCallback } from "react";
import styled from "styled-components";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  useSelector,
  useDispatch,
  selectCourseUrl,
  selectResumeLink,
  selectLoadingForSignedInUser,
  selectIsSignedIn,
  selectIsCourseStarted,
  setModalAction,
} from "../../store/AppStoreContext";
import useWindowSize from "../../hooks/useWindowSize";
import DifficultyTag from "../ui/DifficultyTag";
import PixelButton from "../ui/PixelButton";
import CoursePrereqInfo from "./CoursePrereqInfo";

const StyledMain = styled.main`
  margin-top: 3.8rem;
  background-image: ${({ $background }) => `url(${$background})`};
  image-rendering: pixelated;
  background-repeat: repeat-x;
  height: fit-content;
  background-position-y: 100%;
  background-size: auto 200px;
  align-content: flex-start;
  .inner-layer {
    height: inherit;
    width: inherit;
    background-image: ${({ $foreground }) => `url(${$foreground})`};
    background-repeat: no-repeat;
    background-position-y: 100%;
    background-position-x: ${({ $courseName }) =>
      $courseName === "javascript" ? "55%" : $courseName === "sql" ? "75%" : "35%"};
    background-size: auto 200px;
  }
  .third-layer {
    width: inherit;
    height: inherit;
    background: linear-gradient(
      180deg,
      rgba(2, 6, 23, 0.5) 60%,
      rgba(2, 6, 23, 0.6) 70%,
      rgba(2, 6, 23, 0.5)
    );
  }
  .banner-container {
    display: flex;
    flex-direction: column;
    padding: 32px 0;
    width: 100%;
    align-items: center;
    gap: 16px;
    height: 100%;
    h2,
    p {
      margin: 0px;
    }
    h2 {
      color: #fff;
      text-shadow: 4px 5px 0px rgba(2, 6, 23, 0.8);
      font-weight: 700;
      font-family: "PixelGridM";
      font-size: 32px;
      text-align: center;
    }
    p {
      color: #fff;
      font-weight: 700;
      font-family: "Mulish", sans-serif;
      font-size: 16px;
      text-align: center;
    }
    .action-button {
      width: 100%;
      margin: 8px 0 0;
    }
    > a {
      text-decoration: none;
      color: inherit;
      width: 100%;
    }
  }
  .difficulty-container {
    display: flex;
    align-items: center;
    gap: 8px;
    font-family: "Mulish", sans-serif;
    .diff-tag {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 5px 15px;
      border: 1px solid #cbd5e1;
      width: fit-content;
      border-radius: 100px;
      p {
        color: #cbd5e1;
        font-size: 12px;
        font-weight: 700;
        line-height: normal;
        letter-spacing: 1.68px;
        text-transform: uppercase;
      }
    }
    span {
      color: #fff;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 1.68px;
      text-transform: uppercase;
    }
  }

  ${({ theme }) => theme.breakpoints.sm} {
    background-repeat: repeat;
    height: 474px;
    background-position-x: 350px;
    background-size: auto 100%;
    .inner-layer {
      background-size: auto 100%;
    }
    .third-layer {
      background: linear-gradient(
        270deg,
        rgba(2, 6, 23, 0) 1.08%,
        rgba(2, 6, 23, 0.6) 70.19%
      );
    }
    .banner-container {
      padding-top: 0px;
      padding-left: 1.5rem;
      max-width: ${({ $bannerWidth }) => `${$bannerWidth}px`};
      align-items: start;
      gap: 24px;
      height: fit-content;
      h2 {
        font-size: 48px;
        text-align: start;
        letter-spacing: 0.1rem;
      }
      p {
        font-size: 18px;
        text-align: start;
      }
      .action-button {
        width: fit-content;
      }
    }
  }
`;

const StyledContainer = styled.div`
  margin: 0px 16px;
  height: 100%;
  display: flex;
  align-items: center;
  max-width: 100%;
  ${({ theme }) => theme.breakpoints.md} {
    margin: 0px 24px;
  }
  ${({ theme }) => theme.breakpoints.lg} {
    margin: 0 auto;
    max-width: 1152px;
  }
`;

export default function ParallaxCourseBanner({
  courseDescription,
  tags = [],
  courseName,
  internalCourseName,
  bannerProps,
  bannerWidth = 800,
  enrollment,
}) {
  const dispatch = useDispatch();
  const router = useRouter();
  const courseUrl = useSelector(selectCourseUrl(internalCourseName));
  const resumeLink = useSelector(selectResumeLink({ courseName: internalCourseName }));
  const loadingSignedInUser = useSelector(selectLoadingForSignedInUser);
  const isSignedIn = useSelector(selectIsSignedIn);
  const isCourseStarted = useSelector(selectIsCourseStarted({ courseName: internalCourseName }));

  const [hasToken, setHasToken] = useState(false);
  const [baseWidth, setBaseWidth] = useState(null);
  const [offset, setOffset] = useState(0);
  const [bgLoaded, setBgLoaded] = useState(false);
  const [headerCheckFlag, setHeaderCheckFlag] = useState(false);
  const [headerChecks, setHeaderChecks] = useState(0);
  const bannerRef = useRef(null);
  const bgImgRef = useRef(null);
  const { width } = useWindowSize();

  useEffect(() => {
    if (bgImgRef.current?.complete && bgImgRef.current?.naturalWidth > 0) {
      setBgLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined" && document.cookie.includes("codedextoken=")) {
      setHasToken(true);
    }
  }, []);

  useEffect(() => {
    if (baseWidth === null) {
      setBaseWidth(1728);
    }
  }, [baseWidth, width]);

  useEffect(() => {
    if (offset === null || baseWidth === null) return;
    const divisor = width > 2600 ? 2 : 1.7;
    setOffset((width - baseWidth) / divisor);
  }, [width, offset, baseWidth]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    function checkHeader() {
      let val = false;
      try {
        val = window.localStorage.getItem("headercheck") === "true";
      } catch {}
      if (val) {
        setHeaderCheckFlag(true);
      } else if (headerChecks <= 5) {
        setTimeout(checkHeader, 1000);
        setHeaderChecks((c) => c + 1);
      }
    }
    checkHeader();
  }, [headerChecks, isSignedIn]);

  useEffect(() => {
    if (hasToken) setHasToken(loadingSignedInUser);
    if (!isSignedIn) {
      const t = setTimeout(() => setHasToken(false), 5000);
      return () => clearTimeout(t);
    }
  }, [isSignedIn, loadingSignedInUser, hasToken, router.asPath]);

  useEffect(() => {
    if (baseWidth == null || width < 768) return;
    function handleScroll() {
      const el = document.getElementById("parallax-banner");
      if (el) {
        el.style.backgroundPosition = `${offset - bannerProps.foregroundOffSet}px ${
          window.scrollY / 8
        }px`;
      }
    }
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [offset, bannerProps.foregroundOffSet, baseWidth, width]);

  const openCutsceneModal = useCallback(
    (e) => {
      if (!isCourseStarted) {
        e?.preventDefault?.();
        dispatch(
          setModalAction({
            type: "courseCutscene",
            status: "show",
            properties: {
              courseName: internalCourseName,
              type: "startCourse",
              linkTo: `${courseUrl}/${resumeLink}`,
            },
          })
        );
      }
    },
    [dispatch, internalCourseName, courseUrl, resumeLink, isCourseStarted]
  );

  const isDesktop = width >= 768;

  return (
    <>
      <Head key="course-banner-preloads">
        <link rel="preload" as="image" href={bannerProps.background} imageSrcSet={bannerProps.background} />
        <link rel="preload" as="image" href={bannerProps.foreground} imageSrcSet={bannerProps.foreground} />
      </Head>
      <StyledMain
        $background={bannerProps.background}
        $foreground={bannerProps.foreground}
        $courseName={internalCourseName}
        $bannerWidth={bannerWidth}
        style={{
          backgroundColor: bannerProps.backgroundcolor,
          backgroundPositionX: isDesktop
            ? `${offset === null ? 100 : offset + bannerProps.backgroundOffSet}px`
            : undefined,
        }}
      >
        <div
          id="parallax-banner"
          className="inner-layer"
          ref={bannerRef}
          style={{
            backgroundPosition: isDesktop
              ? `${offset === null ? 100 : offset - bannerProps.foregroundOffSet}px 0px`
              : undefined,
            filter: bgLoaded ? "none" : "blur(10px)",
            transition: "filter 0.5s",
          }}
        >
          <img
            ref={bgImgRef}
            src={bannerProps.background}
            alt={`${courseName} banner`}
            style={{ display: "none" }}
            onLoad={() => setBgLoaded(true)}
            fetchPriority="high"
          />
          <div className="third-layer">
            <StyledContainer>
              <div className="banner-container">
                <div className="difficulty-container">
                  <DifficultyTag level={tags.includes("intermediate") ? 2 : 1} darkOnly />
                  <span>COURSE</span>
                </div>
                <h2>{courseName}</h2>
                <p
                  dangerouslySetInnerHTML={{
                    __html:
                      width <= 450
                        ? courseDescription.replace(/<br \/>/g, "")
                        : courseDescription,
                  }}
                />
                {hasToken || (isSignedIn && loadingSignedInUser) ? (
                  <PixelButton variant="yellow" className="action-button">
                    Start Learning for Free
                  </PixelButton>
                ) : (
                  <Link href={`${courseUrl}/${resumeLink}`}>
                    <PixelButton
                      variant="yellow"
                      className="action-button"
                      onClick={openCutsceneModal}
                    >
                      {resumeLink?.startsWith("01")
                        ? headerCheckFlag
                          ? "Start Learning"
                          : "Start Learning for Free"
                        : "Resume Learning"}
                    </PixelButton>
                  </Link>
                )}
                <CoursePrereqInfo
                  internalCourseName={internalCourseName}
                  enrollment={enrollment}
                />
              </div>
            </StyledContainer>
          </div>
        </div>
      </StyledMain>
    </>
  );
}
