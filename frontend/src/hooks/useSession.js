import { useEffect, useState } from "react";

import {
  getSession,
  saveSession,
} from "../utils/storage";

export default function useSession() {
  const [session, setSession] = useState(getSession);

  useEffect(() => {
    saveSession(session);
  }, [session]);

  function updateSession(data) {
    setSession((prev) => ({
      ...prev,
      ...data,
    }));
  }

  return {
    session,
    updateSession,
  };
}