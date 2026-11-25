import Button from "../../../components/ui/Button";
import IconBadge from "../../../components/ui/IconBadge";
import Toggle from "../../../components/ui/Toggle";
import PasswordIssueCard from "../../../features/dashboard/components/PasswordIssueCard.jsx";
import {
  securityScoreData,
  passwordIssuesData,
  protectionSettingsData,
  activeSessionsData,
} from "../../dashboard/data/securityData.js";

const Security = () => {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-4xl font-bold text-text">Security</h1>
        <p className="text-text-dim text-sm mt-1">
          Protect your vault and review how it’s being accessed.
        </p>
      </div>

      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-12 bg-bg-tertiary border border-border px-7 py-6 rounded-2xl">
          <div className="flex items-center gap-8">
            <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
              <svg
                className="absolute inset-0 h-full w-full -rotate-90"
                viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="43"
                  fill="none"
                  stroke="var(--color-border)"
                  strokeWidth="9"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="43"
                  fill="none"
                  stroke="var(--color-danger)"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray={securityScoreData.strokeDasharray}
                />
              </svg>

              <span className="text-center text-3xl font-bold text-text">
                {securityScoreData.score}
              </span>
            </div>

            <div>
              <p className="text-xs font-medium text-text-dim">
                Security score
              </p>
              <h2 className="text-2xl font-bold text-danger mt-0.5">
                {securityScoreData.status}
              </h2>
              <p className="text-sm text-text-dim mt-2">
                {securityScoreData.description}
              </p>
            </div>
          </div>
        </div>

        <div className="col-span-6 border border-border bg-bg-tertiary p-7 rounded-2xl">
          <h2 className="text-lg font-semibold text-text">Protection</h2>

          <div className="mt-3 divide-y divide-border-soft">
            {protectionSettingsData.map((setting) => (
              <div
                key={setting.id}
                className="flex justify-between items-center gap-4 py-4 first:pt-4 last:pb-0">
                <div>
                  <h3 className="text-sm font-semibold text-text">
                    {setting.title}
                  </h3>
                  <p className="text-xs text-text-dim mt-1">
                    {setting.description}
                  </p>
                </div>

                {setting.type === "toggle" ? (
                  <Toggle />
                ) : (
                  <Button size="sm" variant="outline">
                    {setting.buttonText}
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-6 border border-border bg-bg-tertiary p-7 rounded-2xl">
          <h2 className="text-lg font-semibold text-text">Active sessions</h2>

          <div className="mt-3 divide-y divide-border-soft">
            {activeSessionsData.map((session) => (
              <div
                key={session.id}
                className="flex justify-between items-center gap-4 py-4 first:pt-4 last:pb-0">
                <div className="flex items-center gap-3.5">
                  <IconBadge Icon={session.Icon} size={18} hoverable />
                  <div>
                    <h3 className="text-sm font-semibold text-text">
                      {session.device}
                    </h3>
                    <p className="text-xs text-text-dim mt-1">
                      {session.location} ·{" "}
                      {session.isCurrentDevice ? (
                        <span className="text-success">{session.status}</span>
                      ) : (
                        session.status
                      )}
                    </p>
                  </div>
                </div>

                {session.isCurrentDevice ? (
                  <span className="rounded-lg bg-bg-secondary border border-border px-3 py-1.5 text-xs font-medium text-text-dim">
                    This device
                  </span>
                ) : (
                  <Button variant="outline" size="sm">
                    Revoke
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>

        {passwordIssuesData.map((issue) => (
          <PasswordIssueCard
            key={issue.id}
            title={issue.title}
            count={issue.count}
            Icon={issue.Icon}
            variant={issue.variant}
            items={issue.items}
            footerText={issue.footerText}
            onChangeClick={(item) => console.log(`Change ${issue.id}:`, item)}
          />
        ))}
      </div>
    </div>
  );
};

export default Security;
