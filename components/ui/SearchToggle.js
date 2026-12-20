import React, { useRef } from "react";
import styled from "styled-components";
import {
  useDispatch,
  setModalAction,
} from "../../store/AppStoreContext";
import { useTooltip } from "./GlobalTooltipProvider";
import { Search } from "./PixelIcons";

const SearchToggleWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: "Mulish", sans-serif;
  position: relative;

  p {
    margin: 0px;
  }

  .icon-container {
    padding: 8px;
    margin: 0 -8px;
    border-radius: 4px;
    transition: 0.2s;
    top: 0px;
    left: 0px;

    svg {
      path {
        fill: ${(props) => props.theme.colors.text.tertiary};
      }
    }

    :hover {
      background: ${(props) => props.theme.colors.background.grey.tertiary};
      color: ${(props) => props.theme.colors.highlightBlue};

      svg {
        path {
          fill: ${(props) => props.theme.colors.text.accent.blue};
        }
      }
    }
  }
`;

export default function SearchToggle({ inCourseLE, disableSearchToggle = false }) {
  const dispatch = useDispatch();
  const iconRef = useRef(null);
  const tooltip = useTooltip();

  if (inCourseLE || disableSearchToggle) return null;

  return (
    <SearchToggleWrapper id="global-search-toggle">
      <div
        className="icon-container nes-pointer"
        onMouseEnter={() => {
          tooltip.showTooltip("Search", iconRef.current, "bottom");
        }}
        onMouseLeave={() => {
          tooltip.hideTooltip();
        }}
        onClick={() => {
          dispatch(
            setModalAction({
              type: "searchDrawer",
              status: "show",
              properties: {},
            })
          );
        }}
        ref={iconRef}
      >
        <Search />
      </div>
    </SearchToggleWrapper>
  );
}
