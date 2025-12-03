"use client";

import { useSession, useClerk } from "@clerk/nextjs";
import { useEffect, useState, useMemo } from "react";

export default function DashboardPage() {
  const { session, isLoaded } = useSession();
  const { signOut } = useClerk();

  // expireAt 계산 (useMemo 사용, state 불필요)
  const expireAt = useMemo(() => {
    return session?.expireAt ? new Date(session.expireAt) : null;
  }, [session]);

  // 남은 시간 카운트다운
  const [remaining, setRemaining] = useState("");

  useEffect(() => {
    if (!expireAt) return;

    const interval = setInterval(() => {
      const now = new Date();
      const diff = expireAt.getTime() - now.getTime();

      if (diff <= 0) {
        setRemaining("세션 만료됨");
        clearInterval(interval);
        return;
      }

      const minutes = Math.floor(diff / 1000 / 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setRemaining(`${minutes}분 ${seconds}초`);
    }, 1000);

    return () => clearInterval(interval);
  }, [expireAt]);

  if (!isLoaded) return <div>로딩중...</div>;

  return (
    <div style={{ padding: 20 }}>
      <h1>대시보드</h1>

      <div style={{ marginTop: 20 }}>
        <strong>세션 수명 :</strong> {remaining}
      </div>

      <div style={{ marginTop: 20 }}>
        <button
          onClick={() => signOut({ redirectUrl: "/sign-in" })}
          style={{
            padding: "8px 14px",
            background: "#ff5a5a",
            color: "white",
            borderRadius: 6,
          }}
        >
          로그아웃
        </button>
      </div>
    </div>
  );
}
