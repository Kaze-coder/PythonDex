import React, { useRef } from "react";
import styled from "styled-components";
import {
  useDispatch,
  setModalAction,
} from "../../store/AppStoreContext";
import { useTooltip } from "./GlobalTooltipProvider";
import { BellIcon } from "./PixelIcons";

const NotificationWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: "Mulish", sans-serif;
  position: relative;

  * {
    margin: 0px;
  }

  p {
    margin: 0px;
  }

  .icon-container {
    padding: 8px;
    margin: 0 -8px;
    border-radius: 4px;
    transition: 0.2s;
    position: relative;

    color: ${(props) => props.theme.colors.text.tertiary};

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

  .unread-notificaton-num {
    position: absolute;
    background-color: ${(props) => props.theme.colors.background.grey.primary};
    top: 0px;
    right: -2px;
    height: ${(props) => (props.large ? "24px" : "20px")};
    min-width: ${(props) => (props.large ? "24px" : "20px")};
    padding: 2px;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;

    .inner-notif-wrapper {
      background-color: #f43f5e;
      width: 100%;
      height: 100%;
      border-radius: 50%;
      position: relative;

      .globa-notif-number {
        margin: 0;
        font-size: 12px;
        font-style: normal;
        font-weight: 700;
        line-height: 1;
        color: #fff;

        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
      }
    }
  }
`;

export default function NotificationToggle({
  loggedIn,
  inCourseLE = false,
  navFor = "general",
}) {
  const dispatch = useDispatch();
  const iconRef = useRef(null);
  const tooltip = useTooltip();
  const unreadCount = 0;

  if (!((loggedIn || inCourseLE) && navFor === "general")) {
    return null;
  }

  return (
    <NotificationWrapper large={unreadCount > 9}>
      <div
        className="icon-container nes-pointer"
        onMouseEnter={() => {
          tooltip.showTooltip("Notifications", iconRef.current, "bottom");
        }}
        onMouseLeave={() => {
          tooltip.hideTooltip();
        }}
        onClick={() => {
          dispatch(
            setModalAction({
              type: "notificationHub",
              status: "show",
              properties: {},
            })
          );
        }}
        ref={iconRef}
      >
        <BellIcon />
        {unreadCount !== 0 && (
          <div className="unread-notificaton-num">
            <div className="inner-notif-wrapper">
              <p className="globa-notif-number">
                {unreadCount > 9 ? "9+" : unreadCount}
              </p>
            </div>
          </div>
        )}
      </div>
    </NotificationWrapper>
  );
}
