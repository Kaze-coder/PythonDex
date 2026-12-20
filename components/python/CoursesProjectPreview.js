import React, { useState } from "react";
import styled, { keyframes } from "styled-components";
import PixelBoxContainer from "../ui/PixelBoxContainer";
import { PYTHON_PROJECT_PREVIEW } from "../../data/pythonCourseData";

const flash = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
`;

const PreviewSection = styled.div`
  background: #1e293b;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? theme.colors.palette.grey["800"]
      : theme.colors.palette.grey["100"]};
  padding: 48px 0px 64px 0px;
  ${({ theme }) => theme.breakpoints.xs} {
    margin-top: 48px;
  }
  ${({ theme }) => theme.breakpoints.sm} {
    margin-top: 0px;
  }
  p {
    margin: 0px;
  }
  .container {
    display: flex;
    flex-direction: column;
    gap: 32px;
    .top-text-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 16px;
      .title {
        color: ${({ theme }) =>
          theme.mode === "dark"
            ? theme.colors.palette.grey["50"]
            : theme.colors.palette.grey["950"]};
        font-family: "PixelGridM";
        font-size: 32px;
        font-style: normal;
        font-weight: 700;
        line-height: 140%;
        letter-spacing: 0.96px;
        ${({ theme }) => theme.breakpoints.xs} {
          font-size: 24px;
        }
        ${({ theme }) => theme.breakpoints.sm} {
          font-size: 32px;
        }
      }
      .description-text {
        color: #cbd5e1;
        color: ${({ theme }) =>
          theme.mode === "dark"
            ? theme.colors.palette.grey["300"]
            : theme.colors.palette.grey["600"]};
        font-family: "Mulish", sans-serif;
        font-size: 18px;
        font-weight: 500;
        line-height: 150%;
      }
    }
    .selector-preview {
      ${({ theme }) => theme.breakpoints.xs} {
        display: flex;
        flex-direction: column-reverse;
        align-items: center;
        gap: 32px;
      }
      ${({ theme }) => theme.breakpoints.sm} {
        gap: 32px;
        display: grid;
        grid-template-columns: 3.75fr 4fr;
      }
      ${({ theme }) => theme.breakpoints.md} {
        gap: 48px;
      }
      .selector {
        padding: 4px;
        .inner-selector-container {
          height: 100%;
          padding: 18px;
          background: ${({ theme }) =>
            theme.mode === "dark"
              ? theme.colors.palette.grey["900"]
              : theme.colors.palette.grey["50"]};
          .options {
            display: flex;
            flex-direction: column;
            gap: 12px;
            .option {
              display: flex;
              align-items: center;
              gap: 12px;
              p {
                padding: 8px 0px;
                color: ${({ theme }) =>
                  theme.mode === "dark"
                    ? theme.colors.palette.grey["50"]
                    : theme.colors.palette.grey["950"]};
                font-family: "PixelGridS";
                font-size: 16px;
                font-style: normal;
                font-weight: 700;
                line-height: 140%;
                letter-spacing: 0.48px;
              }
              .selected-svg {
                animation: ${flash} 1s infinite;
              }
            }
          }
        }
      }
      .tv-screen {
        flex: 1;
        height: 394px;
        min-height: 320px;
        padding: 2px 2px;
        background: #020617;
        background: ${({ theme }) =>
          theme.mode === "dark"
            ? theme.colors.palette.grey["950"]
            : theme.colors.palette.grey["50"]};
        display: flex;
        flex-direction: column;
        ${({ theme }) => theme.breakpoints.xs} {
          max-width: 400px;
          min-height: 320px;
          max-height: 320px;
        }
        ${({ theme }) => theme.breakpoints.sm} {
          max-width: 100%;
          min-height: 394px;
          max-height: 394px;
        }
        ${({ theme }) => theme.breakpoints.md} {
          max-width: none;
        }
        .top-bar {
          padding: 8px;
          background: #0f172a;
          background: ${({ theme }) =>
            theme.mode === "dark"
              ? theme.colors.palette.grey["900"]
              : theme.colors.palette.grey["50"]};
          border-bottom: 2px solid #64748b;
          height: fit-content;
          padding: 8px;
          clip-path: polygon(
            2px 0px,
            2px 0px,
            2px 0px,
            2px 2px,
            0px 2px,
            0px 100%,
            100% 100%,
            100% calc(100% - 2px),
            100% calc(100% - 2px),
            100% 2px,
            calc(100% - 2px) 2px,
            calc(100% - 2px) 2px,
            calc(100% - 2px) 2px,
            calc(100% - 2px) 0px
          );
        }
        .image-container {
          flex: 1;
          overflow: hidden;
          img {
            flex: 1;
            height: 100%;
            width: 100%;
            object-fit: cover;
            ${({ theme }) => theme.breakpoints.xs} {
              min-height: 320px;
            }
            ${({ theme }) => theme.breakpoints.sm} {
              min-height: 394px;
            }
            ${({ theme }) => theme.breakpoints.md} {
              min-height: 200px;
            }
          }
          clip-path: polygon(
            0px 0px,
            0px 2px,
            0px calc(100% - 2px),
            2px calc(100% - 2px),
            2px calc(100% - 2px),
            2px 100%,
            calc(100% - 2px) 100%,
            calc(100% - 2px) calc(100% - 2px),
            calc(100% - 2px) calc(100% - 2px),
            100% calc(100% - 2px),
            100% 2px,
            calc(100% - 0px) 0px
          );
        }
      }
    }
  }
