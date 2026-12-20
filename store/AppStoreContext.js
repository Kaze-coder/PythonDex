import React, { createContext, useContext, useReducer, useCallback, useEffect } from "react";
import { PYTHON_COURSE_DATA, CHEAT_SHEETS } from "../data/pythonCourseData";

const INITIAL_STATE = {
  user: {
    user: null,
    isSignedIn: false,
    isClub: false,
    loading: false,
    isUserGitHubStudent: false,
    darkMode: "dark",
    characterModels: [
      "/images/boy.gif",
      "/images/boy.gif",
      "/images/boy.gif",
      "/images/boy.gif",
      "/images/boy.gif",
      "/images/boy.gif",
    ],
  },
  userProgress: {
    loading: false,
    loadingForSignedInUser: false,
    courses: {},
    codeEval: {
      flow: "run-code",
      state: "idle",
      code: "",
      hint: "",
    },
    showSolution: {},
  },
  language: {
    courseDetails: {
      python: PYTHON_COURSE_DATA,
    },
    courseTags: [],
    codeEval: {
      flow: "run-code",
      state: "idle",
      code: "",
      hint: "",
    },
    cutSceneMusic: {
      audioSrc: "",
      isPlaying: false,
      currentTime: 0,
      mute: false,
    },
    userCourseHistory: [],
  },
  global: {
    toasts: [],
    overlayNotifications: [],
    colorMode: "dark",
    editorToken: "",
    continueFetchingEditorToken: false,
    editorResponseMessage: "",
    triesLeft: null,
    fetchResponseStatusCode: null,
    allowCodeExecution: false,
    suggestedUsers: [],
    courseProjectsStatus: {},
    editorRan: false,
    routeHistory: [],
    isCheckingOut: false,
    codedexSocials: [
      { name: "instagram", link: "https://www.instagram.com/codedex.io" },
      { name: "twitter", link: "https://twitter.com/codedex_io" },
      { name: "github", link: "https://github.com/codedex-io" },
      { name: "youtube", link: "https://www.youtube.com/@codedex" },
      { name: "linkedin", link: "https://www.linkedin.com/company/codedex" },
      { name: "tiktok", link: "https://www.tiktok.com/@codedex.io", img: true },
    ],
  },
  ui: {
    muteAllSounds: false,
    modal: null,
    lumiChatId: "lumi-python",
    lumiCourseName: "",
  },
};

const STORAGE_USERS_KEY = "codedex_python_users";
const STORAGE_SESSION_KEY = "codedex_python_session";
const STORAGE_PROGRESS_PREFIX = "codedex_python_progress_";

const DEFAULT_PHOTO_URL = "/images/boy.gif";

