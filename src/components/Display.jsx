import './Display.css'

// Two-line display: history on top, current value / result below
function Display({ history, value, isError }) {
  // Use a smaller font for long numbers so they always fit
  let valueClass = 'display-value'
  if (isError) {
    valueClass += ' display-value--error'
  } else if (value.length > 12) {
    valueClass += ' display-value--small'
  }

  return (
    <div className="display">
      <div className="display-history" aria-label="Calculation history">
        {history || '\u00A0'}
      </div>
      <output className={valueClass} aria-live="polite" aria-label="Current value">
        {value}
      </output>
    </div>
  )
}

export default Display
