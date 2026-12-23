import { useState } from "react";
import { Eye, EyeOff, RefreshCw } from "lucide-react";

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

const LoginFields = ({ register, setValue, errors }) => {
  const [showPassword, setShowPassword] = useState(false);

  function handleGeneratePassword() {
    setValue("password", generatePassword(), {
      shouldValidate: true,
      shouldDirty: true,
    });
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
          type="text"
          placeholder="e.g. Notion"
          className={inputClass}
          {...register("loginName")}
        />

        {errors.loginName && (
          <p className="mt-1 text-xs text-red-500">
            {errors.loginName.message}
          </p>
        )}
      </div>

      {/* Website */}
      <div>
        <label className={labelClass} htmlFor="website">
          Website
        </label>

        <input
          id="website"
          type="url"
          placeholder="example.com"
          className={inputClass}
          {...register("website")}
        />

        {errors.website && (
          <p className="mt-1 text-xs text-red-500">{errors.website.message}</p>
        )}
      </div>

      {/* Username */}
      <div>
        <label className={labelClass} htmlFor="username">
          Username or email
        </label>

        <input
          id="username"
          type="text"
          autoComplete="username"
          className={inputClass}
          {...register("username")}
        />

        {errors.username && (
          <p className="mt-1 text-xs text-red-500">{errors.username.message}</p>
        )}
      </div>

      {/* Password */}
      <div>
        <label className={labelClass} htmlFor="password">
          Password
        </label>

        <div className="flex gap-2">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Enter or generate a password"
            className={`${inputClass} min-w-0 flex-1 font-mono`}
            {...register("password")}
          />

          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="flex h-11 w-12 shrink-0 items-center justify-center rounded-xl border border-border bg-bg text-text-dim transition hover:border-border-intense hover:text-text">
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>

          <button
            type="button"
            onClick={handleGeneratePassword}
            aria-label="Generate password"
            className="flex h-11 w-12 shrink-0 items-center justify-center rounded-xl border border-border bg-bg text-text-dim transition hover:border-border-intense hover:text-text">
            <RefreshCw size={18} />
          </button>
        </div>

        {errors.password && (
          <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>
        )}
      </div>
    </div>
  );
};

export default LoginFields;
