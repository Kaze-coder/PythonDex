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
  loginLocalAccount,
  oauthLoginLocalAccount,
} from "../store/AppStoreContext";

const LoginCardMain = styled.main`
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
      flex-wrap: wrap;
      gap: 12px;

      button {
        flex: 1;
        min-width: 180px;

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

    .reset-password {
      text-align: center;
      a {
        color: #0065ab;
        font-size: 16px;
        font-style: normal;
        font-weight: 500;
        line-height: 150%;
        text-decoration-line: underline;
        text-underline-position: from-font;
      }
    }
  }
`;

export default function LoginPage() {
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
  const [alertMessage, setAlertMessage] = useState("");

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
    setAlertMessage("");

    const trimmedEmail = email.trim();
    if (!/^\S+@\S+\.\S+$/.test(trimmedEmail)) {
      setEmailError({ type: "critical", message: "Invalid email" });
      return;
    }
    if (!password) {
      setAlertMessage("Invalid email and/or password");
      return;
    }

    setLoading(true);
    const res = loginLocalAccount({ email: trimmedEmail, password });
    setLoading(false);

    if (!res.ok) {
      if (res.error === "USER_NOT_FOUND") {
        setAlertMessage("An account with this email does not exist.");
      } else if (res.error === "INVALID_PASSWORD") {
        setAlertMessage("Invalid email and/or password");
      } else if (res.error === "DIFFERENT_PROVIDER") {
        setAlertMessage(
          res.provider === "google.com"
            ? "Account exists. Use Login with Google."
            : "Account exists. Use Login with GitHub."
        );
      }
      return;
    }

    dispatch(res.action);
    router.push("/python");
  };

  return (
    <>
      <Head>
        <title>Log in | Codédex Python</title>
      </Head>
      <GlobalHeader />
      <AuthSkyLayout isDark={isDark}>
        <div className="container">
          {alertMessage && <AuthAlertBar type="error" textContent={alertMessage} />}
          <h2 className="page-title">Log in</h2>
          <ComputerMessage text="Log in to resume your journey~" lightModeOnly={true} />
          <LoginCardMain>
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
                    onChange={(e) => setPassword(e.target.value)}
                    icon={showPassword ? <EyeOpenIcon /> : <EyeClosedIcon />}
                    iconAction={() => setShowPassword((prev) => !prev)}
                  />
                </div>

                <div className="submit-btn-container">
                  <PixelButton variant="blue" type="submit">
                    {loading ? (
                      <BeatLoader color="#ffffff" className="loader" size={10} />
                    ) : (
                      "Log in"
                    )}
                  </PixelButton>
                </div>
              </form>

              <p className="need-account">
                Need an account? <Link href="/signup">Sign up</Link>
              </p>
              <p className="reset-password">
                <Link href="/signup">Create new account</Link>
              </p>
            </PixelBoxContainer>
          </LoginCardMain>
        </div>
      </AuthSkyLayout>
    </>
  );
}
