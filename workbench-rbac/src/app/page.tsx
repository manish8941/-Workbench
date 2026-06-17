import { ArrowRight, KeyRound, UsersRound } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="overview-band">
        <div>
          <p className="eyebrow">Admin workbench</p>
          <h1>Custom roles for teams that need more than four defaults.</h1>
          <p className="intro">
            Create permission-backed roles, assign more than one role to a user, and inspect the final access grants
            before handing the setup back to a team admin.
          </p>
        </div>
        <div className="overview-actions">
          <Link href="/roles" className="primary-link">
            <KeyRound size={17} />
            Manage roles
            <ArrowRight size={16} />
          </Link>
          <Link href="/users" className="secondary-link">
            <UsersRound size={17} />
            Assign users
          </Link>
        </div>
      </section>

      <section className="summary-grid" aria-label="Workflow summary">
        <div>
          <span>01</span>
          <h2>Define roles</h2>
          <p>Use the fixed Workbench matrix and keep each role scoped to the work it actually supports.</p>
        </div>
        <div>
          <span>02</span>
          <h2>Assign coverage</h2>
          <p>Users can hold multiple roles, which mirrors cross-functional project teams.</p>
        </div>
        <div>
          <span>03</span>
          <h2>Review access</h2>
          <p>Effective permissions are resolved from all assigned roles with additive Set-union logic.</p>
        </div>
      </section>
    </main>
  );
}
