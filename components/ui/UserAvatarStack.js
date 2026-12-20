import React from "react";
import styled from "styled-components";
import Link from "next/link";

const compactOne = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});
const compactTwo = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 2,
});
const compactCount = new Intl.NumberFormat("en-US", {
  notation: "compact",
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

export function formatCompactNumber(n) {
  return (n >= 1e6 ? compactTwo : compactOne).format(n);
}

export function formatCompactCount(n) {
  return n < 1e3 ? n.toLocaleString() : compactCount.format(n);
}

const StackWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;

  .avatar-wrapper {
    display: flex;

    a {
      text-decoration: none;
      margin-left: -${(props) => Math.round(0.3 * props.$size)}px;

      &:first-child {
        margin-left: 0;
      }
    }

    img {
      width: ${(props) => props.$size}px;
      height: ${(props) => props.$size}px;
      object-fit: cover;
      image-rendering: auto;
      border-radius: 50%;
      background-color: ${(props) => props.theme.colors.background.grey.secondary};
      outline: 1px solid ${(props) => props.theme.colors.border.grey.dark};
      flex-shrink: 0;

      :hover {
        z-index: 2;
        transform: scale(1.1);
        transition-duration: 0.2s;
      }
    }
  }

  .avatar-count {
    padding: 0px;
    color: ${(props) => props.theme.colors.text.tertiary};
    font-family: "Mulish", sans-serif;
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: 150%;
  }
`;

export default function UserAvatarStack({
  users = [],
  count = 0,
  label = "",
  maxAvatars = 3,
  size = 26,
}) {
  if (!users?.length) return null;

  return (
    <StackWrapper $size={size}>
      <div className="avatar-wrapper">
        {users.slice(0, maxAvatars).map((user) => (
          <Link key={user.uid || user.username} href={`/@${user?.username}`} target="_blank">
            <img
              src={user.photoURL || "/images/default-profile-pic.jpg"}
              alt={user.username || "user avatar"}
              onError={(e) => {
                const fallback = "/images/default-profile-pic.jpg";
                if (e.currentTarget.src !== fallback) {
                  e.currentTarget.src = fallback;
                }
              }}
            />
          </Link>
        ))}
      </div>
      {(count > 0 || label) && (
        <span className="avatar-count">
          {count > 0 && `+${formatCompactNumber(count)} ${label}`}
        </span>
      )}
    </StackWrapper>
  );
}
