import React, { useState, useEffect } from "react";
import styled from "styled-components";
import Link from "next/link";
import { useSelector, selectIsSignedIn } from "../../store/AppStoreContext";
import OuterAppContainer from "../ui/OuterAppContainer";
import PixelButton from "../ui/PixelButton";

const ClubBannerWrapper = styled.div`
  padding: 48px 0px;

  ${({ theme }) => theme.breakpoints.xs} {
    padding: 32px 0px;
  }
  ${({ theme }) => theme.breakpoints.sm} {
    padding: 48px 0px;
  }

  background: linear-gradient(
      260deg,
      rgba(236, 72, 153, 0.33) 0%,
      rgba(124, 58, 237, 0.33) 32.48%,
      rgba(20, 173, 255, 0.33) 64.96%,
      rgba(163, 230, 53, 0.33) 98.43%
    ),
    #2e1065;

  background-blend-mode: hard-light, normal;

  p,
  h2 {
    margin: 0px;
  }

  .join-club-header {
    display: flex;
    flex-direction: column;
    gap: 16px;
    h2 {
      background: linear-gradient(
        270deg,
        #14adff 0%,
        #a3e635 4.17%,
        #facc15 8.33%,
        #ec4899 12.5%,
        #7c3aed 16.67%,
        #14adff 20.83%,
        #a3e635 25%,
        #facc15 29.17%,
        #ec4899 33.33%,
        #7c3aed 37.5%,
        #14adff 41.67%,
        #a3e635 45.83%,
        #facc15 50%,
        #ec4899 54.17%,
        #7c3aed 58.33%,
        #14adff 62.5%,
        #a3e635 66.67%,
        #facc15 70.83%,
        #ec4899 75%,
        #7c3aed 79.17%,
        #14adff 83.33%,
        #a3e635 87.5%,
        #facc15 91.67%,
        #ec4899 95.83%,
        #7c3aed 100%
      );

      background-size: 400% 100%;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      animation: rainbow 60s ease-in-out infinite;

      @keyframes rainbow {
        0% {
          background-position: 100% 50%;
        }
        25% {
          background-position: 0% 20%;
        }
        50% {
          background-position: 100% 50%;
        }
        75% {
          background-position: 0% 60%;
        }
        100% {
          background-position: 100% 50%;
        }
      }

      background-clip: text;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;

      text-align: center;

      font-family: "PixelGridM";
      font-size: 32px;
      font-style: normal;
      font-weight: 700;
      line-height: 140%;
      letter-spacing: 0.96px;

      ${({ theme }) => theme.breakpoints.xs} {
        font-size: 24px;
      }
      ${({ theme }) => theme.breakpoints.sm} {
        font-size: 32px;
      }
    }

    p {
      color: ${({ theme }) => theme.colors.palette.grey["300"]};
      text-align: center;
      font-family: "Mulish", sans-serif;
      font-size: 18px;
      font-style: normal;
      font-weight: 500;
      margin: 0rem 1rem;
    }
  }

  .reasons-container {
    margin: 32px 0px;
    display: flex;
    justify-content: center;
    font-family: "Mulish", sans-serif;

    ${({ theme }) => theme.breakpoints.xs} {
      padding: 0px 16px;
      flex-direction: column-reverse;
      gap: 16px;
    }
    ${({ theme }) => theme.breakpoints.sm} {
      padding: 0px 24px;
      flex-direction: row;
      gap: 64px;
    }
    ${({ theme }) => theme.breakpoints.md} {
      padding: 0px;
    }

    .reasons {
      display: flex;
      flex-direction: column;
      gap: 8px;
      .single-reason {
        display: flex;
        align-items: center;
        gap: 16px;

        svg {
          flex-shrink: 0;
        }

        .copy {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 8px 16px;

          .title {
            color: #fff;
            font-size: 16px;
            font-weight: 700;
          }
          .detail {
            color: ${({ theme }) => theme.colors.palette.grey["300"]};
            font-size: 16px;
            font-style: normal;
            font-weight: 500;
          }
        }
      }
    }

    .image-container {
      display: flex;
      align-items: center;
      justify-content: center;
      img {
        height: auto;

        ${({ theme }) => theme.breakpoints.xs} {
          width: 160px;
        }
        ${({ theme }) => theme.breakpoints.sm} {
          width: 280px;
        }
      }
    }
  }

  .button-container {
    display: flex;
    justify-content: center;

    a {
      text-decoration: none;
    }
  }
`;

const REASONS = [
  {
    title: "Unlimited exercises and projects",
    detail: "Unlock our complete collection of courses and real-world projects.",
    svg: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M3 3H11V5H3V17H11V5H13V17H21V5H13V3H21H23V5V17V19H21H13V21H11V19H3H1V17V5V3H3ZM19 10H15V12H19V10ZM15 7H19V9H15V7ZM17 13H15V15H17V13Z"
          fill="#A78BFA"
        />
      </svg>
    ),
  },
  {
    title: "Get help from Code Mentors",
    detail: "Have your project code reviewed by human experts in the field.",
    svg: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M9 2H5V4H3V6H1V12H3V14H5V16H7V18H9V20H11V22H13V20H15V18H17V16H19V14H21V12H23V6H21V4H19V2H15V4H13V6H11V4H9V2ZM9 4V6H11V8H13V6H15V4H19V6H21V12H19V14H17V16H15V18H13V20H11V18H9V16H7V14H5V12H3V6H5V4H9Z"
          fill="#A78BFA"
        />
      </svg>
    ),
  },
  {
    title: "Earn a Certificate of Completion",
    detail: "Request official certificates for finishing courses.",
    svg: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M16.0002 2H8H6V4L4.00012 4H2.00012V6V12H4V14L6 14H8V6H8.00012V4L16.0002 4V6V14L18.0001 14L18.0002 14L20.0001 14V12H22V6H22.0002V4H22H20H18.0002V2H18H16.0002ZM20 6V12H18.0002V6H20ZM6 12H4.00012V6H6V12ZM16 14H8V16H16V14ZM11 16.0001H13V20H16V22H8V20H11V16.0001Z"
          fill="#A78BFA"
        />
      </svg>
    ),
  },
];

export default function ClubBanner() {
  const isSignedIn = useSelector(selectIsSignedIn);
  const [headerCheck, setHeaderCheck] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setHeaderCheck(window.localStorage.getItem("headercheck") === "true");
    }
  }, []);

  if (isSignedIn && headerCheck) return null;

  return (
    <ClubBannerWrapper>
      <OuterAppContainer>
        <div className="join-club-header">
          <h2>Join the Club</h2>
          <p>
            Want to take your learning to the next level? <br />
            Get full access to all courses and more for as low as $9.99 / month.
          </p>
        </div>
        <div className="reasons-container">
          <div className="reasons">
            {REASONS.map((reason) => (
              <div key={reason.title} className="single-reason">
                {reason.svg}
                <div className="copy">
                  <p className="title">{reason.title}</p>
                  <p className="detail">{reason.detail}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="image-container">
            <img
              src="/images/club/club-banner-computer.gif"
              alt="jam description"
            />
          </div>
        </div>
        <div className="button-container">
          <Link href="/pricing">
            <PixelButton variant="yellow">Join Club now</PixelButton>
          </Link>
        </div>
      </OuterAppContainer>
    </ClubBannerWrapper>
  );
}
