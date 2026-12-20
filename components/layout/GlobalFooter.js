import React, { useRef } from "react";
import styled from "styled-components";
import Link from "next/link";
import { useRouter } from "next/router";
import OuterAppContainer from "../ui/OuterAppContainer";
import Logo from "./Logo";
import { useSelector, selectCodedexSocials } from "../../store/AppStoreContext";

const FooterTopWrapper = styled.div`
  .logo-container {
    display: flex;
    justify-content: space-between;
    gap: 16px;

    ${({ theme }) => theme.breakpoints.xs} {
      flex-direction: column;
    }

    ${({ theme }) => theme.breakpoints.sm} {
      flex-direction: row;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 10px;
      color: ${(props) => (props.theme.mode === "dark" ? "white" : "#020617")};

      span {
        font-family: "PixelGridM";
        font-size: 24px;
      }

      span.club-notification {
        display: none !important;
      }

      svg {
        transition-duration: 0.2s;
        path {
          fill: ${(props) =>
            props.theme.mode === "dark" ? "#94A3B8" : "#64748B"};
        }

        :hover {
          opacity: 0.8;
        }
      }
    }

    .love-text {
      display: flex;
      align-items: center;
      gap: 8px;

      p {
        margin: 0px;
        font-family: "Mulish", sans-serif;
        color: ${(props) =>
          props.theme.mode === "dark" ? "#cbd5e1" : "#475569"};
        font-feature-settings: "liga" off, "clig" off;
        font-style: normal;
        font-weight: 500;
      }
    }
  }
`;

function FooterTopText() {
  const audioRef = useRef(null);

  return (
    <FooterTopWrapper>
      <div className="logo-container">
        <div className="logo">
          <audio
            ref={audioRef}
            src="/audio/codedex_pronunciation.mp3"
            className="codedex-pronouncing-sound"
          />
          <Logo />
          <svg
            className="nes-pointer"
            xmlns="http://www.w3.org/2000/svg"
            width="25"
            height="24"
            viewBox="0 0 25 24"
            fill="none"
            onClick={() => {
              if (audioRef.current) {
                audioRef.current.play().catch(() => {});
              }
            }}
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M11.56 2H9.56V4H7.56V6H5.56V8H3.56H1.56V10V14V16H3.56H5.56V18H7.56V20H9.56V22H11.56V2ZM7.56 18V16H5.56V14H3.56V10H5.56V8H7.56V6H9.56V18H7.56ZM13.56 10H15.56V14H13.56V10ZM21.56 4H19.56V2H13.56V4H19.56V6H21.56V18H19.56V20H13.56V22H19.56V20H21.56V18H23.56V6H21.56V4ZM19.56 8H17.56V6H13.56V8H17.56V16H13.56V18H17.56V16H19.56V8Z"
              fill="#94A3B8"
            />
          </svg>
        </div>

        <div className="love-text">
          <p>Made with</p>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M7.5 3.33301V4.99967H9.16667V6.66634H10.8333V4.99967H12.5V3.33301H15.8333V4.99967H17.5V9.99967H15.8333V11.6663H14.1667V13.333H12.5V14.9997H10.8333V16.6663H9.16667V14.9997H7.5V13.333H5.83333V11.6663H4.16667V9.99967H2.5V4.99967H4.16667V3.33301H7.5Z"
              fill="#F43F5E"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M7.50004 1.66699H4.16671V3.33366H2.50004V5.00033H0.833374V10.0003H2.50004V11.667H4.16671V13.3337H5.83337V15.0003H7.50004V16.667H9.16671V18.3337H10.8334V16.667H12.5V15.0003H14.1667V13.3337H15.8334V11.667H17.5V10.0003H19.1667V5.00033H17.5V3.33366H15.8334V1.66699H12.5V3.33366H10.8334V5.00033H9.16671V3.33366H7.50004V1.66699ZM7.50004 3.33366V5.00033H9.16671V6.66699H10.8334V5.00033H12.5V3.33366H15.8334V5.00033H17.5V10.0003H15.8334V11.667H14.1667V13.3337H12.5V15.0003H10.8334V16.667H9.16671V15.0003H7.50004V13.3337H5.83337V11.667H4.16671V10.0003H2.50004V5.00033H4.16671V3.33366H7.50004Z"
              fill="#020617"
            />
            <rect
              x="14.1666"
              y="5"
              width="1.66667"
              height="1.66667"
              fill="white"
            />
            <rect
              x="14.1666"
              y="6.66699"
              width="1.66667"
              height="1.66667"
              fill="white"
            />
            <rect
              x="12.5"
              y="5"
              width="1.66667"
              height="1.66667"
              fill="white"
            />
          </svg>
          <p>in Brooklyn, NY</p>
        </div>
      </div>
    </FooterTopWrapper>
  );
}