function readJsonStorage(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJsonStorage(key, value) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

function computeCourseStats(coursesProgress = {}) {
  let totalXp = 0;
  const courseXp = {};
  for (const [cName, cData] of Object.entries(coursesProgress)) {
    let cXp = 0;
    const chapters = cData?.chapters || {};
    for (const ch of Object.values(chapters)) {
      const challenges = ch?.challenges || {};
      for (const chItem of Object.values(challenges)) {
        if (chItem?.status === "complete") {
          cXp += Number(chItem.xp) || 10;
        }
      }
    }
    courseXp[cName] = { courseXp: cXp };
    totalXp += cXp;
  }
  return { totalXp, courseXp };
}

function persistProgressForState(user, coursesProgress) {
  const uid = user?.uid || "guest";
  writeJsonStorage(`${STORAGE_PROGRESS_PREFIX}${uid}`, coursesProgress);
  if (user) {
    writeJsonStorage(STORAGE_SESSION_KEY, user);
    const users = readJsonStorage(STORAGE_USERS_KEY, []);
    const idx = users.findIndex((u) => u.uid === user.uid || u.email === user.email);
    if (idx !== -1) {
      users[idx] = { ...users[idx], ...user };
      writeJsonStorage(STORAGE_USERS_KEY, users);
    }
  }
}

function storeReducer(state, action) {
  switch (action.type) {
    case "user/toggleDarkMode": {
      const nextMode = action.payload?.colorMode === "light" ? "light" : "dark";
      if (typeof window !== "undefined") {
        try {
          window.localStorage.setItem("colorMode", nextMode);
        } catch {}
      }
      return {
        ...state,
        user: { ...state.user, darkMode: nextMode },
        global: { ...state.global, colorMode: nextMode },
      };
    }
    case "user/hydrate": {
      const { user, coursesProgress } = action.payload || {};
      if (user) {
        const stats = computeCourseStats(coursesProgress);
        const hydratedUser = {
          ...user,
          stats: {
            characterModelIndex: user.stats?.characterModelIndex || 0,
            ...user.stats,
            totalXp: stats.totalXp,
            courseXp: stats.courseXp,
          },
        };
        if (typeof window !== "undefined") {
          try {
            window.localStorage.setItem("photoURL", hydratedUser.photoURL || DEFAULT_PHOTO_URL);
            window.localStorage.setItem("username", hydratedUser.username || "coder");
          } catch {}
        }
        return {
          ...state,
          user: { ...state.user, user: hydratedUser, isSignedIn: true, loading: false },
          userProgress: { ...state.userProgress, courses: coursesProgress || {} },
        };
      }
      return {
        ...state,
        userProgress: { ...state.userProgress, courses: coursesProgress || {} },
      };
    }
    case "user/authSuccess": {
      const { user, coursesProgress } = action.payload;
      const mergedProgress = coursesProgress || {};
      const stats = computeCourseStats(mergedProgress);
      const nextUser = {
        ...user,
        photoURL: user.photoURL || DEFAULT_PHOTO_URL,
        stats: {
          characterModelIndex: user.stats?.characterModelIndex || 0,
          ...user.stats,
          totalXp: stats.totalXp,
          courseXp: stats.courseXp,
        },
      };
      if (typeof window !== "undefined") {
        try {
          window.localStorage.setItem("photoURL", nextUser.photoURL);
          window.localStorage.setItem("username", nextUser.username);
        } catch {}
      }
      persistProgressForState(nextUser, mergedProgress);
      return {
        ...state,
        user: {
          ...state.user,
          user: nextUser,
          isSignedIn: true,
          loading: false,
        },
        userProgress: {
          ...state.userProgress,
          courses: mergedProgress,
        },
      };
    }
    case "user/logout": {
      if (typeof window !== "undefined") {
        try {
          window.localStorage.removeItem("photoURL");
          window.localStorage.removeItem("username");
          window.localStorage.removeItem(STORAGE_SESSION_KEY);
        } catch {}
      }
      const guestProgress = readJsonStorage(`${STORAGE_PROGRESS_PREFIX}guest`, {});
      return {
        ...state,
        user: {
          ...state.user,
          user: null,
          isSignedIn: false,
          isClub: false,
          loading: false,
        },
        userProgress: {
          ...state.userProgress,
          courses: guestProgress,
        },
      };
    }
    case "user/setCharacterModelIndex": {
      const idx = Number(action.payload) || 0;
      if (!state.user.user) return state;
      const nextUser = {
        ...state.user.user,
        stats: {
          ...state.user.user.stats,
          characterModelIndex: idx,
        },
      };
      writeJsonStorage(STORAGE_SESSION_KEY, nextUser);
      return {
        ...state,
        user: { ...state.user, user: nextUser },
      };
    }
    case "userProgress/startCourse": {
      const { courseName = "python" } = action.payload || {};
      const prevCourse = state.userProgress.courses[courseName] || {};
      const nextCoursesProgress = {
        ...state.userProgress.courses,
        [courseName]: {
          ...prevCourse,
          openingCutsceneViewed: true,
          resumeExercise: prevCourse.resumeExercise || "01-setting-up",
        },
      };
      persistProgressForState(state.user.user, nextCoursesProgress);
      return {
        ...state,
        userProgress: {
          ...state.userProgress,
          courses: nextCoursesProgress,
        },
      };
    }
    case "userProgress/completeChallenge": {
      const {
        courseName = "python",
        chapterName,
        challengeName,
        nextSlug,
        xp = 10,
        code = "",
      } = action.payload || {};
      if (!chapterName || !challengeName) return state;

      const prevCourse = state.userProgress.courses[courseName] || {};
      const prevChapters = prevCourse.chapters || {};
      const prevChapter = prevChapters[chapterName] || { challenges: {} };
      const prevChallenges = prevChapter.challenges || {};

      const nextChallenges = {
        ...prevChallenges,
        [challengeName]: {
          status: "complete",
          xp,
          code,
          completedAt: new Date().toISOString(),
        },
      };

      const courseMeta = state.language.courseDetails[courseName];
      const chapterMeta = courseMeta?.chapters?.find(
        (ch) => ch.internalChapterName === chapterName
      );
      const chapterChallengeNames = chapterMeta?.internalChallengeNames || [];
      const isChapterComplete =
        chapterChallengeNames.length > 0 &&
        chapterChallengeNames.every((name) => nextChallenges[name]?.status === "complete");

      const prevBadges = prevCourse.badgesEarned || [];
      const nextBadges =
        isChapterComplete && chapterMeta?.badge && !prevBadges.includes(chapterMeta.badge)
          ? [...prevBadges, chapterMeta.badge]
          : prevBadges;

      const nextCoursesProgress = {
        ...state.userProgress.courses,
        [courseName]: {
          ...prevCourse,
          openingCutsceneViewed: true,
          resumeExercise: nextSlug || prevCourse.resumeExercise || "01-setting-up",
          badgesEarned: nextBadges,
          chapters: {
            ...prevChapters,
            [chapterName]: {
              ...prevChapter,
              challenges: nextChallenges,
            },
          },
        },
      };

      const stats = computeCourseStats(nextCoursesProgress);
      const nextUser = state.user.user
        ? {
            ...state.user.user,
            stats: {
              ...state.user.user.stats,
              totalXp: stats.totalXp,
              courseXp: stats.courseXp,
            },
          }
        : null;

      persistProgressForState(nextUser, nextCoursesProgress);

      return {
        ...state,
        user: nextUser ? { ...state.user, user: nextUser } : state.user,
        userProgress: {
          ...state.userProgress,
          courses: nextCoursesProgress,
        },
      };
    }
    case "userProgress/saveCode": {
      const { courseName = "python", slug, code } = action.payload || {};
      if (!slug) return state;
      const prevCourse = state.userProgress.courses[courseName] || {};
      const nextCoursesProgress = {
        ...state.userProgress.courses,
        [courseName]: {
          ...prevCourse,
          savedCode: {
            ...(prevCourse.savedCode || {}),
            [slug]: code,
          },
        },
      };
      persistProgressForState(state.user.user, nextCoursesProgress);
      return {
        ...state,
        userProgress: {
          ...state.userProgress,
          courses: nextCoursesProgress,
        },
      };
    }
    case "userProgress/bonusArticleRead": {
      const { courseName = "python", articleId } = action.payload || {};
      if (!articleId) return state;
      const prevCourse = state.userProgress.courses[courseName] || {};
      const prevList = prevCourse.bonusArticlesRead || [];
      if (prevList.includes(articleId)) return state;
      const nextCoursesProgress = {
        ...state.userProgress.courses,
        [courseName]: {
          ...prevCourse,
          bonusArticlesRead: [...prevList, articleId],
        },
      };
      persistProgressForState(state.user.user, nextCoursesProgress);
      return {
        ...state,
        userProgress: {
          ...state.userProgress,
          courses: nextCoursesProgress,
        },
      };
    }
    case "user/setModal":
      return {
        ...state,
        ui: { ...state.ui, modal: action.payload },
      };
    case "global/updateSuggestedUsers":
      return {
        ...state,
        global: { ...state.global, suggestedUsers: action.payload || [] },
      };
    case "ui/setLumiCourse":
      return {
        ...state,
        ui: { ...state.ui, lumiCourseName: action.payload },
      };
    case "ui/newLumiChat":
      return state;
    case "global/addToast":
      return {
        ...state,
        global: {
          ...state.global,
          toasts: [...state.global.toasts, { id: action.payload.id, type: "success", ...action.payload }],
        },
      };
    case "global/removeToast":
      return {
        ...state,
        global: { ...state.global, toasts: state.global.toasts.filter((t) => t.id !== action.payload) },
      };
    case "global/addOverlayNotification": {
      const list = state.global.overlayNotifications;
      if (list.some((n) => n.id === action.payload.id)) return state;
      return {
        ...state,
        global: { ...state.global, overlayNotifications: [...list, action.payload] },
      };
    }
    case "global/removeOverlayNotification":
      return {
        ...state,
        global: {
          ...state.global,
          overlayNotifications: state.global.overlayNotifications.filter((n) => n.id !== action.payload),
        },
      };
    case "global/removeAllOverlayNotification":
      return { ...state, global: { ...state.global, overlayNotifications: [] } };
    case "global/updateEditorRanStatus":
      return { ...state, global: { ...state.global, editorRan: !!action.payload } };
    case "userProgress/updateCodeEval":
      return {
        ...state,
        userProgress: {
          ...state.userProgress,
          codeEval: { ...state.userProgress.codeEval, ...action.payload },
        },
      };
    default:
      return state;
  }
}

const AppStoreContext = createContext(null);

export function AppStoreProvider({ children }) {
  const [state, rawDispatch] = useReducer(storeReducer, INITIAL_STATE);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const saved = window.localStorage.getItem("colorMode");
      if (saved === "light" || saved === "dark") {
        rawDispatch({ type: "user/toggleDarkMode", payload: { colorMode: saved } });
      }
      const savedSession = readJsonStorage(STORAGE_SESSION_KEY, null);
      if (savedSession && savedSession.uid) {
        const savedProgress = readJsonStorage(`${STORAGE_PROGRESS_PREFIX}${savedSession.uid}`, {});
        rawDispatch({
          type: "user/hydrate",
          payload: { user: savedSession, coursesProgress: savedProgress },
        });
      } else {
        const guestProgress = readJsonStorage(`${STORAGE_PROGRESS_PREFIX}guest`, {});
        rawDispatch({
          type: "user/hydrate",
          payload: { user: null, coursesProgress: guestProgress },
        });
      }
    } catch {}
  }, []);

  const dispatch = useCallback((action) => {
    rawDispatch(action);
    return action;
  }, []);

  return (
    <AppStoreContext.Provider value={{ state, dispatch }}>
      {children}
    </AppStoreContext.Provider>
  );
}

