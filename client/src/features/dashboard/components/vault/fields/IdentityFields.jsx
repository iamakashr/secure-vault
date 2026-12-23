const inputClass =
  "h-11 w-full rounded-xl border border-border bg-bg px-4 text-sm text-text outline-none transition placeholder:text-text-dim focus:border-accent focus:ring-2 focus:ring-accent/10";

const labelClass = "mb-2 block text-sm font-semibold text-text-dim";

const IdentityFields = ({ register, errors }) => {
  return (
    <div className="space-y-4">
      <div>
        <label className={labelClass} htmlFor="identityName">
          Identity name
        </label>

        <input
          id="identityName"
          type="text"
          placeholder="e.g. Personal Identity"
          className={inputClass}
          {...register("identityName")}
        />

        {errors.identityName && (
          <p className="mt-1 text-xs text-red-500">
            {errors.identityName.message}
          </p>
        )}
      </div>

      <div>
        <label className={labelClass} htmlFor="fullName">
          Full name
        </label>

        <input
          id="fullName"
          type="text"
          autoComplete="name"
          placeholder="Enter full name"
          className={inputClass}
          {...register("fullName")}
        />

        {errors.fullName && (
          <p className="mt-1 text-xs text-red-500">{errors.fullName.message}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass} htmlFor="identityEmail">
            Email
          </label>

          <input
            id="identityEmail"
            type="email"
            autoComplete="email"
            placeholder="Email address"
            className={inputClass}
            {...register("identityEmail")}
          />

          {errors.identityEmail && (
            <p className="mt-1 text-xs text-red-500">
              {errors.identityEmail.message}
            </p>
          )}
        </div>

        <div>
          <label className={labelClass} htmlFor="phone">
            Phone
          </label>

          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="Phone number"
            className={inputClass}
            {...register("phone")}
          />

          {errors.phone && (
            <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="dateOfBirth">
          Date of birth
        </label>

        <input
          id="dateOfBirth"
          type="date"
          className={inputClass}
          {...register("dateOfBirth")}
        />

        {errors.dateOfBirth && (
          <p className="mt-1 text-xs text-red-500">
            {errors.dateOfBirth.message}
          </p>
        )}
      </div>

      <div>
        <label className={labelClass} htmlFor="address">
          Address
        </label>

        <textarea
          id="address"
          rows={3}
          placeholder="Enter address"
          className="w-full resize-y rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text outline-none transition placeholder:text-text-dim focus:border-accent focus:ring-2 focus:ring-accent/10"
          {...register("address")}
        />

        {errors.address && (
          <p className="mt-1 text-xs text-red-500">{errors.address.message}</p>
        )}
      </div>
    </div>
  );
};

export default IdentityFields;
