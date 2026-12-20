import React from "react";
import styled from "styled-components";
import useCountdownTimer from "../../hooks/useCountdownTimer";

const CountdownWrap = styled.div`
  &.countdown {
    line-height: 1;
    align-items: center;
    gap: 8px;
    ${({ theme }) => theme.breakpoints.xs} {
      display: none;
    }
    ${({ theme }) => theme.breakpoints.sm} {
      display: flex;
    }
    color: ${({ theme }) =>
      theme.mode === "dark"
        ? theme.colors.palette.grey["300"]
        : theme.colors.palette.grey["600"]};
    font-family: "Mulish", sans-serif;
    font-size: 20px;
  }
`;

function formatWithLeadingZero(val) {
  return String(val).padStart(2, "0");
}

export default function ChapterReleaseCountdown({ data }) {
  const timeLeft = useCountdownTimer(data?.date);

  return (
    <CountdownWrap className="countdown">
      <span>{data?.text}</span>
      {data?.date && (
        <div>
          <span>{timeLeft.days}:</span>
          <span>{formatWithLeadingZero(timeLeft.hours)}:</span>
          <span>{formatWithLeadingZero(timeLeft.minutes)}:</span>
          <span>{formatWithLeadingZero(timeLeft.seconds)}</span>
        </div>
      )}
    </CountdownWrap>
  );
}
