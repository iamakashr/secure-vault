const inputClass =
  "h-11 w-full rounded-xl border border-border bg-bg px-4 text-sm text-text outline-none transition placeholder:text-text-dim focus:border-accent focus:ring-2 focus:ring-accent/10";

const labelClass = "mb-2 block text-sm font-semibold text-text-dim";

const SecureNoteFields = ({ register, errors }) => {
  return (
    <div className="space-y-4">
      <div>
        <label className={labelClass} htmlFor="noteTitle">
          Title
        </label>

        <input
          id="noteTitle"
          type="text"
          placeholder="Enter note title"
          className={inputClass}
          {...register("noteTitle")}
        />

        {errors.noteTitle && (
          <p className="mt-1 text-xs text-red-500">
            {errors.noteTitle.message}
          </p>
        )}
      </div>

      <div>
        <label className={labelClass} htmlFor="noteContent">
          Note
        </label>

        <textarea
          id="noteContent"
          rows={7}
          placeholder="Write your secure note..."
          className="w-full resize-y rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text outline-none transition placeholder:text-text-dim focus:border-accent focus:ring-2 focus:ring-accent/10"
          {...register("noteContent")}
        />

        {errors.noteContent && (
          <p className="mt-1 text-xs text-red-500">
            {errors.noteContent.message}
          </p>
        )}
      </div>
    </div>
  );
};

export default SecureNoteFields;
