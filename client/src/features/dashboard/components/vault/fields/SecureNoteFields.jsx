const inputClass =
  "h-11 w-full rounded-xl border border-border bg-bg px-4 text-sm text-text outline-none transition placeholder:text-text-dim focus:border-accent focus:ring-2 focus:ring-accent/10";

const labelClass = "mb-2 block text-sm font-semibold text-text-dim";

const SecureNoteFields = ({ formData, onChange }) => {
  return (
    <div className="space-y-4">
      <div>
        <label className={labelClass} htmlFor="noteTitle">
          Title
        </label>
        <input
          id="noteTitle"
          name="noteTitle"
          type="text"
          value={formData.noteTitle}
          onChange={onChange}
          placeholder="Enter note title"
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="noteContent">
          Note
        </label>
        <textarea
          id="noteContent"
          name="noteContent"
          rows={7}
          value={formData.noteContent}
          onChange={onChange}
          placeholder="Write your secure note..."
          className="w-full resize-y rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text outline-none transition placeholder:text-text-dim focus:border-accent focus:ring-2 focus:ring-accent/10"
        />
      </div>
    </div>
  );
};

export default SecureNoteFields;
