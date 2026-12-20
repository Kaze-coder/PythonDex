import React from "react";
import styled from "styled-components";
import Link from "next/link";
import { useSelector, selectColorMode } from "../../store/AppStoreContext";

const Card = styled.div`
  padding: 16px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  gap: 16px;

  p,
  span {
    margin: 0px;
  }

  p {
    color: ${(props) =>
      props.theme.mode === "dark"
        ? props.theme.colors.palette.grey["50"]
        : props.theme.colors.palette.grey["950"]};
    font-family: "Mulish", sans-serif;
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 150%;
  }

  span {
    font-style: normal;
    font-weight: 700;
    line-height: 150%;
    text-decoration-line: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 2px;
  }
`;

export default function StatusCard({ type, includeLink = "", textContent }) {
  const colorMode = useSelector(selectColorMode) || "dark";
  const isDark = colorMode === "dark";

  const icons = {
    incomplete: (
      <svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none">
        <rect width="2" height="2" transform="matrix(1 0 0 -1 11.5 9)" fill="#64748B" />
        <rect width="2" height="6" transform="matrix(1 0 0 -1 11.5 17)" fill="#64748B" />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M17.5 3H7.5V5H5.5V7H3.5V17H5.5V19H7.5V21H17.5V19H19.5V17H21.5V7H19.5V5H17.5V3ZM17.5 5V7H19.5V17H17.5V19H7.5V17H5.5V7H7.5V5H17.5Z"
          fill="#64748B"
        />
      </svg>
    ),
    pending: (
      <svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none">
        <rect width="2" height="2" transform="matrix(1 0 0 -1 11.5 9)" fill="#EAB308" />
        <rect width="2" height="6" transform="matrix(1 0 0 -1 11.5 17)" fill="#EAB308" />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M17.5 3H7.5V5H5.5V7H3.5V17H5.5V19H7.5V21H17.5V19H19.5V17H21.5V7H19.5V5H17.5V3ZM17.5 5V7H19.5V17H17.5V19H7.5V17H5.5V7H7.5V5H17.5Z"
          fill="#EAB308"
        />
      </svg>
    ),
    error: (
      <svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none">
        <rect width="2" height="2" transform="matrix(1 0 0 -1 11.5 9)" fill="#F43F5E" />
        <rect width="2" height="6" transform="matrix(1 0 0 -1 11.5 17)" fill="#F43F5E" />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M17.5 3H7.5V5H5.5V7H3.5V17H5.5V19H7.5V21H17.5V19H19.5V17H21.5V7H19.5V5H17.5V3ZM17.5 5V7H19.5V17H17.5V19H7.5V17H5.5V7H7.5V5H17.5Z"
          fill="#F43F5E"
        />
      </svg>
    ),
    complete: (
      <svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M18.5 6H20.5V8H18.5V6ZM16.5 10V8H18.5V10H16.5ZM14.5 12V10H16.5V12H14.5ZM12.5 14H14.5V12H12.5V14ZM10.5 16H12.5V14H10.5V16ZM8.5 16V18H10.5V16H8.5ZM6.5 14H8.5V16H6.5V14ZM6.5 14H4.5V12H6.5V14Z"
          fill="#84CC16"
        />
      </svg>
    ),
    message: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
        <rect width="2" height="2" transform="matrix(1 0 0 -1 11 9.93457)" fill="#14ADFF" />
        <rect width="2" height="6" transform="matrix(1 0 0 -1 11 17.9346)" fill="#14ADFF" />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M17 3.93457H7V5.93457H5V7.93457H3V17.9346H5V19.9346H7V21.9346H17V19.9346H19V17.9346H21V7.93457H19V5.93457H17V3.93457ZM17 5.93457V7.93457H19V17.9346H17V19.9346H7V17.9346H5V7.93457H7V5.93457H17Z"
          fill="#14ADFF"
        />
      </svg>
    ),
  };

  const styles = {
    pending: {
      border: isDark ? "#854D0E" : "#FEF08A",
      background: isDark ? "#422006" : "#FEFCE8",
      textAccent: isDark ? "#FEF08A" : "#854D0E",
    },
    complete: {
      border: isDark ? "#3F6212" : "#D9F99D",
      background: isDark ? "#1A2E05" : "#F7FEE7",
      textAccent: isDark ? "#D9F99D" : "#3F6212",
    },
    incomplete: {
      border: isDark ? "#64748B" : "#CBD5E1",
      background: isDark ? "#0F172A" : "#F8FAFC",
      textAccent: isDark ? "#D9F99D" : "#64748B",
    },
    message: {
      border: isDark ? "#00568D" : "#B6E4FF",
      background: isDark ? "#042D4D" : "#EFF8FF",
      textAccent: isDark ? "#FFFFFF" : "#020617",
    },
    error: {
      border: isDark ? "#9F1239" : "#FECDD3",
      background: isDark ? "#4C0519" : "#FFF1F2",
      textAccent: isDark ? "#FFFFFF" : "#020617",
    },
  }[type];

  return (
    <Card
      style={{ border: `2px solid ${styles.border}`, backgroundColor: styles.background }}
      className="status-card"
    >
      <div className="icon">{icons[type]}</div>
      <p>
        {textContent}{" "}
        {includeLink && (
          <Link href={includeLink} style={{ all: "unset" }} target="_blank">
            <span style={{ color: styles.textAccent }} className="nes-pointer">
              View submission
            </span>
          </Link>
        )}
      </p>
    </Card>
  );
}
