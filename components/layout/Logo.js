import React, { useEffect, useState } from "react";
import styled from "styled-components";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  useSelector,
  selectIsSignedIn as selectIsLoggedIn,
  selectIsClub as selectIsClubMember,
} from "../../store/AppStoreContext";
import useWindowSize from "../../hooks/useWindowSize";

const StyledLogo = styled.h2`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  margin: 0;
  margin-left: 0.4rem;

  a.global-logo {
    display: flex;
    align-items: center;
    gap: 12px;
    color: ${({ theme }) => theme.colors.text.primary};
    text-decoration: none;
    font-family: "PixelGridM";
    font-size: 24px;
    transition: color 0.6s;
    margin-top: 1px;
    letter-spacing: 0.1px;
  }

  a.global-logo:hover {
    transition: 0.4s;
  }

  span.club-notification {
    cursor: default;
    font-family: "Mulish", sans-serif;
    position: relative;
    color: black;
    background: linear-gradient(
      242deg,
      #a3e635 0%,
      #2cbaff 33%,
      #be53ff 66%,
      #ff7286 100%
    );
    background-size: 400% 100%;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: rainbow 10s ease-in-out infinite;
    font-weight: 900;
    margin-left: 0.1rem;
    font-size: 13px;
    transform: translateY(-3px);

    ${({ theme }) => theme.breakpoints.md} {
      margin-left: 0.3rem;
    }
  }

  @keyframes rainbow {
    0% {
      background-position: 100% 50%;
    }
    25% {
      background-position: 0% 20%;
    }
    50% {
      background-position: 100% 50%;
    }
    75% {
      background-position: 0% 60%;
    }
    100% {
      background-position: 100% 50%;
    }
  }

  img {
    width: 24px;
    height: 26px;
    z-index: 100;
    margin-top: -0.6px;
  }

  .image-container img {
    animation: spin 0.9s ease-in-out;
  }

  @keyframes spin {
    0% {
      transform: rotateY(0);
    }
    50% {
      transform: rotateY(1turn) translateY(-20px);
    }
    100% {
      transform: rotateY(1turn) translateY(0px);
    }
  }

  &.short-logo {
    img {
      margin-top: -0.3rem;
      width: 37px;
      height: 40.5px;
      flex-shrink: 0;
    }
  }

  ${({ theme }) => theme.breakpoints.sm} {
    margin-left: -0.6rem;

    img {
      width: 23px;
      height: 26px;
      margin-top: -1px;
    }
  }

  ${({ theme }) => theme.breakpoints.md} {
    margin-left: 0.2rem;
  }
`;

export default function Logo({ leShortLogo = false, learningEnv = "general", exerciseInfo = {} }) {
  const isClubMember = useSelector(selectIsClubMember);
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const [spinning, setSpinning] = useState(false);
  const { width } = useWindowSize();
  useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (typeof document !== "undefined") {
        const img = document.querySelector("img.logo-image");
        if (img) img.classList.add("animate");
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const showText = width === 0 || width > 400;
  const inCourse = learningEnv && learningEnv !== "general" && learningEnv !== "community" && learningEnv !== "lumi";

  if (leShortLogo || inCourse) {
    return (
      <StyledLogo className="short-logo" style={{ gap: "12px" }}>
        <Link href="/python" className="global-logo" title="Back to The Legend of Python">
          <img
            src="/images/coin-cropped.png"
            alt="coin logo"
            className="short-logo"
          />
        </Link>
        {exerciseInfo?.title && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontFamily: '"Mulish", sans-serif',
              fontSize: "14px",
              fontWeight: 700,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            <Link
              href="/python"
              style={{
                color: "#94A3B8",
                textDecoration: "none",
              }}
            >
              Python
            </Link>
            <span style={{ color: "#64748B" }}>/</span>
            <span style={{ color: "inherit" }}>{exerciseInfo.title}</span>
          </div>
        )}
      </StyledLogo>
    );
  }

  return (
    <StyledLogo className="nes-pointer notranslate" translate="no">
      <Link href={isLoggedIn ? "/python" : "/python"} className="global-logo">
        <div
          className={spinning ? "image-container" : ""}
          onMouseEnter={() => setSpinning(true)}
          onAnimationEnd={() => setSpinning(false)}
        >
          <img
            src="/images/coin-cropped.png"
            width="25px"
            height="28px"
            alt="coin logo"
            className="logo-image"
          />
        </div>
        {showText && <span className="logo-text">Codédex</span>}
      </Link>
      {showText && isClubMember && (
        <span className="club-notification" data-content="Club">
          Club
        </span>
      )}
    </StyledLogo>
  );
}