const FooterRowWrapper = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  ${({ theme }) => theme.breakpoints.xs} {
    margin-top: ${({ $removeMargin }) => ($removeMargin ? "-28px" : "")};
  }

  ${({ theme }) => theme.breakpoints.sm} {
    margin-top: 0px;
  }

  p {
    margin: 0px;
  }

  .row-title {
    p {
      color: ${(props) =>
        props.theme.mode === "dark" ? "#94a3b8" : "#64748B"};
      font-feature-settings: "liga" off, "clig" off;
      font-family: "Mulish", sans-serif;
      font-size: 12px;
      font-style: normal;
      font-weight: 600;
      line-height: 150%;
      letter-spacing: 1.68px;
      text-transform: uppercase;

      ${({ theme }) => theme.breakpoints.xs} {
        min-height: 0px;
      }

      ${({ theme }) => theme.breakpoints.sm} {
        min-height: 18px;
      }
    }
  }

  .links {
    display: flex;
    flex-direction: column;
    gap: 12px;

    a {
      color: ${(props) => (props.theme.mode === "dark" ? "#fff" : "#020617")};
      font-feature-settings: "liga" off, "clig" off;
      font-family: "Mulish", sans-serif;
      font-size: 14px;
      font-style: normal;
      font-weight: 500;
      line-height: 150%;
      transition-duration: 0.2s;
      width: fit-content;
      text-decoration: none;
    }
  }
`;

function FooterRow({ rowTitle, links, removeMargin = false }) {
  return (
    <FooterRowWrapper $removeMargin={removeMargin}>
      <div className="row-title">
        <p>{rowTitle}</p>
      </div>
      <div className="links">
        {links.map((item) => (
          <Link key={item.link} href={item.link} target="_blank" rel="noreferrer">
            <span className="nes-pointer">{item.displayName}</span>
          </Link>
        ))}
      </div>
    </FooterRowWrapper>
  );
}

const FooterLinksWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 24px;

  ${({ theme }) => theme.breakpoints.xs} {
    flex-direction: column;
  }

  ${({ theme }) => theme.breakpoints.sm} {
    flex-direction: row;
  }
`;

function FooterLinks() {
  return (
    <FooterLinksWrapper>
      <FooterRow
        rowTitle="COMPANY"
        links={[
          { link: "/about", displayName: "About" },
          { link: "/blog", displayName: "Blog" },
          { link: "https://codedex.myshopify.com/", displayName: "Shop" },
          { link: "/community", displayName: "Community" },
          {
            link: "https://codedex.notion.site/Welcome-to-the-Cod-dex-Help-Center-c8afe2966ea9490d9377bce826d22eb7",
            displayName: "Help Center",
          },
          { link: "/pricing", displayName: "Pricing" },
          { link: "/educators", displayName: "For Schools" },
          {
            link: "https://forms.gle/Dte8YHwQqRmFpz7Y9",
            displayName: "For Teams",
          },
        ]}
      />
      <FooterRow
        rowTitle="PRACTICE"
        links={[
          { link: "/challenges", displayName: "Challenges" },
          { link: "/projects", displayName: "Projects" },
          { link: "/30-nites-of-code", displayName: "#30NitesOfCode" },
        ]}
      />
      <FooterRow
        rowTitle="Learn"
        links={[
          { link: "/courses", displayName: "All Courses" },
          { link: "/python", displayName: "Python" },
          { link: "/intermediate-python", displayName: "Intermediate Python" },
          { link: "/numpy", displayName: "NumPy" },
          { link: "/sql", displayName: "SQL" },
          { link: "/gen-ai", displayName: "GenAI" },
          { link: "/pandas", displayName: "Pandas" },
          { link: "/matplotlib", displayName: "Matplotlib" },
          { link: "/machine-learning", displayName: "Machine Learning" },
          { link: "/html", displayName: "HTML" },
          { link: "/css", displayName: "CSS" },
          { link: "/javascript", displayName: "JavaScript" },
          {
            link: "/intermediate-javascript",
            displayName: "Intermediate JavaScript",
          },
        ]}
      />
      <FooterRow
        removeMargin
        rowTitle=""
        links={[
          { link: "/react", displayName: "React" },
          { link: "/nodejs", displayName: "Node.js" },
          { link: "/p5js", displayName: "p5.js" },
          { link: "/command-line", displayName: "Command Line" },
          { link: "/git-github", displayName: "Git & GitHub" },
          { link: "/github-copilot", displayName: "GitHub Copilot" },
          { link: "/cpp", displayName: "C++" },
          { link: "/c-sharp", displayName: "C#" },
          { link: "/java", displayName: "Java" },
          {
            link: "/data-structures-and-algorithms",
            displayName: "Data Structures & Algorithms",
          },
          { link: "/phaser", displayName: "Phaser" },
          { link: "/lua", displayName: "Lua" },
          { link: "/ui-ux-design", displayName: "UI/UX Design" },
        ]}
      />
    </FooterLinksWrapper>
  );
}

