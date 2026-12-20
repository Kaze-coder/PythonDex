import React from "react";

export default function CourseProgressBar({
  index,
  percentage,
  chapterIndex,
  internalChapterIndex,
  type = "null",
  windowWidth,
  darkTheme,
  chapterLength,
}) {
  const isMobile = windowWidth < 768;
  const iconWidth = isMobile ? "22" : "33";
  const iconHeight = isMobile ? "21" : "32";
  const projOffset = isMobile ? "5px" : "8px";
  const certOffset = isMobile ? ["6.5px", "5px"] : ["10px", "8px"];
  const radius = isMobile ? 14 : 22;
  const circumference = 2 * Math.PI * radius;
  const center = isMobile ? "16" : "24.5";
  const isActive = percentage === 100 || chapterIndex === index;
  const dotFill = darkTheme
    ? isActive
      ? "#0065AB"
      : "#64748B"
    : isActive
    ? "#0065AB"
    : "#94A3B8";

  const innerContent = {
    null: (
      <>
        {percentage !== 100 ? (
          <text
            x="50%"
            y={isMobile ? "55%" : "27px"}
            fontSize={isMobile ? "16" : "23"}
            textAnchor="middle"
            dominantBaseline="middle"
            className={`${chapterIndex !== index ? "inactive-chapter" : ""} ${
              chapterLength <= 2 ? "dont-highlight" : ""
            }`}
          >
            {internalChapterIndex + 1}
          </text>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={iconWidth}
            height={iconHeight}
            viewBox="0 0 33 32"
            fill="none"
            x="15%"
            y="20%"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M24.5 8H27.1667V10.6667H24.5V8ZM21.8334 13.3333V10.6667H24.5V13.3333H21.8334ZM19.1667 16V13.3333H21.8334V16H19.1667ZM16.5 18.6667H19.1667V16H16.5V18.6667ZM13.8334 21.3333H16.5V18.6667H13.8334L13.8334 21.3333ZM11.1667 21.3333V24H13.8334V21.3333H11.1667ZM8.50004 18.6667H11.1667V21.3333H8.50004V18.6667ZM8.50004 18.6667H5.83337V16H8.50004V18.6667Z"
              fill="#020617"
            />
          </svg>
        )}
      </>
    ),
    "coming-soon": (
      <text
        x="50%"
        y="55%"
        fontSize={isMobile ? "16" : "24"}
        textAnchor="middle"
        dominantBaseline="middle"
        className={chapterIndex !== index ? "inactive-chapter" : ""}
      >
        {internalChapterIndex + 1}
      </text>
    ),
    "coming-soon-ai": (
      <text
        x="50%"
        y="55%"
        fontSize={isMobile ? "16" : "24"}
        textAnchor="middle"
        dominantBaseline="middle"
        className={chapterIndex !== index ? "inactive-chapter" : ""}
      >
        {internalChapterIndex + 1}
      </text>
    ),
    "checkpoint-project": (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={iconWidth}
        height={iconHeight}
        viewBox="0 0 33 32"
        fill="none"
        x={projOffset}
        y={projOffset}
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M9.83333 4H23.1667V6.66667H25.8333V9.33333H28.5V20H25.8333V22.6667H23.1667V25.3333H20.5V28H17.8333V30.6667H15.1667V28H12.5V25.3333H9.83333V22.6667H7.16667V20H4.5V9.33333H7.16667V6.66667H9.83333V4ZM17.8333 13.3333H15.1667V16H17.8333V13.3333Z"
          fill={isActive ? "#2CBAFF" : darkTheme ? "#020617" : "#FFFFFF"}
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M23.1667 4H9.83333V6.66667H7.16667V9.33333H4.5V20H7.16667V22.6667H9.83333V25.3333H12.5V28H15.1667V30.6667H17.8333V28H20.5V25.3333H23.1667V22.6667H25.8333V20H28.5V9.33333H25.8333V6.66667H23.1667V4ZM23.1667 6.66667V9.33333H25.8333V20H23.1667V22.6667H20.5V25.3333H17.8333V28H15.1667V25.3333H12.5V22.6667H9.83333V20H7.16667V9.33333H9.83333V6.66667H23.1667Z"
          fill={isActive ? "#0065AB" : darkTheme ? "#64748B" : "#94A3B8"}
        />
        <rect x="15.1666" y="16" width="2.66667" height="2.66667" fill={dotFill} />
        <rect x="17.8334" y="13.3335" width="2.66667" height="2.66667" fill={dotFill} />
        <rect x="15.1666" y="10.6665" width="2.66667" height="2.66667" fill={dotFill} />
        <rect x="12.5" y="13.3335" width="2.66667" height="2.66667" fill={dotFill} />
      </svg>
    ),
    "final-project": (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={iconWidth}
        height={iconHeight}
        viewBox="0 0 33 32"
        fill="none"
        x={projOffset}
        y={projOffset}
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M9.83333 4H23.1667V6.66667H25.8333V9.33333H28.5V20H25.8333V22.6667H23.1667V25.3333H20.5V28H17.8333V30.6667H15.1667V28H12.5V25.3333H9.83333V22.6667H7.16667V20H4.5V9.33333H7.16667V6.66667H9.83333V4ZM17.8333 13.3333H15.1667V16H17.8333V13.3333Z"
          fill={isActive ? "#2CBAFF" : darkTheme ? "#020617" : "#FFFFFF"}
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M23.1667 4H9.83333V6.66667H7.16667V9.33333H4.5V20H7.16667V22.6667H9.83333V25.3333H12.5V28H15.1667V30.6667H17.8333V28H20.5V25.3333H23.1667V22.6667H25.8333V20H28.5V9.33333H25.8333V6.66667H23.1667V4ZM23.1667 6.66667V9.33333H25.8333V20H23.1667V22.6667H20.5V25.3333H17.8333V28H15.1667V25.3333H12.5V22.6667H9.83333V20H7.16667V9.33333H9.83333V6.66667H23.1667Z"
          fill={isActive ? "#0065AB" : darkTheme ? "#64748B" : "#94A3B8"}
        />
        <rect x="15.1666" y="16" width="2.66667" height="2.66667" fill={dotFill} />
        <rect x="17.8334" y="13.3335" width="2.66667" height="2.66667" fill={dotFill} />
        <rect x="15.1666" y="10.6665" width="2.66667" height="2.66667" fill={dotFill} />
        <rect x="12.5" y="13.3335" width="2.66667" height="2.66667" fill={dotFill} />
      </svg>
    ),
    "certificate-tracker": (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={iconWidth}
        height={iconHeight}
        viewBox="0 0 33 32"
        fill="none"
        x={certOffset[1]}
        y={certOffset[0]}
      >
        <rect
          x="11.1666"
          y="5.3335"
          width="10.6667"
          height="16"
          fill={isActive ? "#FACC15" : darkTheme ? "#020617" : "#fff"}
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M21.8337 2.6665H11.1667H8.50004V5.33317L5.83354 5.33317H3.16687V7.99984V15.9998L5.83337 15.9998V18.6665L8.50004 18.6665H11.1667V7.99984H11.1669V5.33317L21.8337 5.33317V7.99984V18.6665L24.5002 18.6665L24.5004 18.6665L27.1669 18.6665V15.9998L29.8334 15.9998V7.99984H29.8337V5.33317H29.8334H27.1667H24.5004V2.6665H24.5H21.8337ZM27.1667 7.99984V15.9998L24.5004 15.9998V7.99984H27.1667ZM8.50004 15.9998L5.83354 15.9998V7.99984H8.50004V15.9998ZM21.8334 18.6665H11.1667V21.3332H21.8334V18.6665ZM15.1667 21.3333H17.8334V26.6665H21.8334V29.3332H11.1667V26.6665H15.1667V21.3333Z"
          fill={isActive ? "#A16207" : darkTheme ? "#64748B" : "#94A3B8"}
        />
      </svg>
    ),
  };

  return (
    <div style={{ zIndex: "20" }}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={isMobile ? "32" : "49"}
        height={isMobile ? "32" : "48"}
        viewBox={isMobile ? "0 0 32 32" : "0 0 49 48"}
        fill="none"
      >
        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke={darkTheme ? "#334155" : "#E2E8F0"}
          strokeWidth={percentage !== 100 ? "4" : "0"}
          fill={percentage !== 100 ? (darkTheme ? "#020617" : "#FFFFFF") : "#A3E635"}
        />
        {innerContent[type]}
        {percentage !== 0 && (
          <circle
            cx={center}
            cy={isMobile ? "16" : "24"}
            r={radius}
            stroke="#A3E635"
            strokeWidth="4"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - (percentage / 100) * circumference}
            transform={isMobile ? "rotate(-90 16 16)" : "rotate(-90 24.5 24)"}
          />
        )}
      </svg>
    </div>
  );
}
