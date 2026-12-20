import React, { useState, useRef, useLayoutEffect, useEffect } from "react";
import styled from "styled-components";
import { BeatLoader } from "react-spinners";

const getSvgBorder = (hexWithoutHash) =>
  `url("data:image/svg+xml,%3Csvg width='6' height='6' viewBox='0 0 6 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cg clip-path='url(%23clip0_183_5329)'%3E%3Cpath d='M2 0H3V1H2V0ZM3 0H4V1H3V0ZM1 1H2V2H1V1ZM4 1H5V2H4V1ZM0 2H1V3H0V2ZM5 2H6V3H5V2ZM0 3H1V4H0V3ZM5 3H6V4H5V3ZM1 4H2V5H1V4ZM4 4H5V5H4V4ZM2 5H3V6H2V5ZM3 5H4V6H3V5Z' fill='%23${hexWithoutHash}'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='clip0_183_5329'%3E%3Crect width='6' height='6' fill='white'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E%0A")`;

const StyledPixelButton = styled.button`
  all: unset;
  background: none;
  border: none;
  box-sizing: border-box;
  padding: 10px 16px;
  padding-top: 8px;
  height: ${({ size }) => (size === "small" ? "42px" : "50px")};
  padding-bottom: 12px;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  letter-spacing: 0.03rem;
  cursor:
    url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAzElEQVRYR+2X0Q6AIAhF5f8/2jYXZkwEjNSVvVUjDpcrGgT7FUkI2D9xRfQETwNIiWO85wfINfQUEyxBG2ArsLwC0jioGt5zFcwF4OYDPi/mBYKm4t0U8ATgRm3ThFoAqkhNgWkA0jJLvaOVSs7j3qMnSgXWBMiWPXe94QqMBMBc1VZIvaTu5u5pQewq0EqNZvIEMCmxAawK0DNkay9QmfFNAJUXfgGgUkLaE7j/h8fnASkxHTz0DGIBMCnBeeM7AArpUd3mz2x3C7wADglA8BcWMZhZAAAAAElFTkSuQmCC)
      14 0,
    pointer;

  a {
    all: unset;
  }

  .before {
    perspective: 1000px;
    box-sizing: border-box;
    background: yellow;
    width: 100%;
    height: calc(100% - 4px);
    z-index: 1;
    left: 0px;
    top: 0px;
    padding: 10px 16px;
    border: none;
    border-image-outset: 0px;
    border-image-repeat: stretch;
    border-image-slice: 2;
    border-image-width: 4px;
    border-style: solid;
    border-width: 0px;
    border-image-source: url("data:image/svg+xml,%3Csvg width='6' height='6' viewBox='0 0 6 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cg clip-path='url(%23clip0_183_5329)'%3E%3Cpath d='M2 0H3V1H2V0ZM3 0H4V1H3V0ZM1 1H2V2H1V1ZM4 1H5V2H4V1ZM0 2H1V3H0V2ZM5 2H6V3H5V2ZM0 3H1V4H0V3ZM5 3H6V4H5V3ZM1 4H2V5H1V4ZM4 4H5V5H4V4ZM2 5H3V6H2V5ZM3 5H4V6H3V5Z' fill='black'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='clip0_183_5329'%3E%3Crect width='6' height='6' fill='white'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E%0A");
    position: absolute;
    clip-path: polygon(
      4px 0px,
      4px 2px,
      2px 2px,
      2px 4px,
      0px 4px,
      0px calc(100% - 4px),
      2px calc(100% - 4px),
      2px calc(100% - 2px),
      4px calc(100% - 2px),
      4px 100%,
      calc(100% - 4px) 100%,
      calc(100% - 4px) calc(100% - 2px),
      calc(100% - 2px) calc(100% - 2px),
      calc(100% - 2px) calc(100% - 4px),
      100% calc(100% - 4px),
      100% calc(100% - 4px),
      100% 4px,
      calc(100% - 2px) 4px,
      calc(100% - 2px) 2px,
      calc(100% - 4px) 2px,
      calc(100% - 4px) 0px
    );
    transition:
      0.1s transform,
      0.1s background;

    ${({ variant, theme, lightModeOnly }) => {
      switch (variant) {
        case "blue":
          return `
            background: ${theme.colors.palette.blue["500"]};
            border-color: ${theme.colors.palette.blue["800"]};
            border-image-source: ${getSvgBorder(theme.colors.paletteWithoutHash.blue["800"])};
          `;
        case "yellow":
          return `
            background: ${theme.colors.palette.yellow["400"]};
            border-color: ${theme.colors.palette.yellow["700"]};
            border-image-source: ${getSvgBorder(theme.colors.paletteWithoutHash.yellow["700"])};
          `;
        case "green":
          return `
            background: ${theme.colors.palette.green["400"]};
            border-color: ${theme.colors.palette.green["700"]};
            border-image-source: ${getSvgBorder(theme.colors.paletteWithoutHash.green["700"])};
          `;
        case "red":
          return `
            background: ${theme.colors.palette.red["500"]};
            border-color: ${theme.colors.palette.red["800"]};
            border-image-source: ${getSvgBorder(theme.colors.paletteWithoutHash.red["800"])};
          `;
        case "subtle":
          return `
            background: ${lightModeOnly ? "#FFFFFF" : theme.colors.semantic.background.grey.primary};
            border-color: ${theme.colors.semantic.border.grey.dark};
            border-image-source: ${getSvgBorder(theme.colors.semantic.border.grey.dark.slice(1))};
          `;
        default:
          return "";
      }
    }}
  }

  .after {
    box-sizing: border-box;
    background: orange;
    width: 100%;
    height: calc(100% - 6px);
    z-index: 0;
    left: 0px;
    top: 6px;
    border: none;
    border-image-outset: 0px;
    border-image-repeat: stretch;
    border-image-slice: 2;
    border-image-width: 4px;
    border-style: solid;
    border-width: 0px;
    border-image-source: url("data:image/svg+xml,%3Csvg width='6' height='6' viewBox='0 0 6 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cg clip-path='url(%23clip0_183_5329)'%3E%3Cpath d='M2 0H3V1H2V0ZM3 0H4V1H3V0ZM1 1H2V2H1V1ZM4 1H5V2H4V1ZM0 2H1V3H0V2ZM5 2H6V3H5V2ZM0 3H1V4H0V3ZM5 3H6V4H5V3ZM1 4H2V5H1V4ZM4 4H5V5H4V4ZM2 5H3V6H2V5ZM3 5H4V6H3V5Z' fill='black'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='clip0_183_5329'%3E%3Crect width='6' height='6' fill='white'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E%0A");
    position: absolute;
    clip-path: polygon(
      4px 0px,
      4px 2px,
      2px 2px,
      2px 4px,
      0px 4px,
      0px calc(100% - 4px),
      2px calc(100% - 4px),
      2px calc(100% - 2px),
      4px calc(100% - 2px),
      4px 100%,
      calc(100% - 4px) 100%,
      calc(100% - 4px) calc(100% - 2px),
      calc(100% - 2px) calc(100% - 2px),
      calc(100% - 2px) calc(100% - 4px),
      100% calc(100% - 4px),
      100% calc(100% - 4px),
      100% 4px,
      calc(100% - 2px) 4px,
      calc(100% - 2px) 2px,
      calc(100% - 4px) 2px,
      calc(100% - 4px) 0px
    );

    ${({ variant, theme }) => {
      switch (variant) {
        case "blue":
          return `
            background: ${theme.colors.palette.blue["700"]};
            border-color: ${theme.colors.palette.blue["800"]};
            border-image-source: ${getSvgBorder(theme.colors.paletteWithoutHash.blue["800"])};
          `;
        case "yellow":
          return `
            background: ${theme.colors.palette.yellow["600"]};
            border-color: ${theme.colors.palette.yellow["700"]};
            border-image-source: ${getSvgBorder(theme.colors.paletteWithoutHash.yellow["700"])};
          `;
        case "green":
          return `
            background: ${theme.colors.palette.green["600"]};
            border-color: ${theme.colors.palette.green["700"]};
            border-image-source: ${getSvgBorder(theme.colors.paletteWithoutHash.green["700"])};
          `;
        case "red":
          return `
            background: ${theme.colors.palette.red["700"]};
            border-color: ${theme.colors.palette.red["800"]};
            border-image-source: ${getSvgBorder(theme.colors.paletteWithoutHash.red["800"])};
          `;
        case "subtle":
          return `
            background: ${theme.colors.semantic.border.grey.medium};
            border-image-source: ${getSvgBorder(theme.colors.semantic.border.grey.dark.slice(1))};
          `;
        default:
          return "";
      }
    }}
  }

  &:active .before {
    transform: translateY(4px);
  }

  outline: none;
  &:focus {
    outline: none;
  }

  .btn-content {
    display: inline-block;
    white-space: nowrap;
    transition: 0.1s transform;
    user-select: none;
    color: black;
    font-family: "PixelGridS", sans-serif;
    font-weight: 400;
    font-size: ${({ theme, size }) => (size === "small" ? theme.fontSize.m : theme.fontSize.l)}px;
    line-height: 1.4;
    position: relative;
    z-index: 2;
  }

  &:active .btn-content {
    transform: translateY(4px);
    transition: 0.1s transform;
  }

  ${({ variant, theme, lightModeOnly }) => {
    switch (variant) {
      case "blue":
        return `
          &:hover .before {
            background: ${theme.colors.palette.blue["400"]};
          }
          &:active .before {
            background: ${theme.colors.palette.blue["600"]};
          }
          &:active .btn-content {
            text-shadow: none;
          }
          .btn-content {
            color: white;
            text-shadow: 0 2px 0 ${theme.colors.palette.blue["600"]};
            svg {
              filter: drop-shadow(0px 2px 0px ${theme.colors.palette.blue["600"]});
            }
          }
        `;
      case "yellow":
        return `
          &:hover .before {
            background: ${theme.colors.palette.yellow["300"]};
          }
          &:active .before {
            background: ${theme.colors.palette.yellow["500"]};
          }
          &:active .btn-content {
            text-shadow: none;
          }
          .btn-content {
            text-shadow: 0 2px 0 ${theme.colors.palette.yellow["500"]};
            svg {
              filter: drop-shadow(0px 2px 0px ${theme.colors.palette.yellow["500"]});
            }
          }
        `;
      case "green":
        return `
          &:hover .before {
            background: ${theme.colors.palette.green["300"]};
          }
          &:active .before {
            background: ${theme.colors.palette.green["500"]};
          }
          &:active .btn-content {
            text-shadow: none;
          }
          .btn-content {
            text-shadow: 0 2px 0 ${theme.colors.palette.green["500"]};
            svg {
              filter: drop-shadow(0px 2px 0px ${theme.colors.palette.green["500"]});
            }
          }
        `;
      case "red":
        return `
          &:hover .before {
            background: ${theme.colors.palette.red["400"]};
          }
          &:active .before {
            background: ${theme.colors.palette.red["600"]};
          }
          &:active .btn-content {
            text-shadow: none;
          }
          .btn-content {
            color: white;
            text-shadow: 0 2px 0 ${theme.colors.palette.red["600"]};
            svg {
              filter: drop-shadow(0px 2px 0px ${theme.colors.palette.red["500"]});
            }
          }
        `;
      case "subtle":
        return `
          &:hover .before {
            background: ${theme.colors.semantic.background.grey.tertiary};
          }
          &:active .before {
            background: ${theme.colors.semantic.border.grey.light};
          }
          &:active .btn-content {
            text-shadow: none;
          }
          .btn-content {
            color: ${lightModeOnly ? theme.lightTheme.colors.text.primary : theme.colors.text.primary};
            text-shadow: 0 2px 0 ${lightModeOnly ? theme.lightTheme.colors.border.grey.light : theme.colors.border.grey.light};
            svg {
              filter: drop-shadow(0px 2px 0px ${lightModeOnly ? theme.lightTheme.colors.border.grey : theme.colors.border.grey.light});
            }
          }
        `;
      default:
        return "";
    }
  }}

  ${({ disabled }) =>
    disabled
      ? `
    opacity: 40%;
    pointer-events: none;
  `
      : ""}
`;

