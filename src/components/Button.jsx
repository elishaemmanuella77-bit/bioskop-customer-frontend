import { Link } from "react-router-dom";

function Button({ children, to, type = "button", variant = "primary", className = "", disabled = false, onClick }) {
  const classes = `btn btn-${variant} ${className}`.trim();

  if (to) {
    return (
      <Link className={classes} to={to} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} type={type} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}

export default Button;
