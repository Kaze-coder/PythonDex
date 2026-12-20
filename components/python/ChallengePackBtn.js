import React, { useState, useEffect } from "react";
import styled from "styled-components";
import Link from "next/link";
import {
  useSelector,
  selectUserUid,
  selectCourseUrl,
} from "../../store/AppStoreContext";
import useWindowSize from "../../hooks/useWindowSize";
import PixelButton from "../ui/PixelButton";
import Skeleton from "../ui/Skeleton";

const PackLabel = styled.a`
  all: unset;
  span {
    font-family: "PixelGridM";
  }
`;

export default function ChallengePackBtn({
  chapterCompleted,
  isUserLoading,
  forSideQuest,
  darkTheme,
  courseName,
}) {
  const { width } = useWindowSize();
  const userUid = useSelector(selectUserUid);
  const courseUrl = useSelector(selectCourseUrl(courseName));
  const [packStatus, setPackStatus] = useState("subtle");

  useEffect(() => {
    if (userUid && forSideQuest?.internalChallengeLinks?.length) {
      setPackStatus("blue");
    }
  }, [forSideQuest?.internalChallengeLinks, userUid]);

  if (isUserLoading) {
    return (
      <Skeleton
        baseColor={darkTheme ? "#334155" : "#E2E8F0"}
        highlightColor={darkTheme ? "#475569" : "#F1F5F9"}
        borderRadius={4}
        height={width < 768 ? 38 : 42}
        width={width < 768 ? 100 : 130}
      />
    );
  }

  return (
    <>
      {!chapterCompleted && (
        <PixelButton
          variant="subtle"
          disabled
          size={width < 768 ? "small" : "normal"}
        >
          ???
        </PixelButton>
      )}
      {chapterCompleted && (
        <Link
          href={`${courseUrl}${forSideQuest?.articleLink || ""}`}
          style={{ all: "unset" }}
        >
          <PixelButton
            variant={packStatus}
            size={width < 768 ? "small" : "normal"}
          >
            <PackLabel>
              {packStatus === "yellow" ? (
                `+${forSideQuest?.packXp}XP`
              ) : packStatus === "blue" ? (
                "Start"
              ) : (
                <>
                  Done<span>!</span>
                </>
              )}
            </PackLabel>
          </PixelButton>
        </Link>
      )}
    </>
  );
}
