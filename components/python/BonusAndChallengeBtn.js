import React from "react";
import styled from "styled-components";
import Link from "next/link";
import {
  useSelector,
  useDispatch,
  selectBonusArticlesRead,
  setBonusArticleReadAction,
} from "../../store/AppStoreContext";
import useWindowSize from "../../hooks/useWindowSize";
import PixelButton from "../ui/PixelButton";
import Skeleton from "../ui/Skeleton";

const SideQuestLabel = styled.a`
  all: unset;
  span {
    font-family: "PixelGridM";
  }
`;

export default function BonusAndChallengeBtn({
  chapterCompleted,
  isUserLoading,
  forSideQuest,
  darkTheme,
  isBonusArticle,
  courseName,
}) {
  const { width } = useWindowSize();
  const dispatch = useDispatch();
  const readArticles = useSelector(selectBonusArticlesRead({ courseName }));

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

  if (
    isBonusArticle &&
    forSideQuest?.articleLink &&
    readArticles?.includes(forSideQuest.articleLink)
  ) {
    return (
      <Link href={forSideQuest.articleLink} style={{ all: "unset" }}>
        <PixelButton variant="subtle" size={width < 768 ? "small" : "normal"}>
          <SideQuestLabel>
            Done<span>!</span>
          </SideQuestLabel>
        </PixelButton>
      </Link>
    );
  }

  return (
    <>
      {chapterCompleted && (
        <Link
          href={forSideQuest?.articleLink || "/python"}
          style={{ all: "unset" }}
          onClick={() => {
            if (isBonusArticle) {
              dispatch(
                setBonusArticleReadAction({
                  courseName,
                  bonusArticleName: forSideQuest?.articleLink,
                })
              );
            }
          }}
        >
          <PixelButton variant="blue" size={width < 768 ? "small" : "normal"}>
            {isBonusArticle ? "Read" : "Start"}
          </PixelButton>
        </Link>
      )}
      {!chapterCompleted && (
        <PixelButton
          variant="subtle"
          disabled
          size={width < 768 ? "small" : "normal"}
        >
          ???
        </PixelButton>
      )}
    </>
  );
}
