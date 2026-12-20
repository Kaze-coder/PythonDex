import React, { useState, useEffect } from "react";
import styled from "styled-components";
import PixelContainer from "../ui/PixelContainer";

const ProgressItem = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  p {
    margin: 0px;
  }
  .stats-and-bar {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 8px;
    .title-container {
      display: flex;
      justify-content: space-between;
      .name {
        color: ${({ theme }) =>
          theme.mode === "dark"
            ? theme.colors.palette.grey["50"]
            : theme.colors.palette.grey["950"]};
        font-family: "Mulish", sans-serif;
        font-size: 14px;
        font-style: normal;
        font-weight: 700;
        line-height: 150%;
      }
      .nums {
        color: ${({ theme }) =>
          theme.mode === "dark"
            ? theme.colors.palette.grey["400"]
            : theme.colors.palette.grey["500"]};
        text-align: center;
        font-family: "Mulish", sans-serif;
        font-size: 12px;
        font-style: normal;
        font-weight: 700;
        line-height: 150%;
      }
    }
    .progress-bar {
      width: 100%;
      height: 12px;
      transition: background 0.1s ease;
    }
  }
`;

export default function CourseIndividualProgress({
  svg,
  title,
  num1,
  num2,
  darkTheme,
}) {
  const targetPercent = num2 ? Math.min(100, (num1 / num2) * 100) : 0;
  const [animatedPercent, setAnimatedPercent] = useState(0);

  useEffect(() => {
    let rafId;
    let startTime;
    rafId = requestAnimationFrame(function animateProgress(timestamp) {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const current = Math.min((elapsed / 1000) * targetPercent, targetPercent);
      setAnimatedPercent(current);
      if (current < targetPercent) {
        rafId = requestAnimationFrame(animateProgress);
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, [targetPercent]);

  return (
    <ProgressItem>
      {svg}
      <div className="stats-and-bar">
        <div className="title-container">
          <p className="name">{title}</p>
          <p className="nums">
            {num1} / {num2}
          </p>
        </div>
        <PixelContainer
          borderColor="475569"
          className="progress-bar"
          style={{
            background: `linear-gradient(to right, ${
              targetPercent === 100 ? "#A3E635" : "#FDE047"
            } ${animatedPercent}%, ${
              darkTheme ? "#1E293B" : "#F1F5F9"
            } ${animatedPercent}%)`,
          }}
        />
      </div>
    </ProgressItem>
  );
}
