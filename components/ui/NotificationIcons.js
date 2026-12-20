import React from "react";

// Codédex mod_74347 — pixel close "X".
export const PixelClose = ({ fill = "black", className = "", ...rest }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className={className} {...rest}>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M5 5H7V7H5V5ZM9 9H7V7H9V9ZM11 11H9V9H11V11ZM13 11H11V13H9V15H7V17H5V19H7V17H9V15H11V13H13V15H15V17H17V19H19V17H17V15H15V13H13V11ZM15 9V11H13V9H15ZM17 7V9H15V7H17ZM17 7V5H19V7H17Z"
      fill={fill}
    />
  </svg>
);

// Codédex mod_5592 — pixel check mark.
export const PixelCheck = ({ fill = "#84CC16", viewBox = "0 0 25 24", width = "25", height = "24", ...rest }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={width} height={height} viewBox={viewBox} fill="none" {...rest}>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M18.5 6H20.5V8H18.5V6ZM16.5 10V8H18.5V10H16.5ZM14.5 12V10H16.5V12H14.5ZM12.5 14H14.5V12H12.5V14ZM10.5 16H12.5V14H10.5V16ZM8.5 16V18H10.5V16H8.5ZM6.5 14H8.5V16H6.5V14ZM6.5 14H4.5V12H6.5V14Z"
      fill={fill}
    />
  </svg>
);

export const XPStar = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="33" height="33" viewBox="0 0 33 33" fill="none">
    <g clipPath="url(#clip0_793_79456)">
      <path fillRule="evenodd" clipRule="evenodd" d="M14.5 0.5H18.5V2.5H14.5V0.5ZM12.5 6.5V2.5H14.5V6.5H12.5ZM10.5 10.5V6.5H12.5V10.5H10.5ZM6.5 12.5V10.5H10.5V12.5H6.5ZM2.5 14.5V12.5H6.5V14.5H2.5ZM2.5 18.5H0.5V14.5H2.5V18.5ZM6.5 20.5H2.5V18.5H6.5V20.5ZM10.5 22.5H6.5V20.5H10.5V22.5ZM12.5 26.5H10.5V22.5H12.5V26.5ZM14.5 30.5V26.5H12.5V30.5H14.5ZM18.5 30.5V32.5H14.5V30.5H18.5ZM20.5 26.5V30.5H18.5V26.5H20.5ZM22.5 22.5V26.5H20.5V22.5H22.5ZM26.5 20.5V22.5H22.5V20.5H26.5ZM30.5 18.5V20.5H26.5V18.5H30.5ZM30.5 14.5H32.5V18.5H30.5V14.5ZM26.5 12.5H30.5V14.5H26.5V12.5ZM22.5 10.5H26.5V12.5H22.5V10.5ZM20.5 6.5H22.5V10.5H20.5V6.5ZM20.5 6.5V2.5H18.5V6.5H20.5Z" fill="#020617" />
      <path fillRule="evenodd" clipRule="evenodd" d="M14.5 2.5H18.5V6.5H20.5V10.5H22.5V12.5H26.5V14.5H30.5V18.5H26.5V20.5H22.5V22.5H20.5V26.5H18.5V30.5H14.5V26.5H12.5V22.5H10.5V20.5H6.5V18.5H2.5V14.5H6.5V12.5H10.5V10.5H12.5V6.5H14.5V2.5Z" fill="#EAB308" />
      <path fillRule="evenodd" clipRule="evenodd" d="M18.5 2.5H16.5V16.5H18.5H20.5H22.5H26.5V12.5H22.5V10.5H20.5V6.5H18.5V2.5Z" fill="#FDE047" />
      <rect x="26.5" y="14.5" width="4" height="2" fill="#FDE047" />
      <path fillRule="evenodd" clipRule="evenodd" d="M18.5 2.5H16.5V6.5H18.5V10.5H20.5V12.5H22.5V14.5H26.5V16.5H30.5V14.5H26.5V12.5H22.5V10.5H20.5V6.5H18.5V2.5Z" fill="white" />
      <path fillRule="evenodd" clipRule="evenodd" d="M2.5 16.5H14.5H16.5V30.5H14.5V26.5H12.5V22.5H10.5V20.5H6.5V18.5H2.5V16.5Z" fill="#CA8A04" />
      <path fillRule="evenodd" clipRule="evenodd" d="M16.5 16.5H2.5V18.5H6.5V20.5H10.5V22.5H12.5V26.5H14.5V30.5H16.5V26.5V22.5V20.5V18.5V16.5Z" fill="#CA8A04" />
    </g>
    <defs>
      <clipPath id="clip0_793_79456">
        <rect width="32" height="32" fill="white" transform="translate(0.5 0.5)" />
      </clipPath>
    </defs>
  </svg>
);
