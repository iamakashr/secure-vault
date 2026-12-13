const inputClass =
  "h-11 w-full rounded-xl border border-border bg-bg px-4 text-sm text-text outline-none transition placeholder:text-text-dim focus:border-accent focus:ring-2 focus:ring-accent/10";

const labelClass = "mb-2 block text-sm font-semibold text-text-dim";

const CardFields = ({ formData, onChange }) => {
  return (
    <div className="space-y-4">
      <div>
        <label className={labelClass} htmlFor="cardName">
          Name
        </label>
        <input
          id="cardName"
          name="cardName"
          type="text"
          value={formData.cardName}
          onChange={onChange}
          placeholder="e.g. Personal Visa"
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="cardholder">
          Cardholder name
        </label>
        <input
          id="cardholder"
          name="cardholder"
          type="text"
          autoComplete="cc-name"
          value={formData.cardholder}
          onChange={onChange}
          placeholder="Name on card"
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="cardNumber">
          Card number
        </label>
        <input
          id="cardNumber"
          name="cardNumber"
          type="text"
          inputMode="numeric"
          autoComplete="cc-number"
          value={formData.cardNumber}
          onChange={onChange}
          placeholder="Enter card number"
          className={inputClass}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass} htmlFor="expiryDate">
            Expiry date
          </label>
          <input
            id="expiryDate"
            name="expiryDate"
            type="text"
            autoComplete="cc-exp"
            value={formData.expiryDate}
            onChange={onChange}
            placeholder="MM/YY"
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="cvv">
            CVV
          </label>
          <input
            id="cvv"
            name="cvv"
            type="password"
            inputMode="numeric"
            autoComplete="cc-csc"
            value={formData.cvv}
            onChange={onChange}
            placeholder="CVV"
            className={inputClass}
          />
        </div>
      </div>
    </div>
  );
};

export default CardFields;
