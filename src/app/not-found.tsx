import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "404 - Page not found",
  robots: { index: false, follow: false },
};

// Styled to match the portfolio: dark background, teal accent, pill button, light heading with a bold teal word.
const css = `
#preloader { display: none !important; } /* no loading animation on an error page */
.nf { position: relative; z-index: 1; min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 32px 20px; overflow: hidden; background-color: #0d1115; background-image: radial-gradient(ellipse 65% 55% at 88% 8%, rgba(6, 148, 162, 0.40) 0%, rgba(6, 148, 162, 0) 62%), radial-gradient(ellipse 55% 50% at 6% 94%, rgba(99, 102, 241, 0.26) 0%, rgba(99, 102, 241, 0) 62%), radial-gradient(ellipse 40% 35% at 62% 100%, rgba(236, 72, 153, 0.12) 0%, rgba(236, 72, 153, 0) 65%), linear-gradient(135deg, #0b1318 0%, #14171a 52%, #0a1b21 100%); font-family: "Poppins", system-ui, sans-serif; }
.nf-lines { position: absolute; inset: 0; display: flex; justify-content: space-evenly; pointer-events: none; }
.nf-lines span { width: 1px; height: 100%; border-right: 1px dashed rgba(255, 255, 255, 0.07); }
.nf-card { position: relative; width: 100%; max-width: 620px; padding: 48px 40px 44px; text-align: center; background: rgba(28, 29, 31, 0.78); border: 1px solid rgba(255, 255, 255, 0.09); border-radius: 24px; box-shadow: 0 30px 70px rgba(0, 0, 0, 0.45); -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px); }
.nf-logo { display: inline-flex; align-items: center; justify-content: center; width: 72px; height: 72px; margin-bottom: 8px; border: 1px solid #333; border-radius: 50%; background: #17181a; transition: transform 0.3s, border-color 0.3s; }
.nf-logo:hover { transform: scale(1.06); border-color: #00a6bc; }
.nf-logo img { width: 44px; height: 44px; object-fit: contain; }
.nf-code { margin: 0; font-size: clamp(96px, 22vw, 168px); font-weight: 700; line-height: 1; letter-spacing: -0.04em; background-image: linear-gradient(135deg, #00a6bc 10%, #5eead4 55%, #818cf8 100%); -webkit-background-clip: text; background-clip: text; color: transparent; -webkit-text-fill-color: transparent; }
.nf-title { margin: 10px 0 0; font-size: clamp(26px, 5vw, 38px); font-weight: 200; line-height: 1.27; color: #fff; }
.nf-title b { font-weight: 600; color: #00a6bc; }
.nf-text { max-width: 440px; margin: 16px auto 0; font-size: 15px; line-height: 1.75; color: #999; }
.nf-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 32px; }
.nf-btn { display: inline-flex; align-items: center; gap: 10px; padding: 15px 30px; border: 1px solid #00a6bc; border-radius: 999px; background: #00a6bc; color: #fff; font-size: 15px; font-weight: 500; text-decoration: none; transition: 0.3s; }
.nf-btn:hover { background: #0eb9d0; border-color: #0eb9d0; transform: translateY(-3px); box-shadow: 0 12px 28px rgba(0, 166, 188, 0.35); }
.nf-btn.nf-ghost { background: transparent; border-color: #3a3b3d; color: #e6e6e6; }
.nf-btn.nf-ghost:hover { border-color: #00a6bc; background: rgba(0, 166, 188, 0.1); box-shadow: none; }
@media (max-width: 520px) { .nf-card { padding: 36px 22px 34px; } .nf-btn { width: 100%; justify-content: center; } }
`;

export default function NotFound() {
  return (
    <main className="nf">
      <style>{css}</style>
      <div className="nf-lines" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>
      <div className="nf-card">
        <Link href="/" className="nf-logo" aria-label="Go to the home page">
          <img src="/images/ab-logo.png" alt="Ashishya Barik" />
        </Link>
        <p className="nf-code">404</p>
        <h1 className="nf-title">
          Page <b>not found</b>
        </h1>
        <p className="nf-text">
          Sorry, the page you are looking for does not exist, has been moved, or the link is incorrect. Let&apos;s get
          you back on track.
        </p>
        <div className="nf-actions">
          <Link href="/" className="nf-btn">
            <i className="fal fa-home"></i> Go back home
          </Link>
          <Link href="/#contact" className="nf-btn nf-ghost">
            <i className="fal fa-envelope"></i> Contact me
          </Link>
        </div>
      </div>
    </main>
  );
}