const FooterBottomWrapper = styled.div`
  p {
    margin: 0px;
  }

  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;

  .footer-bottom-text {
    display: flex;
    gap: 16px;

    p {
      color: ${(props) =>
        props.theme.mode === "dark" ? "#cbd5e1" : "#475569"};
      font-feature-settings: "liga" off, "clig" off;
      font-family: "Mulish", sans-serif;
      font-size: 14px;
      font-style: normal;
      font-weight: 500;
      line-height: 150%;
      transition-duration: 0.2s;
    }
  }

  .social-logo-container {
    display: flex;
    gap: 16px;

    i {
      transition: transform 0.2s ease-in-out;
      :hover {
        transform: scale(2.2) translateX(-5%) translateY(-5%);
      }
    }
  }

  a {
    color: ${({ theme }) => theme.colors.text.secondary};
    text-decoration: none;
  }
`;

function FooterBottomText() {
  const socials = useSelector(selectCodedexSocials) || [];

  return (
    <FooterBottomWrapper>
      <div className="footer-bottom-text">
        <p>© {new Date().getFullYear()} Niteowl, Inc.</p>
        <Link href="/terms" target="_blank" rel="noreferrer">
          <p className="nes-pointer">Terms</p>
        </Link>
        <Link href="/privacy" target="_blank" rel="noreferrer">
          <p className="nes-pointer">Privacy Policy</p>
        </Link>
      </div>

      <div className="social-logo-container">
        {socials.map((social) => (
          <Link
            key={social.name}
            href={social.link}
            target="_blank"
            rel="noreferrer"
          >
            <i className={`nes-icon ${social.name} icon-hover nes-pointer`}>
              {social.img && (
                <img
                  src="/images/tiktok_logo.png"
                  alt="tiktok logo"
                  style={{ marginBottom: "0.5rem" }}
                />
              )}
            </i>
          </Link>
        ))}
        <Link
          href="https://open.spotify.com/show/2vM9NL2O8FanNcO4Y9nuTG?si=289f0227743b45cf"
          target="_blank"
          rel="noreferrer"
        >
          <i className="nes-icon icon-hover nes-pointer">
            <img
              src="/images/Untitled (64 x 64 px).png"
              alt="spotify logo"
              style={{ marginBottom: "0.5rem", transform: "scale(1.05)" }}
            />
          </i>
        </Link>
        <Link
          href="https://discord.gg/vSKEhP9fY2"
          target="_blank"
          rel="noreferrer"
        >
          <i className="nes-icon icon-hover nes-pointer">
            <img
              src="/images/socials/discord.png"
              alt="discord logo"
              style={{ marginBottom: "0.5rem", transform: "scale(1.3)" }}
            />
          </i>
        </Link>
      </div>
    </FooterBottomWrapper>
  );
}

const FooterWrapper = styled.footer`
  padding: 32px;
  overflow: hidden;

  ${({ theme }) => theme.breakpoints.xs} {
    padding-left: 1rem;
  }
  ${({ theme }) => theme.breakpoints.sm} {
    padding-left: 32px;
  }

  background: ${(props) => props.theme.colors.footerBackground};
  border-top: 2px solid
    ${(props) => (props.theme.mode === "dark" ? "#334155" : "#E2E8F0")};

  .inner-footer-container {
    display: flex;
    flex-direction: column;
    gap: 32px;
  }
`;

export default function GlobalFooter({ style, disableMarginTop = false }) {
  const router = useRouter();
  const isHome = router.pathname === "/";

  return (
    <FooterWrapper
      style={{
        ...style,
        marginTop: isHome ? "0rem" : disableMarginTop ? "0rem" : "3rem",
      }}
    >
      <OuterAppContainer>
        <div className="inner-footer-container">
          <FooterTopText />
          <FooterLinks />
          <FooterBottomText />
        </div>
      </OuterAppContainer>
    </FooterWrapper>
  );
}
