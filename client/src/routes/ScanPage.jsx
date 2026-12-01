import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Html5Qrcode } from "html5-qrcode";

export default function ScanPage() {
  const navigate = useNavigate();
  const readerRef = useRef(null);
  const scannerRef = useRef(null);
  const hasNavigatedRef = useRef(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    let scanner = null;

    const cleanupScanner = async (instance) => {
      if (!instance) return;

      try {
        await instance.stop();
      } catch {}

      try {
        await instance.clear();
      } catch {}

      if (readerRef.current) {
        readerRef.current.innerHTML = "";
      }
    };

    const startScanner = async () => {
      if (!readerRef.current) return;

      setError(null);
      readerRef.current.innerHTML = "";

      scanner = new Html5Qrcode("reader");
      scannerRef.current = scanner;

      try {
        await scanner.start(
          { facingMode: "environment" },
          { fps: 10, qrbox: { width: 250, height: 250 } },
          (decodedText) => {
            if (cancelled || hasNavigatedRef.current) return;
            hasNavigatedRef.current = true;

            let target = decodedText.trim();
            if (target.startsWith("http://") || target.startsWith("https://")) {
              try {
                const urlObj = new URL(target);
                target = urlObj.pathname + urlObj.search + urlObj.hash;
              } catch (e) {
                console.error("Failed to parse scanned URL:", e);
              }
            }

            if (!target.startsWith("/")) {
              target = `/${target}`;
            }

            cleanupScanner(scanner)
              .catch(() => {})
              .finally(() => navigate(target));
          },
          () => {} // ignore per-frame failures
        );

        if (cancelled) {
          await cleanupScanner(scanner);
        }
      } catch (err) {
        if (cancelled) return;
        console.error("Camera start failed:", err);
        setError("Camera access denied. Please allow camera permission and reload.");
      }
    };

    startScanner();

    return () => {
      cancelled = true;
      const activeScanner = scannerRef.current ?? scanner;
      scannerRef.current = null;

      cleanupScanner(activeScanner).catch(() => {});
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0c0c0c",
        color: "#fff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Segoe UI', sans-serif",
        padding: 20,
      }}
    >
      <div
        style={{
          padding: "30px 20px",
          borderRadius: 24,
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.1)",
          maxWidth: 450,
          width: "100%",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: 24,
            marginBottom: 8,
            background: "linear-gradient(135deg, #4ea1ff, #64b5f6)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontWeight: 700,
          }}
        >
          Scan &amp; Go
        </h1>
        <p style={{ color: "rgba(255,255,255,0.5)", marginBottom: 24, fontSize: 14 }}>
          Position the building QR code within the frame
        </p>

        {error ? (
          <div
            style={{
              padding: "16px",
              borderRadius: 12,
              background: "rgba(239,68,68,0.1)",
              border: "1px solid rgba(239,68,68,0.3)",
              color: "#fca5a5",
              fontSize: 13,
              marginBottom: 16,
            }}
          >
            {error}
          </div>
        ) : null}

        {/* Html5Qrcode injects only the video element here — no library buttons */}
        <div
          id="reader"
          ref={readerRef}
          style={{
            width: "100%",
            overflow: "hidden",
            borderRadius: 16,
            background: "#000",
          }}
        />

        <div style={{ marginTop: 24, textAlign: "left" }}>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", marginBottom: 8 }}>
            Expected format example:
          </p>
          <code
            style={{
              display: "block",
              padding: "8px 12px",
              background: "rgba(0,0,0,0.3)",
              borderRadius: 8,
              fontSize: 11,
              color: "#4ea1ff",
              wordBreak: "break-all",
            }}
          >
            buildingA/b-pcb-design-lab/b-staircase
          </code>
        </div>

        <button
          onClick={() => navigate("/")}
          style={{
            marginTop: 32,
            background: "transparent",
            border: "1px solid rgba(255,255,255,0.15)",
            color: "rgba(255,255,255,0.6)",
            padding: "10px 20px",
            borderRadius: 10,
            cursor: "pointer",
            fontSize: 13,
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => (e.target.style.background = "rgba(255,255,255,0.05)")}
          onMouseLeave={(e) => (e.target.style.background = "transparent")}
        >
          Cancel
        </button>
      </div>

      <style>{`
        #reader video { width: 100% !important; border-radius: 12px; display: block; }
        #reader canvas { display: none; }
      `}</style>
    </div>
  );
}
