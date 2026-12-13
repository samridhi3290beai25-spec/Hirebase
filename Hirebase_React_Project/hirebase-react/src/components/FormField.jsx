// REUSABLE INPUT COMPONENT (controlled component).
// The parent keeps the value in state and passes it in with `value`,
// and we tell the parent about every key press through `onChange`.
// If there is an error message, the field turns red and shows it.
function FormField({ label, id, type = "text", value, onChange, error, as = "input", children, ...rest }) {
  const className = error ? "invalid" : "";

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>

      {as === "textarea" && (
        <textarea id={id} name={id} value={value} onChange={onChange} className={className} {...rest} />
      )}

      {as === "select" && (
        <select id={id} name={id} value={value} onChange={onChange} className={className} {...rest}>
          {children}
        </select>
      )}

      {as === "input" && (
        <input id={id} name={id} type={type} value={value} onChange={onChange} className={className} {...rest} />
      )}

      {error && <div className="field-error-msg">⚠️ {error}</div>}
    </div>
  );
}

export default FormField;
