import React, { useRef } from "react";
import styled from "styled-components";
import {
  useSelector,
  selectCourseBadges,
  selectBadgeDescriptions,
  selectUserCurrentCourseBadges,
} from "../../store/AppStoreContext";
import PixelContainer from "../ui/PixelContainer";
import { useTooltip } from "../ui/GlobalTooltipProvider";

const BadgesCard = styled(PixelContainer)`
  display: flex;
  flex-direction: column;
  padding: 24px;
  p {
    margin: 0px;
  }
  .title-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    .crouse-title {
      color: ${({ theme }) =>
        theme.mode === "dark"
          ? theme.colors.palette.grey["50"]
          : theme.colors.palette.grey["950"]};
      font-family: "Mulish", sans-serif;
      font-size: 18px;
      font-style: normal;
      font-weight: 700;
      line-height: 150%;
    }
    .badge-count {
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
  .description {
    margin-top: 4px;
    color: ${({ theme }) =>
      theme.mode === "dark"
        ? theme.colors.palette.grey["400"]
        : theme.colors.palette.grey["500"]};
    font-family: "Mulish", sans-serif;
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 150%;
  }
  .badge-list {
    margin-top: 16px;
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr;
    gap: 16px 36px;
    img {
      width: 32px;
      height: 32px;
    }
    .badge-hover {
      position: relative;
      width: fit-content;
      .hover {
        display: none;
      }
    }
    .badge-hover:hover {
      z-index: 20;
      .hover {
        display: block;
        font-family: "Work Sans", sans-serif;
        font-weight: 500;
        position: absolute;
        top: -40px;
        color: ${({ theme }) =>
          theme.mode === "dark"
            ? theme.colors.palette.grey["50"]
            : theme.colors.palette.grey["950"]};
        font-size: 13px;
        white-space: nowrap;
        padding: 7px 10px;
        border-radius: 7px;
        background: ${({ theme }) =>
          theme.mode === "dark"
            ? theme.colors.palette.grey["900"]
            : theme.colors.palette.grey["100"]};
        animation: slidein 0.2s ease-out;
        pointer-events: none;
        z-index: 1;
        right: 50%;
        transform: translateX(50%);
        @keyframes slidein {
          from {
            top: -35px;
          }
          to {
            top: -40px;
          }
        }
      }
    }
  }
`;

export default function CourseBadges({ internalCourseName, darkTheme }) {
  const { showTooltip, hideTooltip } = useTooltip();
  const badgeRefs = useRef({});
  const badges = useSelector(selectCourseBadges(internalCourseName));
  const badgeDescriptions = useSelector(
    selectBadgeDescriptions(internalCourseName)
  );
  const earnedBadges = useSelector(
    selectUserCurrentCourseBadges({ courseName: internalCourseName })
  );

  return (
    <BadgesCard borderColor={darkTheme ? "475569" : "CBD5E1"}>
      <div className="title-container">
        <p className="crouse-title">Course Badges</p>
        <p className="badge-count">
          {earnedBadges?.length} / {badges?.length}
        </p>
      </div>
      <p className="description">
        Complete a chapter to earn a badge – collect 'em all!
      </p>
      <div className="badge-list">
        {badges.map((badgeKey) => {
          const title = badgeDescriptions[badgeKey];
          const isEarned = earnedBadges?.includes(badgeKey);
          return isEarned ? (
            <span
              key={badgeKey}
              ref={(el) => {
                badgeRefs.current[badgeKey] = el;
              }}
              className="badge-hover nes-pointer"
              onMouseEnter={() =>
                showTooltip(title, badgeRefs.current[badgeKey], "top")
              }
              onMouseLeave={hideTooltip}
            >
              <img
                src={`/images/badges/${internalCourseName}/${badgeKey}.png`}
                alt="badge"
                className="badge-image"
              />
            </span>
          ) : (
            <span
              key={badgeKey}
              className="badge-hover nes-pointer"
              ref={(el) => {
                badgeRefs.current[badgeKey] = el;
              }}
              onMouseEnter={() =>
                showTooltip(title, badgeRefs.current[badgeKey], "top")
              }
              onMouseLeave={hideTooltip}
            >
              <img
                height={30}
                width={30}
                src={`/images/badges/${internalCourseName}/${badgeKey}.png`}
                alt="lesson badge"
                style={{
                  filter: "saturate(0) sepia(1) hue-rotate(190deg)",
                  opacity: "0.6",
                }}
              />
            </span>
          );
        })}
      </div>
    </BadgesCard>
  );
}