`;

const Container = styled.div`
  margin: 0 auto;
  ${({ theme }) => theme.breakpoints.xs} {
    max-width: 100%;
    margin: 0px 16px;
  }
  ${({ theme }) => theme.breakpoints.md} {
    max-width: 100%;
    margin: 0px 24px;
  }
  ${({ theme }) => theme.breakpoints.lg} {
    margin: 0 auto;
    max-width: 1152px;
  }
`;

const PREVIEW_DATA = {
  python: {
    description: (
      <>
        {PYTHON_PROJECT_PREVIEW.description[0]}
        <br />
        {PYTHON_PROJECT_PREVIEW.description[1]}
      </>
    ),
    images: PYTHON_PROJECT_PREVIEW.images,
  },
};

export default function CoursesProjectPreview({
  darkTheme,
  internalCourseName = "python",
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);

  if (!(internalCourseName in PREVIEW_DATA)) return null;
  const preview = PREVIEW_DATA[internalCourseName];

  return (
    <PreviewSection>
      <Container className="container">
        <div className="top-text-container">
          <p className="title">What you'll build</p>
          <p className="description-text">{preview.description}</p>
        </div>
        <div className="selector-preview">
          <PixelBoxContainer
            borderColor={darkTheme ? "64748B" : "94A3B8"}
            className="selector"
          >
            <PixelBoxContainer
              borderColor={darkTheme ? "64748B" : "94A3B8"}
              className="inner-selector-container"
            >
              <div className="options">
                {preview.images.map((item, idx) => (
                  <div
                    key={item.content}
                    className="option nes-pointer"
                    onClick={() => {
                      setSelectedIndex(idx);
                      setHasInteracted(true);
                    }}
                  >
                    <div style={{ width: "24px", flexShrink: "0" }}>
                      {selectedIndex === idx && (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          className={hasInteracted ? "selected-svg" : ""}
                        >
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M8 21H10V19H12V17H14V15H16V13H18V11H16V9H14V7H12V5H10V3H8V21Z"
                            fill={darkTheme ? "white" : "black"}
                          />
                        </svg>
                      )}
                    </div>
                    <p>{item.content}</p>
                  </div>
                ))}
              </div>
            </PixelBoxContainer>
          </PixelBoxContainer>
          <PixelBoxContainer
            borderColor={darkTheme ? "64748B" : "94A3B8"}
            className="tv-screen"
          >
            <div className="top-bar">
              {[0, 1, 2].map((dot) => (
                <svg
                  key={dot}
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12.75 2.25H5.25V3.75H3.75V5.25H2.25V12.75H3.75V14.25H5.25V15.75H12.75V14.25H14.25V12.75H15.75V5.25H14.25V3.75H12.75V2.25ZM12.75 3.75V5.25H14.25V12.75H12.75V14.25H5.25V12.75H3.75V5.25H5.25V3.75H12.75Z"
                    fill={darkTheme ? "#64748B" : "#94A3B8"}
                  />
                </svg>
              ))}
            </div>
            <div className="image-container">
              <img src={preview.images[selectedIndex].img} alt="image" />
            </div>
          </PixelBoxContainer>
        </div>
      </Container>
    </PreviewSection>
  );
}
