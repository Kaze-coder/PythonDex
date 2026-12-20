import React from "react";
import styled from "styled-components";

const InnerContainer = styled.div`
  margin: 0 auto;
  ${({ theme }) => theme.breakpoints.xs} {
    max-width: 100%;
  }
  ${({ theme }) => theme.breakpoints.md} {
    max-width: 85vw;
  }
  ${({ theme }) => theme.breakpoints.lg} {
    max-width: 1152px;
  }
`;

export default function OuterAppContainer({ children, className }) {
  return (
    <div className="outer-app-container-div">
      <InnerContainer className={className}>{children}</InnerContainer>
    </div>
  );
}
