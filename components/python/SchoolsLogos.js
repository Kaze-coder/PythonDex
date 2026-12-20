import React, { useEffect, useRef } from "react";
import styled from "styled-components";
import { ORG_LOGOS } from "../../data/pythonCourseData";

function fadeColor({ theme }) {
  return theme.mode === "light" ? "253, 253, 253" : "2, 6, 23";
}

const SlidingLogosWrapper = styled.div`
  width: 100%;

  ${({ theme }) => theme.breakpoints.xs} {
    .outer-container {
      position: relative;
      overflow: hidden;
      .fader {
        z-index: 2;
        position: absolute;
        height: 100%;
        width: 50px;
        background-color: #0f1524;
      }
      .fader-left,
      .fader-right {
        position: absolute;
        top: 0px;
        height: 100%;
        width: 50px;
      }
      .fader-left {
        left: 0px;
        background: linear-gradient(
          to right,
          rgba(${fadeColor}, 1) 20%,
          rgba(${fadeColor}, 0) 80%
        );
      }
      .fader-right {
        right: 0px;
        background: linear-gradient(
          to left,
          rgba(${fadeColor}, 1) 20%,
          rgba(${fadeColor}, 0) 80%
        );
      }
    }
    .slider-track {
      display: flex;
      width: calc(250px * ${({ $logoCount }) => $logoCount} * 2);
      animation: schoolscarousel calc(${({ $logoCount }) => 6 * $logoCount}s)
        linear infinite;
      overflow: hidden;
      margin-left: -20rem;
    }
    .slider {
      transform: translateX(20%);
      transition: calc(${({ $logoCount }) => 6 * $logoCount}s) linear;
    }
    .image-container {
      width: 250px;
      display: flex;
      justify-content: center;
      align-items: center;
      img {
        width: 160px;
        height: auto;
      }
    }
    @keyframes schoolscarousel {
      0% {
        transform: translateX(0);
      }
      100% {
        transform: translateX(
          calc(250px * ${({ $logoCount }) => $logoCount} * -1)
        );
      }
    }
  }

  ${({ theme }) => theme.breakpoints.sm} {
    .outer-container {
      .fader {
        width: 250px;
      }
    }
    .slider-track {
      animation: schoolscarousel calc(${({ $logoCount }) => 4 * $logoCount}s)
        linear infinite;
    }
    .slider {
      transition: calc(${({ $logoCount }) => 4 * $logoCount}s) linear;
    }
    .image-container {
      width: 300px;
      margin: 0rem 2rem;
      img {
        width: 185px;
        min-width: 180px;
        max-width: 185px;
        height: auto;
      }
    }
  }

  .image-container {
    img {
      max-height: 100px;
      object-fit: contain;
    }
    img.seal-logo {
      width: 100px;
      min-width: 100px;
      max-width: 100px;
    }
    img.stacked-logo {
      width: 120px;
      min-width: 120px;
      max-width: 120px;
    }
    img.white-logo {
      filter: ${({ theme }) =>
        theme.mode === "light" ? "brightness(0)" : "none"};
    }
  }
`;

function SlidingLogos({ className, logos }) {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    function handleAnimationEnd() {
      track.style.transition = "none";
      track.style.transform = "translateX(0)";
      track.offsetWidth;
      track.style.transition = "";
    }
    track.addEventListener("animationiteration", handleAnimationEnd);
    return () =>
      track.removeEventListener("animationiteration", handleAnimationEnd);
  }, []);

  return (
    <SlidingLogosWrapper className={className} $logoCount={logos.length}>
      <div className="outer-container">
        <div className="fader fader-left" />
        <div className="fader fader-right" />
        <div className="slider">
          <div ref={trackRef} className="slider-track">
            {[...logos, ...logos].map((logo, idx) => (
              <div key={`${logo.className}-${idx}`} className="image-container">
                <img className={logo.className} src={logo.src} alt="" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlidingLogosWrapper>
  );
}

const SchoolsWrapper = styled.div`
  width: 100%;
  padding: 40px 0px;
  display: flex;
  flex-direction: column;
  gap: 40px;
  overflow: hidden;

  h3 {
    color: ${({ theme }) => theme.colors.text.primary};
    text-align: center;
    font-family: "PixelGridM";
    font-size: 24px;
    font-weight: 700;
    line-height: 140%;
    letter-spacing: 0.72px;
    padding: 0rem 1rem;
  }
`;

export default function SchoolsLogos({
  heading = "Trusted by teachers from",
  logos = ORG_LOGOS,
}) {
  return (
    <SchoolsWrapper>
      <h3>{heading}</h3>
      <SlidingLogos logos={logos} />
    </SchoolsWrapper>
  );
}
