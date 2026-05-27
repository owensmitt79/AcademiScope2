export function FormField({ label, name, required, error, children, hint }) {
  return (
    <div className="form-group">
      {label && (
        <label htmlFor={name}>
          {label} {required && <span className="required">*</span>}
        </label>
      )}
      {children}
      {hint && <p className="form-hint">{hint}</p>}
      {error && <span className="form-error visible">{error}</span>}
    </div>
  );
}

export function FormSuccess({ message }) {
  if (!message) return null;
  return (
    <div className="form-success visible" role="alert">
      {message}
    </div>
  );
}
