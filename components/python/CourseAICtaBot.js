import React from "react";
import styled from "styled-components";
import { useRouter } from "next/router";
import {
  useDispatch,
  setLumiCourseAction,
  createNewLumiChatAction,
} from "../../store/AppStoreContext";
import BotAvatar from "../ui/BotAvatar";
import ObMessage from "../ui/ObMessage";
import PixelButton from "../ui/PixelButton";
import { SparkleIcon } from "../ui/PixelIcons";

const BotBanner = styled.div`
  align-items: center;
  gap: 11px;
  margin-top: 32px;
  ${({ theme }) => theme.breakpoints.xs} {
    display: none;
  }
  ${({ theme }) => theme.breakpoints.sm} {
    display: flex;
  }
  .default-styles {
    margin-left: 10px;
    .message-container {
      display: flex;
      align-items: center;
      gap: 16px;
      .python-typewriter {
        flex: 1;
      }
    }
  }
  .message-container {
    background: ${({ theme, $lightModeOnly }) =>
      $lightModeOnly
        ? theme.colors.palette.grey["100"]
        : theme.mode === "dark"
        ? theme.colors.palette.grey["800"]
        : theme.colors.palette.grey["100"]};
    .python-typewriter {
      span {
        color: ${({ theme, $lightModeOnly }) =>
          $lightModeOnly
            ? theme.colors.palette.grey["950"]
            : theme.mode === "dark"
            ? theme.colors.palette.grey["50"]
            : theme.colors.palette.grey["950"]};
        text-shadow: 0 2px 0
          ${({ theme, $lightModeOnly }) =>
            $lightModeOnly
              ? theme.colors.palette.grey["200"]
              : theme.mode === "dark"
              ? theme.colors.palette.grey["700"]
              : theme.colors.palette.grey["200"]};
      }
    }
  }
  .ask-btn {
    flex-shrink: 0;
    text-decoration: none;
  }
`;

export default function CourseAICtaBot({
  catalogName,
  text,
  lightModeOnly = false,
  height = "75px",
  typingSpeed = 25,
}) {
  const router = useRouter();
  const dispatch = useDispatch();

  function handleAskClick() {
    dispatch(setLumiCourseAction(catalogName));
    const action = dispatch(createNewLumiChatAction({ chatType: "language-teacher" }));
    router.push(`/lumi/${action.payload.chatId}`);
  }

  return (
    <BotBanner $lightModeOnly={lightModeOnly} className="computer-message">
      <BotAvatar avatarType="lumi" state="idle" />
      <ObMessage
        message={text}
        lightModeOnly={lightModeOnly}
        height={height}
        typingSpeed={typingSpeed}
      >
        <PixelButton size="small" onClick={handleAskClick} className="ask-btn">
          <SparkleIcon /> Ask me anything
        </PixelButton>
      </ObMessage>
    </BotBanner>
  );
}
