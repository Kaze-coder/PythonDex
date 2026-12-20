import React from "react";
import styled from "styled-components";
import PixelBoxContainer from "./PixelBoxContainer";
import Typewriter from "./Typewriter";
import useWindowSize from "../../hooks/useWindowSize";
import { useSelector, selectColorMode } from "../../store/AppStoreContext";

function TriangleArrow({ outLine = "#CBD5E1", fill = "#F1F5F9", lightModeOnly = false, ...rest }) {
  const colorMode = useSelector(selectColorMode) || "dark";
  const isDark = colorMode === "dark";
  const resolvedFill = fill || (isDark ? (lightModeOnly ? "#F1F5F9" : "#1E293B") : "#F1F5F9");
  const resolvedOutline = outLine || (isDark ? (lightModeOnly ? "#CBD5E1" : "#475569") : "#CBD5E1");

  return (
    <svg
      width="22"
      height="12"
      viewBox="0 0 22 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2H10V4H8V6H6V8H4V10H2V12H20V10H18V8H16V6H14V4H12V2Z"
        fill={resolvedFill}
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10 0H12V2H10V0ZM8 4V2H10V4H8ZM6 6V4H8V6H6ZM4 8V6H6V8H4ZM2 10H4V8H2V10ZM2 10V12H0V10H2ZM14 4H12V2H14V4ZM16 6H14V4H16V6ZM18 8H16V6H18V8ZM20 10H18V8H20V10ZM20 10H22V12H20V10Z"
        fill={resolvedOutline}
      />
    </svg>
  );
}

const ObMessageWrapper = styled.div`
  width: 100%;
  position: relative;
  flex: 1;

  &.first-scene {
    ${(props) => props.theme.breakpoints.xs} {
      width: 100%;
      .triangle-arrow {
        position: absolute;
        left: 50%;
        transform: translate(-50%, 0%);
        z-index: 1;

        ${(props) => props.theme.breakpoints.xs} {
          top: -10px;
        }

        ${(props) => props.theme.breakpoints.sm} {
          top: -8.5px;
        }
      }
    }

    ${(props) => props.theme.breakpoints.sm} {
      width: 679px;

      .triangle-arrow {
        transform: translate(-50%, -1.4px);
      }
    }
  }

  .message-container {
    background: ${(props) =>
      props.isDark
        ? props.theme.colors.palette.grey["800"]
        : props.theme.colors.palette.grey["100"]};
    min-height: 60px;
    .python-typewriter {
      all: unset;
      margin: 0px;

      span {
        margin: 0px;
        color: ${(props) =>
          props.isDark
            ? props.theme.colors.palette.grey["50"]
            : props.theme.colors.palette.grey["950"]};
        font-family: "PixelGridS";
        font-size: 16px;
        font-style: normal;
        font-weight: 700;
        line-height: 164%;
        letter-spacing: 0.48px;

        text-shadow: 0 2px 0
          ${(props) =>
            props.isDark
              ? props.theme.colors.palette.grey["700"]
              : props.theme.colors.palette.grey["200"]};

        strong {
          font-family: "PixelGridM";
        }
      }

      .python-typewriter-cursor {
        display: none;
      }
    }
  }

  .triangle-arrow {
    position: absolute;
    left: -15px;
    top: 50%;
    transform: translateY(-50%) rotate(-90deg);
    z-index: 1;
  }
`;

export default function ObMessage({
  message,
  children = null,
  firstScene = false,
  height = "auto",
  lightModeOnly = false,
  typingSpeed = 25,
  setAction = () => {},
}) {
  const colorMode = useSelector(selectColorMode) || "dark";
  const isDark = !lightModeOnly && colorMode === "dark";
  const windowSize = useWindowSize();
  const isMobile = (windowSize.width ?? 1200) < 768;

  return (
    <ObMessageWrapper
      key={message}
      isDark={isDark}
      className={firstScene || isMobile ? "first-scene" : "default-styles"}
    >
      <TriangleArrow
        className="triangle-arrow"
        lightModeOnly={lightModeOnly}
        outLine=""
        fill=""
      />
      <PixelBoxContainer
        className="message-container"
        borderColor={isDark ? "475569" : "CBD5E1"}
        style={{
          padding: firstScene ? "24px" : "16px",
          minHeight: firstScene ? "76px" : height,
        }}
      >
        <Typewriter
          text={message}
          typingSpeed={typingSpeed}
          setAction={() => setAction()}
        />
        {children}
      </PixelBoxContainer>
    </ObMessageWrapper>
  );
}
