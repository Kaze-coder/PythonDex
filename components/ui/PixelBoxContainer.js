import React from "react";
import styled from "styled-components";
import { useSelector, selectColorMode } from "../../store/AppStoreContext";

const StyledBox = styled.div`
  border-image-outset: 0px;
  border-image-repeat: stretch;
  border-image-slice: 2;
  border-image-width: 4px;
  border-style: solid;
  border-width: 0px;
  border-image-source: ${({ borderColor }) =>
    `url("data:image/svg+xml,%3Csvg width='6' height='6' viewBox='0 0 6 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cg clip-path='url(%23clip0_183_5329)'%3E%3Cpath d='M2 0H3V1H2V0ZM3 0H4V1H3V0ZM1 1H2V2H1V1ZM4 1H5V2H4V1ZM0 2H1V3H0V2ZM5 2H6V3H5V2ZM0 3H1V4H0V3ZM5 3H6V4H5V3ZM1 4H2V5H1V4ZM4 4H5V5H4V4ZM2 5H3V6H2V5ZM3 5H4V6H3V5Z' fill='%23${borderColor}'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='clip0_183_5329'%3E%3Crect width='6' height='6' fill='white'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E%0A")`};

  position: relative;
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
`;

export default function PixelBoxContainer({
  children,
  className = "",
  borderColor = null,
  ...rest
}) {
  const colorMode = useSelector(selectColorMode) || "dark";
  const resolved =
    borderColor === null
      ? colorMode === "dark"
        ? "475569"
        : "CBD5E1"
      : borderColor.replace("#", "");

  return (
    <StyledBox className={className} borderColor={resolved} {...rest}>
      {children}
    </StyledBox>
  );
}
