import React from "react";
import styled, { css } from "styled-components";
import { useSelector, selectColorMode } from "../../store/AppStoreContext";

const pixelBorder = css`
  border-image-outset: 0px;
  border-image-repeat: stretch;
  border-image-slice: 3;
  border-image-width: 6px;
  border-style: solid;
  border-width: 0px;
  border-image-source: ${({ borderColor }) =>
    `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='8' viewBox='0 0 8 8'%3E%3Cpath fill-rule='evenodd' d='M4 0H3V1H2V2H1V3H0V5H1V6H2V7H3V8H5V7H6V6H7V5H8V3H7V2H6V1H5V0ZM5 1V2H6V3H7V5H6V6H5V7H3V6H2V5H1V3H2V2H3V1Z' fill='%23${borderColor}'/%3E%3C/svg%3E")`};
`;

const OverlayBorder = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  ${pixelBorder}
`;

const StyledContainer = styled.div`
  ${({ $overlayBorder }) => !$overlayBorder && pixelBorder}

  position: relative;
  clip-path: polygon(
    6px 0px,
    6px 2px,
    4px 2px,
    4px 4px,
    2px 4px,
    2px 6px,
    0px 6px,
    0px 8px,
    0px calc(100% + -6px),
    2px calc(100% + -6px),
    2px calc(100% + -4px),
    4px calc(100% + -4px),
    4px calc(100% + -2px),
    6px calc(100% + -2px),
    6px calc(100% + 0px),
    8px calc(100% + 0px),
    calc(100% + -6px) calc(100% - 0px),
    calc(100% + -6px) calc(100% - 2px),
    calc(100% + -4px) calc(100% - 2px),
    calc(100% + -4px) calc(100% - 4px),
    calc(100% + -2px) calc(100% - 4px),
    calc(100% + -2px) calc(100% - 6px),
    calc(100% + 0px) calc(100% - 6px),
    calc(100% + 0px) calc(100% - 8px),
    calc(100% - 0px) 6px,
    calc(100% - 2px) 6px,
    calc(100% - 2px) 4px,
    calc(100% - 4px) 4px,
    calc(100% - 4px) 2px,
    calc(100% - 6px) 2px,
    calc(100% - 6px) 0px,
    calc(100% - 8px) 0px
  );
`;

export default function PixelContainer({
  children,
  className = "",
  borderColor = "000000",
  overlayBorder = false,
  ...rest
}) {
  const colorMode = useSelector(selectColorMode) || "dark";
  let resolvedBorder =
    borderColor === "000000"
      ? colorMode === "dark"
        ? "475569"
        : "CBD5E1"
      : borderColor;
  resolvedBorder = resolvedBorder.replace("#", "");

  return (
    <StyledContainer
      className={className}
      borderColor={resolvedBorder}
      $overlayBorder={overlayBorder}
      {...rest}
    >
      {children}
      {overlayBorder && <OverlayBorder borderColor={resolvedBorder} />}
    </StyledContainer>
  );
}
