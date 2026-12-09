import Button from './Button.jsx'
import './Keypad.css'

// Button layout in display order. "extraClass" controls color and size.
const BUTTONS = [
  { label: 'C', extraClass: 'btn-clear span-two', ariaLabel: 'Clear' },
  { label: 'DEL', extraClass: 'btn-delete', ariaLabel: 'Delete' },
  { label: '/', extraClass: 'btn-operator', ariaLabel: 'Divide' },

  { label: '7' },
  { label: '8' },
  { label: '9' },
  { label: '*', extraClass: 'btn-operator', ariaLabel: 'Multiply' },

  { label: '4' },
  { label: '5' },
  { label: '6' },
  { label: '-', extraClass: 'btn-operator', ariaLabel: 'Subtract' },

  { label: '1' },
  { label: '2' },
  { label: '3' },
  { label: '+', extraClass: 'btn-operator', ariaLabel: 'Add' },

  { label: '0', extraClass: 'btn-number span-two' },
  { label: '.', ariaLabel: 'Decimal point' },
  { label: '=', extraClass: 'btn-equals', ariaLabel: 'Equals' },
]

// Four-column grid of buttons. Every click is sent up to App.jsx.
function Keypad({ onButtonClick, activeOperator }) {
  return (
    <div className="keypad">
      {BUTTONS.map((button) => {
        const isActive = button.label === activeOperator
        const classes = `${button.extraClass || 'btn-number'}${isActive ? ' is-active' : ''}`

        return (
          <Button
            key={button.label}
            label={button.label}
            extraClass={classes}
            ariaLabel={button.ariaLabel}
            onClick={() => onButtonClick(button.label)}
          />
        )
      })}
    </div>
  )
}

export default Keypad