export function useSelector(selector) {
  const ctx = useContext(AppStoreContext);
  if (!ctx) throw new Error("useSelector must be used within AppStoreProvider");
  return selector(ctx.state);
}

export function useDispatch() {
  const ctx = useContext(AppStoreContext);
  if (!ctx) throw new Error("useDispatch must be used within AppStoreProvider");
  return ctx.dispatch;
}

// Actions
export const toggleDarkModeAction = (payload) => ({
  type: "user/toggleDarkMode",
  payload,
});

export const setModalAction = (payload) => ({
  type: "user/setModal",
  payload,
});

export const updateSuggestedUsersAction = (payload) => ({
  type: "global/updateSuggestedUsers",
  payload,
});

export const setLumiCourseAction = (payload) => ({
  type: "ui/setLumiCourse",
  payload,
});

export const createNewLumiChatAction = () => ({
  type: "ui/newLumiChat",
  payload: { chatId: "lumi-python" },
});

export const setCompleteChallengeAction = (payload) => ({
  type: "userProgress/completeChallenge",
  payload,
});

export const setStartCourseAction = (payload) => ({
  type: "userProgress/startCourse",
  payload,
});

export const setBonusArticleReadAction = (payload) => ({
  type: "userProgress/bonusArticleRead",
  payload,
});

