import type { Metadata } from "next";
import { editorConfigured, isAuthenticated } from "@/lib/auth";
import { getContent } from "@/lib/content";
import EditorApp from "./EditorApp";
import LoginForm from "./LoginForm";

export const metadata: Metadata = {
  title: "Page Editor",
  robots: { index: false, follow: false }, // keep this page out of Google
};
export const dynamic = "force-dynamic"; // always check the login on every visit

export default async function PageEditor() {
  if (!editorConfigured()) {
    return (
      <main className="pe pe-center">
        <div className="pe-login">
          <h1>Page Editor is not set up</h1>
          <p className="pe-muted">
            Add these lines to your <code>.env.local</code> file, then restart the server:
          </p>
          <pre className="pe-code">EDITOR_USERNAME=your-username{"\n"}EDITOR_PASSWORD=your-password</pre>
        </div>
      </main>
    );
  }
  if (!(await isAuthenticated())) return <LoginForm />;
  return <EditorApp initial={await getContent()} />;
}
