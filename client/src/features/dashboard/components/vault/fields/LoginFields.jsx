import { useState } from "react";
import { Eye, EyeOff, RefreshCw } from "lucide-react";
import PasswordStrength from "../../../../../components/ui/PasswordStrength.jsx";

const inputClass =
  "h-11 w-full rounded-xl border border-border bg-bg px-4 text-sm text-text outline-none transition placeholder:text-text-dim focus:border-accent focus:ring-2 focus:ring-accent/10";

const labelClass = "mb-2 block text-sm font-semibold text-text-dim";

function generatePassword() {
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

  const randomValues = new Uint32Array(20);
  window.crypto.getRandomValues(randomValues);

  return Array.from(randomValues)
    .map((value) => characters[value % characters.length])
    .join("");
}

const LoginFields = ({ formData, onChange }) => {
  const [showPassword, setShowPassword] = useState(false);

  function handleGeneratePassword() {
    const event = {
      target: {
        name: "password",
        value: generatePassword(),
      },
    };

    onChange(event);
  }

  return (
    <div className="space-y-4">
      {/* Name */}
      <div>
        <label className={labelClass} htmlFor="loginName">
          Name
        </label>

        <input
          id="loginName"
          name="loginName"
          type="text"
          value={formData.loginName}
          onChange={onChange}
          placeholder="e.g. Notion"
          className={inputClass}
        />
      </div>

      {/* Website */}
      <div>
        <label className={labelClass} htmlFor="website">
          Website
        </label>

        <input
          id="website"
          name="website"
          type="url"
          value={formData.website}
          onChange={onChange}
          placeholder="example.com"
          className={inputClass}
        />
      </div>

      {/* Username */}
      <div>
        <label className={labelClass} htmlFor="username">
          Username or email
        </label>

        <input
          id="username"
          name="username"
          type="text"
          autoComplete="username"
          value={formData.username}
          onChange={onChange}
          className={inputClass}
        />
      </div>

      {/* Password */}
      <div>
        <label className={labelClass} htmlFor="password">
          Password
        </label>

        <div className="flex gap-2">
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            value={formData.password}
            onChange={onChange}
            placeholder="Enter or generate a password"
            className={`${inputClass} min-w-0 flex-1 font-mono`}
          />

          {/* Show / Hide password */}
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="flex h-11 w-12 shrink-0 items-center justify-center rounded-xl border border-border bg-bg text-text-dim transition hover:border-border-intense hover:text-text">
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>

          {/* Generate password */}
          <button
            type="button"
            onClick={handleGeneratePassword}
            aria-label="Generate password"
            className="flex h-11 w-12 shrink-0 items-center justify-center rounded-xl border border-border bg-bg text-text-dim transition hover:border-border-intense hover:text-text">
            <RefreshCw size={18} />
          </button>
        </div>

        
      </div>
    </div>
  );
};

export default LoginFields;
