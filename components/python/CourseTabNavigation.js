import React from "react";
import styled from "styled-components";

const TabBar = styled.div`
  padding-top: 8px;
  display: flex;
  p {
    margin: 0px;
  }
  .tab {
    display: flex;
    height: 60px;
    justify-content: center;
    align-items: center;
    gap: 8px;
    flex: 1 0 0;
    border-bottom: 2px solid #475569;
    border-bottom: 2px solid
      ${({ theme }) =>
        theme.mode === "dark"
          ? theme.colors.palette.grey["600"]
          : theme.colors.palette.grey["300"]};
    padding: 5px 0px;
    transition-duration: 0.2s;
    p {
      color: ${({ theme }) =>
        theme.mode === "dark"
          ? theme.colors.palette.grey["400"]
          : theme.colors.palette.grey["500"]};
      font-family: "Mulish", sans-serif;
      font-size: 16px;
      font-style: normal;
      font-weight: 700;
      line-height: 150%;
      height: 100%;
      width: 100%;
      border-radius: 4px;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    :hover {
      p {
        background: ${({ theme }) =>
          theme.mode === "dark"
            ? theme.colors.palette.grey["800"]
            : theme.colors.palette.grey["100"]};
      }
    }
  }
  .selected-tab {
    border-bottom: 2px solid #14adff;
    p {
      color: ${({ theme }) =>
        theme.mode === "dark"
          ? theme.colors.palette.grey["50"]
          : theme.colors.palette.grey["950"]};
    }
  }
`;

export default function CourseTabNavigation({
  tabs,
  selectedTab,
  setSelectedTab,
}) {
  return (
    <TabBar className="nes-pointer">
      {Object.entries(tabs).map(([key], idx) => {
        const tab = tabs[key];
        return (
          <div
            key={tab.internalName || idx}
            className={`tab ${selectedTab === tab.internalName && "selected-tab"}`}
            onClick={() => setSelectedTab(tab.internalName)}
          >
            <p>{tab.displayName}</p>
          </div>
        );
      })}
    </TabBar>
  );
}
