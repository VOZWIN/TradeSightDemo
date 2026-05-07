/**
 * Desktop wraps the screen in an Android-style phone frame.
 * Mobile fills the viewport.
 */
export default function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="phone-page">
      <div className="phone">
        <span className="phone-cam" aria-hidden />
        <div className="phone-screen">{children}</div>
      </div>

      <style>{`
        .phone-page {
          min-height: 100vh;
          background: rgb(10 13 16);
          display: flex; flex-direction: column;
          background-image:
            radial-gradient(ellipse at 70% 20%, rgba(232,160,32,0.06), transparent 50%),
            radial-gradient(ellipse at 30% 80%, rgba(42,110,78,0.05), transparent 50%);
        }
        .phone {
          /* mobile: fill viewport */
          width: 100%;
          height: 100vh;
          height: 100svh;
          background: rgb(var(--paper));
          display: flex;
          flex-direction: column;
          position: relative;
        }
        .phone-cam { display: none; }
        .phone-screen {
          flex: 1;
          background: rgb(var(--paper));
          display: flex; flex-direction: column;
          position: relative;
          overflow: hidden;
        }

        /* Desktop: render Android-style phone bezel */
        @media (min-width: 1024px) {
          .phone-page {
            justify-content: center; align-items: center;
            padding: 28px 16px;
          }
          .phone {
            width: 412px;
            height: 892px;
            min-height: 892px;
            background: #0a0c0e;
            border-radius: 44px;
            padding: 14px;
            box-shadow:
              inset 0 0 0 1.5px #2a3540,
              0 0 0 1.5px #1a2128,
              0 30px 80px rgba(0,0,0,0.6),
              0 0 80px rgba(232,160,32,0.06);
          }
          .phone::before {
            content: ""; position: absolute;
            right: -3px; top: 130px; width: 4px; height: 88px;
            background: linear-gradient(180deg, #1a2128, #0a0c0e, #1a2128);
            border-radius: 0 2px 2px 0;
          }
          .phone::after {
            content: ""; position: absolute;
            left: -3px; top: 160px; width: 4px; height: 56px;
            background: linear-gradient(180deg, #1a2128, #0a0c0e, #1a2128);
            border-radius: 2px 0 0 2px;
            box-shadow: 0 96px 0 0 #1a2128, 0 96px 0 -1.5px #0a0c0e;
          }
          .phone-cam {
            display: block; position: absolute;
            top: 22px; left: 50%; transform: translateX(-50%);
            width: 10px; height: 10px;
            background: #000; border: 1.5px solid #1a1a1a;
            border-radius: 50%;
            z-index: 30;
          }
          .phone-screen {
            border-radius: 32px;
          }
        }
      `}</style>
    </div>
  );
}