export default function PixelButton({
  variant = "blue",
  size = "normal",
  lightModeOnly = false,
  disabled,
  children,
  className,
  isLoading = false,
  loadingColor,
  allowDoubleClick = false,
  clickDelay = 500,
  onClick,
  ...rest
}) {
  const [locked, setLocked] = useState(false);
  const timerRef = useRef(null);
  const contentRef = useRef(null);
  const widthRef = useRef(0);

  useLayoutEffect(() => {
    if (!isLoading && contentRef.current) {
      widthRef.current = contentRef.current.offsetWidth;
    }
  });

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = (e) => {
    if (disabled || isLoading || locked) {
      e.preventDefault();
      return;
    }
    if (!allowDoubleClick) {
      setLocked(true);
      timerRef.current = setTimeout(() => {
        setLocked(false);
      }, clickDelay);
    }
    onClick?.(e);
  };

  return (
    <StyledPixelButton
      disabled={disabled || isLoading}
      size={size}
      lightModeOnly={lightModeOnly}
      variant={variant}
      className={`${className ?? ""} nes-pointer ${disabled || isLoading ? "disabled" : ""}`}
      onClick={handleClick}
      {...rest}
    >
      <span className="before" />
      <span
        ref={contentRef}
        className="btn-content"
        style={
          isLoading
            ? { minWidth: widthRef.current, display: "flex", justifyContent: "center" }
            : undefined
        }
      >
        {isLoading ? (
          <BeatLoader size={10} color={loadingColor ?? "currentColor"} />
        ) : (
          children
        )}
      </span>
      <span className="after" />
    </StyledPixelButton>
  );
}
