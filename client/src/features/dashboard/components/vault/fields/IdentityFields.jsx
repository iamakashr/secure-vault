const inputClass =
  "h-11 w-full rounded-xl border border-border bg-bg px-4 text-sm text-text outline-none transition placeholder:text-text-dim focus:border-accent focus:ring-2 focus:ring-accent/10";

const labelClass = "mb-2 block text-sm font-semibold text-text-dim";

const IdentityFields = ({ formData, onChange }) => {
  return (
    <div className="space-y-4">
      <div>
        <label className={labelClass} htmlFor="identityName">
          Identity name
        </label>
        <input
          id="identityName"
          name="identityName"
          type="text"
          value={formData.identityName}
          onChange={onChange}
          placeholder="e.g. Personal Identity"
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="fullName">
          Full name
        </label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          autoComplete="name"
          value={formData.fullName}
          onChange={onChange}
          placeholder="Enter full name"
          className={inputClass}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass} htmlFor="identityEmail">
            Email
          </label>
          <input
            id="identityEmail"
            name="identityEmail"
            type="email"
            autoComplete="email"
            value={formData.identityEmail}
            onChange={onChange}
            placeholder="Email address"
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="phone">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={formData.phone}
            onChange={onChange}
            placeholder="Phone number"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="dateOfBirth">
          Date of birth
        </label>
        <input
          id="dateOfBirth"
          name="dateOfBirth"
          type="date"
          value={formData.dateOfBirth}
          onChange={onChange}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="address">
          Address
        </label>
        <textarea
          id="address"
          name="address"
          rows={3}
          value={formData.address}
          onChange={onChange}
          placeholder="Enter address"
          className="w-full resize-y rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text outline-none transition placeholder:text-text-dim focus:border-accent focus:ring-2 focus:ring-accent/10"
        />
      </div>
    </div>
  );
};

export default IdentityFields;
