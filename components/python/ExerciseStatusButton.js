import React, { useState, useCallback } from "react";
import styled from "styled-components";
import Link from "next/link";
import {
  useSelector,
  useDispatch,
  selectIsCourseStarted,
  setModalAction,
  setStartCourseAction,
} from "../../store/AppStoreContext";
import useWindowSize from "../../hooks/useWindowSize";
import PixelButton from "../ui/PixelButton";
import Skeleton from "../ui/Skeleton";

const StatusLabel = styled.span`
  all: unset;
  span {
    font-family: "PixelGridM";
  }
`;

export default function ExerciseStatusButton({
  exercise,
  exerciseStatus,
  isUserLoading,
  darkTheme,
}) {
  const dispatch = useDispatch();
  const { width } = useWindowSize();
  const [clicked, setClicked] = useState(false);

  const {
    internalChapterName,
    internalName,
    internalCourseName,
    link,
    xp,
  } = exercise || {};

  const isStarted = useSelector(
    selectIsCourseStarted({ courseName: internalCourseName })
  );

  const showCutscene = useCallback(() => {
    dispatch(
      setModalAction({
        type: "courseCutscene",
        status: "show",
        properties: {
          courseName: internalCourseName,
          type: "startCourse",
          linkTo: exercise?.link,
        },
      })
    );
  }, [dispatch, internalCourseName, exercise?.link]);

  const markStarted = useCallback(() => {
    dispatch(setStartCourseAction({ courseName: internalCourseName }));
  }, [dispatch, internalCourseName]);

  const handleStartClick = useCallback(
    (e) => {
      if (isStarted) {
        setClicked(true);
      } else {
        e.preventDefault();
        showCutscene();
      }
      markStarted();
    },
    [isStarted, showCutscene, markStarted]
  );

  const size = width < 768 ? "small" : "normal";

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
      {exerciseStatus === "disabled" && (
        <div style={{ cursor: "not-allowed" }}>
          <PixelButton variant="subtle" disabled>
            +???
          </PixelButton>
        </div>
      )}
      {(exerciseStatus === "start" || clicked) && (
        <Link href={exercise?.link || "/python"} style={{ all: "unset" }}>
          <PixelButton size={size} variant="blue" onClick={handleStartClick}>
            <StatusLabel>Start</StatusLabel>
          </PixelButton>
        </Link>
      )}
      {exerciseStatus === "locked" && (
        <PixelButton size={size} disabled variant="subtle">
          ???
        </PixelButton>
      )}
      {!clicked && exerciseStatus === "open" && (
        <Link href={link || "/python"} style={{ all: "unset" }}>
          <PixelButton size={size} variant="yellow">
            <StatusLabel>+{xp}XP</StatusLabel>
          </PixelButton>
        </Link>
      )}
      {exerciseStatus === "complete" && (
        <Link href={link || "/python"} style={{ all: "unset" }}>
          <PixelButton size={size} variant="subtle">
            {width < 1024 ? (
              <StatusLabel>
                Done<span>!</span>
              </StatusLabel>
            ) : (
              <StatusLabel>
                {" "}
                Done<span>!</span>
              </StatusLabel>
            )}
          </PixelButton>
        </Link>
      )}
    </>
  );
}
