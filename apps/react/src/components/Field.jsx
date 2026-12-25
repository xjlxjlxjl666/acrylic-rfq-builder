export function TextField({ id, label, placeholder, value, onChange, maxLength, type = 'text' }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        maxLength={maxLength}
        value={value}
        onChange={(event) => onChange(id, event.target.value)}
      />
    </label>
  );
}

export function NumberField({ id, label, placeholder, value, onChange, unit, step = '1', min = '0' }) {
  return (
    <label className="field">
      <span>{label}</span>
      <span className="unit-input">
        <input
          id={id}
          type="number"
          min={min}
          step={step}
          placeholder={placeholder}
          value={value}
          onChange={(event) => onChange(id, event.target.value)}
        />
        <em>{unit}</em>
      </span>
    </label>
  );
}

export function SelectField({ id, label, value, options, onChange }) {
  return (
    <label className="field">
      <span>{label}</span>
      <select id={id} value={value} onChange={(event) => onChange(id, event.target.value)}>
        {options.map((option) => (
          <option value={option} key={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
