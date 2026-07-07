function FormInput({ label, id, error, className = "", ...props }) {
  return (
    <div className={`form-group ${className}`.trim()}>
      {label && <label htmlFor={id}>{label}</label>}
      <input id={id} {...props} />
      {error && <small className="field-error">{error}</small>}
    </div>
  );
}

export default FormInput;
