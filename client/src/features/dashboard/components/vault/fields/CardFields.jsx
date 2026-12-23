const inputClass =
  "h-11 w-full rounded-xl border border-border bg-bg px-4 text-sm text-text outline-none transition placeholder:text-text-dim focus:border-accent focus:ring-2 focus:ring-accent/10";

const labelClass = "mb-2 block text-sm font-semibold text-text-dim";

const CardFields = ({ register, errors }) => {
  return (
    <div className="space-y-4">
      <div>
        <label className={labelClass} htmlFor="cardName">
          Name
        </label>

        <input
          id="cardName"
          type="text"
          placeholder="e.g. Personal Visa"
          className={inputClass}
          {...register("cardName")}
        />

        {errors.cardName && (
          <p className="mt-1 text-xs text-red-500">{errors.cardName.message}</p>
        )}
      </div>

      <div>
        <label className={labelClass} htmlFor="cardholder">
          Cardholder name
        </label>

        <input
          id="cardholder"
          type="text"
          autoComplete="cc-name"
          placeholder="Name on card"
          className={inputClass}
          {...register("cardholder")}
        />

        {errors.cardholder && (
          <p className="mt-1 text-xs text-red-500">
            {errors.cardholder.message}
          </p>
        )}
      </div>

      <div>
        <label className={labelClass} htmlFor="cardNumber">
          Card number
        </label>

        <input
          id="cardNumber"
          type="text"
          inputMode="numeric"
          autoComplete="cc-number"
          placeholder="Enter card number"
          className={inputClass}
          {...register("cardNumber")}
        />

        {errors.cardNumber && (
          <p className="mt-1 text-xs text-red-500">
            {errors.cardNumber.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass} htmlFor="expiryDate">
            Expiry date
          </label>

          <input
            id="expiryDate"
            type="text"
            autoComplete="cc-exp"
            placeholder="MM/YY"
            className={inputClass}
            {...register("expiryDate")}
          />

          {errors.expiryDate && (
            <p className="mt-1 text-xs text-red-500">
              {errors.expiryDate.message}
            </p>
          )}
        </div>

        <div>
          <label className={labelClass} htmlFor="cvv">
            CVV
          </label>

          <input
            id="cvv"
            type="password"
            inputMode="numeric"
            autoComplete="cc-csc"
            placeholder="CVV"
            className={inputClass}
            {...register("cvv")}
          />

          {errors.cvv && (
            <p className="mt-1 text-xs text-red-500">{errors.cvv.message}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CardFields;
