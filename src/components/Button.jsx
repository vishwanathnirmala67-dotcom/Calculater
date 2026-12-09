import './Button.css'

// Reusable calculator button
function Button({ label, extraClass = '', onClick, ariaLabel }) {
  return (
    <button
      type="button"
      className={`calc-btn ${extraClass}`}
      onClick={onClick}
      aria-label={ariaLabel || label}
    >
      {label}
    </button>
  )
}

export default Button