export const setCharacterModelIndexAction = (payload) => ({
  type: "user/setCharacterModelIndex",
  payload,
});

export const saveChallengeCodeAction = (payload) => ({
  type: "userProgress/saveCode",
  payload,
});

let notifSeq = 0;
const nextNotifId = (prefix) => `${prefix}-${Date.now()}-${++notifSeq}`;
export const addToastAction = (payload) => ({
  type: "global/addToast",
  payload: { id: nextNotifId("toast"), ...payload },
});
export const removeToastAction = (id) => ({ type: "global/removeToast", payload: id });
export const addOverlayNotificationAction = (payload) => ({
  type: "global/addOverlayNotification",
  payload: { id: nextNotifId(payload.type || "overlay"), ...payload },
});
export const removeOverlayNotificationAction = (id) => ({
  type: "global/removeOverlayNotification",
  payload: id,
});
export const removeAllOverlayNotificationAction = () => ({
  type: "global/removeAllOverlayNotification",
});
export const updateEditorRanStatusAction = (payload) => ({
  type: "global/updateEditorRanStatus",
  payload,
});
export const updateCodeEvalAction = (payload) => ({
  type: "userProgress/updateCodeEval",
  payload,
});
export const selectToasts = (s) => s.global.toasts;
export const selectOverlayNotifications = (s) => s.global.overlayNotifications;
export const selectEditorRan = (s) => s.global.editorRan;
export const selectCodeEval = (s) => s.userProgress.codeEval;

