function Alert({ type = "info", message, children }) {
  if (!message && !children) return null;

  return <div className={`alert alert-${type}`}>{message || children}</div>;
}

export default Alert;
