import React from "react";
import styled from "styled-components";
import Link from "next/link";
import PixelContainer from "../ui/PixelContainer";
import PixelButton from "../ui/PixelButton";

const CommunityCard = styled(PixelContainer)`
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
  .cs-list {
    margin-top: 16px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    button {
      width: 100%;
    }
  }
`;

export default function CourseCommunity({ darkTheme, community }) {
  return (
    <CommunityCard borderColor={darkTheme ? "475569" : "CBD5E1"}>
      {" "}
      <div className="title-container">
        <p className="crouse-title">{community?.description || "Need Help?"}</p>
      </div>
      <p className="description">Ask questions in our community!</p>
      <div className="cs-list">
        <Link
          href={community?.link ? community.link : "/community"}
          style={{ all: "unset" }}
        >
          <PixelButton variant="subtle" size="small">
            Go to Community
          </PixelButton>
        </Link>
      </div>
    </CommunityCard>
  );
}
