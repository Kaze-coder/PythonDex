import React, { useState, useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import styled from "styled-components";
import { BeatLoader } from "react-spinners";
import GlobalHeader from "../components/layout/GlobalHeader";
import PixelBoxContainer from "../components/ui/PixelBoxContainer";
import PixelButton from "../components/ui/PixelButton";
import {
  AuthSkyLayout,
  ComputerMessage,
  PixelAuthInput,
  AuthAlertBar,
  EyeOpenIcon,
  EyeClosedIcon,
  GoogleIcon,
  GitHubIcon,
} from "../components/auth/AuthLayout";
import {
  useSelector,
  useDispatch,
  selectColorMode,
  selectIsSignedIn,
  signupLocalAccount,
  oauthLoginLocalAccount,
} from "../store/AppStoreContext";

const AuthCardMain = styled.main`
  width: 100%;

  .pixel-border {
    background-color: #fff;
    padding: 32px;
    height: fit-content;
    display: flex;
    flex-direction: column;
    gap: 24px;

    p {
      margin: 0px;
      font-family: "Mulish", sans-serif;
    }

    .button-container {
      display: flex;
      gap: 12px;

      button {
        flex: 1;

        .btn-content {
          display: flex;
          align-items: center;
          gap: 8px;
        }
      }
    }

    .or-container {
      display: flex;
      gap: 12px;
      align-items: center;

      p {
        margin: 0px;
        color: #64748b;
        text-align: center;
        font-size: 12px;
        font-weight: 700;
        line-height: normal;
        letter-spacing: 1.68px;
      }

      div {
        flex: 1;
        height: 2px;
        background-color: #e2e8f0;
      }
    }

    form {
      display: flex;
      flex-direction: column;
      gap: 24px;

      .input-fields {
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }

      .submit-btn-container {
        display: flex;
        flex-direction: column;
        gap: 1rem;

        button {
          .loader {
            margin-top: 5px;
            line-height: 1;
          }
        }

        p {
          text-align: center;
          margin: 0px;
          color: #475569;
          font-size: 14px;
          font-style: normal;
          font-weight: 500;

          span {
            text-decoration-line: underline;
            text-underline-position: from-font;

            a {
              all: unset;
            }
          }
        }
      }
    }

    .need-account {
      color: #020617;
      text-align: center;
      font-size: 16px;
      font-weight: 500;

      a {
        color: #0065ab;
        text-decoration-line: underline;
        text-underline-position: from-font;
      }
    }
  }
`;

export default function SignUpPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const colorMode = useSelector(selectColorMode) || "dark";
  const isSignedIn = useSelector(selectIsSignedIn);
  const isDark = colorMode === "dark";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState(null);
  const [passwordError, setPasswordError] = useState(null);
  const [bannerError, setBannerError] = useState("");

  useEffect(() => {
    if (isSignedIn) {
      router.replace("/python");
    }
  }, [isSignedIn, router]);

  const handleOAuth = (provider) => {
    const res = oauthLoginLocalAccount(provider);
    if (res.ok) {
      dispatch(res.action);
      router.push("/python");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setEmailError(null);
    setPasswordError(null);
    setBannerError("");

    const trimmedEmail = email.trim();
    if (!/^\S+@\S+\.\S+$/.test(trimmedEmail)) {
      setEmailError({ type: "critical", message: "Invalid email" });
      return;
    }
    if (password.length < 6) {
      setPasswordError({
        type: "critical",
        message: "Password needs to contain at least 6 characters",
      });
      return;
    }

    setLoading(true);
    const res = signupLocalAccount({ email: trimmedEmail, password });
    setLoading(false);

    if (!res.ok) {
      if (res.error === "EMAIL_EXISTS") {
        setEmailError({
          type: "critical",
          message: "Email already used by an account",
        });
        const providerHint =
          res.provider === "google.com"
            ? "Account exists. Use Login with Google."
            : res.provider === "github.com"
              ? "Account exists. Use Login with GitHub."
              : "Account exists. Use Email and Password to Login.";
        setBannerError(providerHint);
      }
      return;
    }

    dispatch(res.action);
    router.push("/python");
  };

  return (
    <>
      <Head>
        <title>Sign up | Codédex Python</title>
      </Head>
      <GlobalHeader />
      <AuthSkyLayout isDark={isDark}>
        <div className="container">
          {bannerError && <AuthAlertBar type="error" textContent={bannerError} />}
          <h2 className="page-title">Sign up</h2>
          <ComputerMessage
            text="Create an account to save your progress :)"
            lightModeOnly={true}
            height="87px"
          />
          <AuthCardMain>
            <PixelBoxContainer borderColor="CBD5E1" className="pixel-border">
              <div className="button-container">
                <PixelButton
                  variant="subtle"
                  lightModeOnly={true}
                  type="button"
                  onClick={() => handleOAuth("google.com")}
                >
                  <span className="btn-content">
                    <GoogleIcon />
                    Google
                  </span>
                </PixelButton>
                <PixelButton
                  variant="subtle"
                  lightModeOnly={true}
                  type="button"
                  onClick={() => handleOAuth("github.com")}
                >
                  <span className="btn-content">
                    <GitHubIcon />
                    GitHub
                  </span>
                </PixelButton>
              </div>

              <div className="or-container">
                <div />
                <p className="or">OR</p>
                <div />
              </div>

              <form onSubmit={handleSubmit} noValidate>
                <div className="input-fields">
                  <PixelAuthInput
                    name="email"
                    placeholder="Email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setEmailError(null);
                    }}
                    error={emailError}
                  />
                  <PixelAuthInput
                    name="password"
                    placeholder="Password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setPasswordError(null);
                    }}
                    error={passwordError}
                    icon={showPassword ? <EyeOpenIcon /> : <EyeClosedIcon />}
                    iconAction={() => setShowPassword((prev) => !prev)}
                  />
                </div>

                <div className="submit-btn-container">
                  <PixelButton variant="blue" type="submit">
                    {loading ? (
                      <BeatLoader color="#ffffff" className="loader" size={10} />
                    ) : (
                      "Sign up for free"
                    )}
                  </PixelButton>
                  <p>
                    By signing up, I agree to Codédex&apos;s{" "}
                    <span className="nes-pointer">
                      <Link href="/python">Terms</Link>
                    </span>
                    .
                  </p>
                </div>
              </form>

              <p className="need-account">
                Already have an account? <Link href="/login">Log in</Link>
              </p>
            </PixelBoxContainer>
          </AuthCardMain>
        </div>
      </AuthSkyLayout>
    </>
  );
}
