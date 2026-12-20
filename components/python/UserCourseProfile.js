import React, { useState, useRef } from "react";
import styled from "styled-components";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  useSelector,
  selectIsSignedIn,
  selectUserName,
  selectUserAvatars,
  selectUserAvatarIndex,
  selectUserXp,
  getRank,
} from "../../store/AppStoreContext";
import PixelContainer from "../ui/PixelContainer";
import PixelButton from "../ui/PixelButton";
import { useTooltip } from "../ui/GlobalTooltipProvider";

const ProfileCard = styled(PixelContainer)`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px;
  p {
    margin: 0px;
  }
  .user-info {
    display: flex;
    align-items: center;
    gap: 16px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    img {
      width: 56px;
      height: 56px;
    }
    .username {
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
    .rank {
      color: ${({ theme }) =>
        theme.mode === "dark"
          ? theme.colors.palette.grey["50"]
          : theme.colors.palette.grey["950"]};
      font-family: "Mulish", sans-serif;
      font-size: 14px;
      font-style: normal;
      font-weight: 500;
      line-height: 150%;
    }
  }
  .create-account {
    color: ${({ theme }) => theme.colors.text.tertiary};
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 150%;
    font-family: "Mulish", sans-serif;
  }
  button {
    width: 100%;
  }
`;

export default function UserCourseProfile({ darkTheme }) {
  const router = useRouter();
  const isSignedIn = useSelector(selectIsSignedIn);
  const { showTooltip, hideTooltip } = useTooltip();
  const avatarRef = useRef(null);
  const username = useSelector(selectUserName);
  const avatars = useSelector(selectUserAvatars);
  const avatarIndex = useSelector(selectUserAvatarIndex) || 0;
  const userXp = useSelector(selectUserXp);
  const rank = getRank(userXp);
  const [, setShowCharacterModel] = useState(false);

  return (
    <ProfileCard borderColor={darkTheme ? "475569" : "CBD5E1"}>
      <div className="user-info">
        <img
          ref={avatarRef}
          src={avatars[avatarIndex] || "/images/boy.gif"}
          alt="user avater"
          onClick={() => {
            if (isSignedIn) setShowCharacterModel(true);
            else router.push("/signup");
          }}
          className="nes-pointer"
          onMouseEnter={() =>
            showTooltip("Change character", avatarRef.current, "top")
          }
          onMouseLeave={hideTooltip}
        />
        <div className="name">
          <p className="username">{username || "Your Name"}</p>
          <p className="rank">Level {rank.level}</p>
        </div>
      </div>
      {!isSignedIn && (
        <p className="create-account">
          Create an account to save your progress.
        </p>
      )}
      <Link
        href={isSignedIn ? `/@${username}` : "/signup"}
        style={{ all: "unset" }}
      >
        <PixelButton variant="subtle" size="small">
          {isSignedIn ? "View Profile" : "Sign up"}
        </PixelButton>
      </Link>
    </ProfileCard>
  );
}