export const logoutAction = () => ({
  type: "user/logout",
});

export function signupLocalAccount({ email, password }) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  const users = readJsonStorage(STORAGE_USERS_KEY, []);
  const existing = users.find((u) => u.email === cleanEmail);
  if (existing) {
    return {
      ok: false,
      error: "EMAIL_EXISTS",
      provider: existing.provider || "password",
    };
  }
  const baseName = cleanEmail.split("@")[0].replace(/[^a-zA-Z0-9_]/g, "") || "coder";
  const uid = `user_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const newUser = {
    uid,
    email: cleanEmail,
    password,
    provider: "password",
    username: baseName,
    displayName: baseName,
    photoURL: DEFAULT_PHOTO_URL,
    stats: {
      characterModelIndex: 0,
      totalXp: 0,
      courseXp: { python: { courseXp: 0 } },
    },
  };
  users.push(newUser);
  writeJsonStorage(STORAGE_USERS_KEY, users);
  const guestProgress = readJsonStorage(`${STORAGE_PROGRESS_PREFIX}guest`, {});
  return {
    ok: true,
    action: {
      type: "user/authSuccess",
      payload: { user: newUser, coursesProgress: guestProgress },
    },
  };
}

export function loginLocalAccount({ email, password }) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  const users = readJsonStorage(STORAGE_USERS_KEY, []);
  const existing = users.find((u) => u.email === cleanEmail);
  if (!existing) {
    return { ok: false, error: "USER_NOT_FOUND" };
  }
  if (existing.provider && existing.provider !== "password") {
    return { ok: false, error: "DIFFERENT_PROVIDER", provider: existing.provider };
  }
  if (existing.password !== password) {
    return { ok: false, error: "INVALID_PASSWORD" };
  }
  const savedProgress = readJsonStorage(`${STORAGE_PROGRESS_PREFIX}${existing.uid}`, {});
  return {
    ok: true,
    action: {
      type: "user/authSuccess",
      payload: { user: existing, coursesProgress: savedProgress },
    },
  };
}

export function oauthLoginLocalAccount(provider = "google.com") {
  const users = readJsonStorage(STORAGE_USERS_KEY, []);
  const cleanEmail = provider === "github.com" ? "github-coder@codedex.local" : "google-coder@codedex.local";
  let user = users.find((u) => u.email === cleanEmail);
  let coursesProgress = {};
  if (!user) {
    const baseName = provider === "github.com" ? "github_coder" : "google_coder";
    user = {
      uid: `oauth_${provider}_${Date.now()}`,
      email: cleanEmail,
      provider,
      username: baseName,
      displayName: baseName,
      photoURL: DEFAULT_PHOTO_URL,
      stats: {
        characterModelIndex: 0,
        totalXp: 0,
        courseXp: { python: { courseXp: 0 } },
      },
    };
    users.push(user);
    writeJsonStorage(STORAGE_USERS_KEY, users);
    coursesProgress = readJsonStorage(`${STORAGE_PROGRESS_PREFIX}guest`, {});
  } else {
    coursesProgress = readJsonStorage(`${STORAGE_PROGRESS_PREFIX}${user.uid}`, {});
  }
  return {
    ok: true,
    action: {
      type: "user/authSuccess",
      payload: { user, coursesProgress },
    },
  };
}

// Selectors matching mod_90777, mod_85673, mod_37009, mod_15132
export const selectIsSignedIn = (s) => s.user.isSignedIn;
export const selectUser = (s) => s.user.user;
export const selectUserPhotoURL = (s) => s.user.user?.photoURL || "";
export const selectUserUid = (s) => s.user.user?.uid || null;
export const selectIsClub = (s) => s.user.isClub;
export const selectUserLoading = (s) => s.user.loading;
export const selectIsGitHubStudent = (s) => s.user.isUserGitHubStudent;
export const selectColorMode = (s) => s.user.darkMode || s.global.colorMode || "dark";
export const selectMuteAllSounds = (s) => s.ui.muteAllSounds;
export const selectIsCutsceneAudioMute = (s) => s.language.cutSceneMusic.mute;
export const selectCodedexSocials = (s) => s.global.codedexSocials;
export const selectSuggestedUsers = (s) => s.global.suggestedUsers;
export const selectModal = (s) => s.ui.modal;

export const selectUserProgressState = (s) => s.userProgress.courses;
export const selectUserProgressLoading = (s) => s.userProgress.loading;
export const selectLoadingForSignedInUser = (s) => s.userProgress.loadingForSignedInUser;

export const selectCourseData = (courseName) => (s) =>
  s.language.courseDetails[courseName] || PYTHON_COURSE_DATA;

export const selectAllCoursesData = (s) => s.language.courseDetails;

export const selectCourseTotalXp = ({ courseName }) => (s) => {
  try {
    const chapters = s.language.courseDetails[courseName]?.chapters || [];
    let total = 0;
    for (const ch of chapters) {
      if (ch.xP) total += ch.xP.reduce((a, b) => a + b, 0);
    }
    return total;
  } catch {
    return 0;
  }
};

export const selectCourseTotalExercises = ({ courseName }) => (s) => {
  const chapters = s.language.courseDetails[courseName]?.chapters || [];
  const skip = ["checkpoint-project", "final-project", "certificate-tracker", "coming-soon", "coming-soon-ai"];
  let total = 0;
  for (const ch of chapters) {
    if (skip.includes(ch.type)) continue;
    total += ch.internalChallengeNames?.length || 0;
  }
  return total;
};

export const selectNumProjectsToComplete = ({ courseName }) => (s) => {
  const chapters = s.language.courseDetails[courseName]?.chapters || [];
  return chapters.filter((c) => c.type === "checkpoint-project" || c.type === "final-project").length;
};

export const selectCourseHasCertificate = ({ courseName }) => (s) => {
  const chapters = s.language.courseDetails[courseName]?.chapters || [];
  return chapters.some((c) => c.type === "certificate-tracker");
};

export const selectCourseCertExample = ({ courseName }) => (s) =>
  s.language.courseDetails[courseName]?.certExample || "";

export const selectCoursePrerequisites = ({ courseName }) => (s) =>
  s.language.courseDetails[courseName]?.prerequisiteCourses || [];

export const selectCourseAuthors = ({ courseName }) => (s) =>
  s.language.courseDetails[courseName]?.authors || [];

export const selectCourseTimeToComplete = ({ courseName }) => (s) => {
  const course = s.language.courseDetails[courseName];
  if (!course) return 0;
  if (course.timeToComplete) return course.timeToComplete;
  const chapters = (course.chapters || []).filter((c) => c.type !== "coming-soon");
  return chapters.length <= 1 ? 0 : 2 * chapters.length;
};

export const selectCourseCompleteBadge = ({ courseName }) => (s) => {
  const course = s.language.courseDetails[courseName];
  return { ...(course?.courseCompleteBadge || {}), catalogName: course?.catalogName || "Python" };
};

export const selectIndividualCourseCompleted = ({ courseName }) => (s) => {
  let count = 0;
  const chapters = s.userProgress.courses[courseName]?.chapters || {};
  for (const chKey of Object.keys(chapters)) {
    const challenges = chapters[chKey]?.challenges || {};
    for (const cKey of Object.keys(challenges)) {
      if (challenges[cKey]?.status === "complete") count += 1;
    }
  }
  return count;
};

export const selectUserCurrentCourseBadges = ({ courseName }) => (s) =>
  s.userProgress.courses[courseName]?.badgesEarned || [];

export const selectCourseProjectStatus = ({ internalCourseName }) => (s) =>
  s.global.courseProjectsStatus[internalCourseName] || null;

export const selectResumeLink = ({ courseName }) => (s) => {
  const saved = s.userProgress.courses[courseName]?.resumeExercise;
  if (saved) return saved;
  const links = s.language.courseDetails[courseName]?.links;
  if (links?.[1]) return links[1];
  if (courseName === "python") return "01-setting-up";
  return "";
};

export const selectCheatSheetsForCourse = (courseName) =>
  CHEAT_SHEETS[courseName] || [];

export const selectPopupState = (s) => s.ui.modal;

export const selectCourseUrl = (courseName) => (s) =>
  s.language.courseDetails[courseName]?.courseUrl || `/${courseName}`;

export const selectChapterProgress = ({ courseName, chapterName }) => (s) =>
  s.userProgress.courses[courseName]?.chapters?.[chapterName] || { challenges: {} };

export const selectNextChallengeForDispatch = ({
  currentChallengeLink,
  courseName = "python",
}) => (s) => {
  const course = s.language.courseDetails[courseName];
  if (!course) {
    return {
      lastChallengeOfTheChapter: false,
      currentIndex: -1,
      previousIndex: -2,
      nextIndex: null,
      previousChallengeLink: `/${courseName}`,
      nextChallengeLink: null,
      nextChallengeNameForDispatch: null,
      nextChallengeChapterNameForDispatch: null,
    };
  }
  const { courseUrl, links = [], chapters = [] } = course;
  let lastChallengeOfTheChapter = false;
  const currentIndex = links.findIndex((item) => item === currentChallengeLink);
  const previousIndex = currentIndex - 1;
  const previousChallengeLink =
    previousIndex !== 0 && links[previousIndex]
      ? `${courseUrl}/${links[previousIndex]}`
      : courseUrl;

  let nextIndex = null;
  let nextChallengeLink = null;
  let nextChallengeNameForDispatch = null;
  let nextChallengeChapterNameForDispatch = null;

  if (currentIndex >= 0 && currentIndex < links.length - 1) {
    nextIndex = currentIndex + 1;
    nextChallengeLink = links[nextIndex];
    nextChallengeNameForDispatch = nextChallengeLink.replace(/^[0-9]*-/, "");
  }

  if (nextChallengeNameForDispatch) {
    const found = chapters.find(
      (ch) =>
        Array.isArray(ch.internalChallengeNames) &&
        ch.internalChallengeNames.includes(nextChallengeNameForDispatch)
    );
    nextChallengeChapterNameForDispatch = found?.internalChapterName || null;
    if (!nextChallengeChapterNameForDispatch) {
      nextChallengeNameForDispatch = null;
    }
  }

  chapters.forEach((ch) => {
    if (!ch.internalChallengeNames || !currentChallengeLink) return;
    const slug = currentChallengeLink.replace(/^[0-9]*-/, "");
    if (
      ch.internalChallengeNames.includes(slug) &&
      ch.internalChallengeNames[ch.internalChallengeNames.length - 1] === slug
    ) {
      lastChallengeOfTheChapter = true;
    }
  });

  return {
    lastChallengeOfTheChapter,
    currentIndex,
    previousIndex,
    nextIndex,
    previousChallengeLink,
    nextChallengeLink,
    nextChallengeNameForDispatch,
    nextChallengeChapterNameForDispatch,
  };
};

export const selectIsCourseStarted = ({ courseName }) => (s) =>
  s.userProgress.courses[courseName]?.openingCutsceneViewed || false;

export const selectBonusArticlesRead = ({ courseName }) => (s) =>
  s.userProgress.courses[courseName]?.bonusArticlesRead || [];

export const selectCourseBadges = (courseName) => (s) =>
  s.language.courseDetails[courseName]?.badges || [];

export const selectBadgeDescriptions = (courseName) => (s) => {
  const chapters = s.language.courseDetails[courseName]?.chapters || [];
  return Object.fromEntries(
    chapters
      .filter((ch) => ch.internalChapterName)
      .map((ch) => [ch.internalChapterName, ch.chapterName])
  );
};

export const selectCourseXpEarned = ({ courseName }) => (s) =>
  s.user.user?.stats?.courseXp?.[courseName]?.courseXp || 0;

export const selectUserName = (s) => s.user.user?.username || "";

export const selectUserAvatars = (s) => s.user.characterModels || ["/images/boy.gif"];

export const selectUserAvatarIndex = (s) =>
  s.user.user?.stats?.characterModelIndex || 0;

export const selectUserXp = (s) => s.user.user?.stats?.totalXp || 0;

export const selectSingleCourseDetails = ({ courseName }) => (s) => {
  const course = s.language.courseDetails[courseName] || {};
  const xpEarned = s.user.user?.stats?.courseXp?.[courseName]?.courseXp || 0;
  const totalXp = selectCourseTotalXp({ courseName })(s);
  const percentageCompleted =
    !Number.isNaN(xpEarned) && !Number.isNaN(totalXp) && totalXp > 0
      ? Math.min(100, Math.round((xpEarned / totalXp) * 100))
      : 0;
  return {
    bannerImageLink: course.bannerImageLink,
    bannerPixelArt: course.bannerPixelArt || false,
    catalogName: course.catalogName,
    description: course.description,
    tags: course.tags,
    newCourse: false,
    courseUrl: course.courseUrl || "",
    percentageCompleted,
    firstExercise: (course.links || [])[1],
    certExample: course.certExample || "",
  };
};

// Helpers matching mod_52165
export function calculateLinkIndex(chapters, chapterIndex, exerciseIndex) {
  let offset = 0;
  for (const ch of chapters) {
    if (ch?.type !== "checkpoint-project") {
      if (ch.chapterIndex === chapterIndex) break;
      offset += ch?.challenges?.length || 0;
    }
  }
  return offset + (exerciseIndex + 1);
}

export function combineExerciseDetails({
  arr1 = [],
  arr2 = [],
  exerciseXp = [],
  chapters = [],
  completedExercises,
  courseLinks = [],
  chapterIndex,
  internalChapterName,
  internalCourseName,
  courseUrl,
}) {
  if (!completedExercises) return undefined;
  const out = [];
  for (const idx in arr1) {
    const internalName = arr2[idx];
    const xp = exerciseXp[idx];
    const status =
      completedExercises[internalName]?.status ||
      (out.at(-1)?.status !== "complete" && out.length ? "locked" : "start");
    const displayIndex = calculateLinkIndex(chapters, chapterIndex, Number(idx)) || 0;
    const slug = courseLinks[displayIndex];
    out.push({
      displayName: arr1[idx],
      internalName,
      status,
      internalChapterName,
      internalCourseName,
      link: `${courseUrl}/${slug}`,
      xp,
      displayIndex,
    });
  }
  return out;
}

export function chapterCompletionPercentage({ internalChapterData, chapterData }) {
  const names = internalChapterData?.internalChallengeNames;
  const challenges = chapterData?.challenges;
  if (names && challenges) {
    const numOfExercises = names.length;
    let completedCount = 0;
    for (const n of names) {
      if (challenges[n]?.status === "complete") completedCount += 1;
    }
    return {
      numOfExercises,
      completedCount,
      percentage: (completedCount / numOfExercises) * 100,
    };
  }
  return { numOfExercises: 0, completedCount: 0, percentage: 0 };
}

export function determinePercentageType({ type, courseProjectsData, percentage }) {
  if (!courseProjectsData) return 0;
  if (type === "checkpoint-project") return courseProjectsData?.checkpointProgress?.reviewed ? 100 : 0;
  if (type === "final-project") return courseProjectsData?.finalProgress?.reviewed ? 100 : 0;
  if (type === "certificate-tracker") {
    return courseProjectsData?.certificateIssued || courseProjectsData?.certData ? 100 : 0;
  }
  return percentage;
}

export function isCourseCompleted(courseData, userCourseProgress) {
  const chapters = courseData?.chapters;
  const userChapters = userCourseProgress?.chapters;
  if (!chapters?.length || !userChapters) return false;
  return chapters.every((ch) => {
    const names = ch?.internalChallengeNames;
    const chChallenges = userChapters[ch?.internalChapterName]?.challenges;
    if (!names?.length || ch?.type === "checkpoint-project") return true;
    return !!chChallenges && names.every((n) => chChallenges[n]?.status === "complete");
  });
}

export function getRank(xp = 0) {
  const ranks = [
    { level: 1, xpThreshold: 0, badge: "/images/rank_badges/level_1.png", color: "#C97356", rankName: "Bronze" },
    { level: 2, xpThreshold: 100, badge: "/images/rank_badges/level_1.png", color: "#C97356", rankName: "Bronze" },
    { level: 3, xpThreshold: 250, badge: "/images/rank_badges/level_1.png", color: "#C97356", rankName: "Bronze" },
    { level: 4, xpThreshold: 500, badge: "/images/rank_badges/level_1.png", color: "#C97356", rankName: "Bronze" },
    { level: 5, xpThreshold: 750, badge: "/images/rank_badges/level_1.png", color: "#C97356", rankName: "Bronze" },
    { level: 6, xpThreshold: 1000, badge: "/images/rank_badges/level_2.png", color: "#C6C6C6", rankName: "Silver" },
  ];
  let current = ranks[0];
  for (const r of ranks) {
    if (xp < r.xpThreshold) break;
    current = r;
  }
  return current;
}
