import { useState } from "react";

import Button from "../../../components/ui/Button";
import Toggle from "../../../components/ui/Toggle";
import SelectTrigger from "../../../components/ui/SelectTrigger";

const Settings = () => {
  const [theme, setTheme] = useState("dark");

  const [settings, setSettings] = useState({
    emailOtp: true,
    lockOnClose: true,
    breachAlerts: true,
    securityAlerts: true,
    passwordReminders: true,
    weeklySummary: false,
  });

  const [autoLock, setAutoLock] = useState("5");
  const [clipboardTimeout, setClipboardTimeout] = useState("30");

  const updateSetting = (key, value) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const autoLockOptions = [
    { value: "1", label: "1 minute" },
    { value: "5", label: "5 minutes" },
    { value: "10", label: "10 minutes" },
    { value: "15", label: "15 minutes" },
    { value: "30", label: "30 minutes" },
  ];

  const clipboardOptions = [
    { value: "15", label: "15 seconds" },
    { value: "30", label: "30 seconds" },
    { value: "60", label: "1 minute" },
    { value: "120", label: "2 minutes" },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-text">Settings</h1>
        <p className="text-text-dim text-sm mt-1">
          Tune how SecureVault looks and behaves.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-6 items-start">
        <div className="flex flex-col gap-6">
          <div className="border border-border rounded-2xl p-7 bg-bg-tertiary">
            <h3 className="text-lg font-bold text-text mb-7">Appearance</h3>

            <div className="flex items-center justify-between gap-4">
              <div>
                <h4 className="text-sm font-bold text-text">Theme</h4>
                <p className="text-sm text-text-dim mt-1">
                  Choose how SecureVault looks
                </p>
              </div>

              <div className="inline-flex rounded-xl border border-border bg-bg-secondary overflow-hidden">
                {["light", "dark"].map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setTheme(option)}
                    className={`px-4 py-2 text-sm font-medium capitalize transition-colors ${
                      theme === option
                        ? "bg-bg-tertiary text-text"
                        : "text-text-dim hover:text-text"
                    }`}>
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="border border-border rounded-2xl p-7 bg-bg-tertiary">
            <h3 className="text-lg font-bold text-text mb-7">Security</h3>

            <div className="flex items-center justify-between gap-4 pb-5 border-b border-border">
              <div>
                <h4 className="text-sm font-bold text-text">
                  Email OTP verification
                </h4>
                <p className="text-sm text-text-dim mt-1">
                  Require a one-time code for new sign-ins
                </p>
              </div>

              <Toggle
                checked={settings.emailOtp}
                onChange={(value) => updateSetting("emailOtp", value)}
                label="Email OTP verification"
              />
            </div>

            <div className="flex items-center justify-between gap-4 py-5 border-b border-border">
              <div>
                <h4 className="text-sm font-bold text-text">Auto-lock vault</h4>
                <p className="text-sm text-text-dim mt-1">
                  Lock after a period of inactivity
                </p>
              </div>

              <SelectTrigger
                value={autoLock}
                onChange={setAutoLock}
                options={autoLockOptions}
                variant="filled"
              />
            </div>

            <div className="flex items-center justify-between gap-4 py-5 border-b border-border">
              <div>
                <h4 className="text-sm font-bold text-text">
                  Lock when browser closes
                </h4>
                <p className="text-sm text-text-dim mt-1">
                  Require the master password on next visit
                </p>
              </div>

              <Toggle
                checked={settings.lockOnClose}
                onChange={(value) => updateSetting("lockOnClose", value)}
                label="Lock when browser closes"
              />
            </div>

            <div className="flex items-center justify-between gap-4 py-5 border-b border-border">
              <div>
                <h4 className="text-sm font-bold text-text">Clear clipboard</h4>
                <p className="text-sm text-text-dim mt-1">
                  Remove copied passwords automatically
                </p>
              </div>

              <SelectTrigger
                value={clipboardTimeout}
                onChange={setClipboardTimeout}
                options={clipboardOptions}
                variant="filled"
              />
            </div>

            <div className="flex items-center justify-between gap-4 pt-5">
              <div>
                <h4 className="text-sm font-bold text-text">Breach alerts</h4>
                <p className="text-sm text-text-dim mt-1">
                  Notify me when a password is compromised
                </p>
              </div>

              <Toggle
                checked={settings.breachAlerts}
                onChange={(value) => updateSetting("breachAlerts", value)}
                label="Breach alerts"
              />
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-6">
          {/* Notifications */}
          <div className="border border-border rounded-2xl p-7 bg-bg-tertiary">
            <h3 className="text-lg font-bold text-text mb-7">Notifications</h3>

            <div className="flex items-center justify-between gap-4 pb-5 border-b border-border">
              <div>
                <h4 className="text-sm font-bold text-text">Security alerts</h4>
                <p className="text-sm text-text-dim mt-1">
                  New sign-ins and account changes
                </p>
              </div>

              <Toggle
                checked={settings.securityAlerts}
                onChange={(value) => updateSetting("securityAlerts", value)}
                label="Security alerts"
              />
            </div>

            <div className="flex items-center justify-between gap-4 py-5 border-b border-border">
              <div>
                <h4 className="text-sm font-bold text-text">
                  Password reminders
                </h4>
                <p className="text-sm text-text-dim mt-1">
                  Weak, reused and old passwords
                </p>
              </div>

              <Toggle
                checked={settings.passwordReminders}
                onChange={(value) => updateSetting("passwordReminders", value)}
                label="Password reminders"
              />
            </div>

            <div className="flex items-center justify-between gap-4 pt-5">
              <div>
                <h4 className="text-sm font-bold text-text">
                  Weekly security summary
                </h4>
                <p className="text-sm text-text-dim mt-1">
                  A short email with your vault health
                </p>
              </div>

              <Toggle
                checked={settings.weeklySummary}
                onChange={(value) => updateSetting("weeklySummary", value)}
                label="Weekly security summary"
              />
            </div>
          </div>

          {/* Your Data */}
          <div className="border border-border rounded-2xl p-7 bg-bg-tertiary">
            <h3 className="text-lg font-bold text-text mb-7">Your data</h3>

            <div className="flex items-center justify-between gap-4 pb-5 border-b border-border">
              <div>
                <h4 className="text-sm font-bold text-text">Export vault</h4>
                <p className="text-sm text-text-dim mt-1">
                  Download an encrypted backup
                </p>
              </div>

              <Button variant="outline" size="sm">
                Export
              </Button>
            </div>

            <div className="flex items-center justify-between gap-4 pt-5">
              <div>
                <h4 className="text-sm font-bold text-text">Import</h4>
                <p className="text-sm text-text-dim mt-1">
                  Bring in items from a file
                </p>
              </div>

              <Button variant="outline" size="sm">
                Import
              </Button>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="border border-danger/50 rounded-2xl p-7 bg-bg-tertiary">
            <h3 className="text-lg font-bold text-text mb-2">Danger zone</h3>

            <p className="text-sm text-text-dim mb-6">
              Permanently delete every item in your vault.
            </p>

            <Button
              variant="outline"
              size="md"
              className="border-danger text-danger hover:bg-danger/10 hover:border-danger">
              Delete all items
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
