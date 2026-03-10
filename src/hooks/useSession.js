import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../constants/routes";
import { STORAGE_KEYS } from "../constants/storageKeys";
import { readStorage } from "../utils/storage";
import { formatCountdown } from "../utils/formatters";
import { useAuth } from "./useAuth";

export function useSession() {
  const { isAuthenticated, expireSession } = useAuth();
  const navigate = useNavigate();
  const [secondsLeft, setSecondsLeft] = useState(() => {
    const session = readStorage(STORAGE_KEYS.session, null);
    if (!session) return 0;
    return Math.max(0, Math.floor((session.expiresAt - Date.now()) / 1000));
  });

  useEffect(() => {
    if (!isAuthenticated) return;

    const intervalId = window.setInterval(() => {
      const session = readStorage(STORAGE_KEYS.session, null);
      if (!session) {
        setSecondsLeft(0);
        return;
      }

      const nextSeconds = Math.max(0, Math.floor((session.expiresAt - Date.now()) / 1000));
      setSecondsLeft(nextSeconds);

      if (nextSeconds <= 0) {
        expireSession();
        navigate(ROUTES.login, { replace: true });
      }
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [expireSession, isAuthenticated, navigate]);

  return useMemo(
    () => ({
      secondsLeft,
      formattedTime: formatCountdown(secondsLeft),
      isExpired: secondsLeft <= 0,
    }),
    [secondsLeft]
  );
}
