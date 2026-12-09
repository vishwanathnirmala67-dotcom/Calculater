import { useState, useEffect } from 'react'
import Display from './components/Display.jsx'
import Keypad from './components/Keypad.jsx'
import { computeResult, isErrorResult } from './utils/calculator.js'
import './App.css'

const MAX_DIGITS = 16
const OPERATORS = ['+', '-', '*', '/']

function App() {
  // Number currently shown on the second (big) line of the display
  const [currentValue, setCurrentValue] = useState('0')
  // Number stored before an operator was pressed, e.g. "45" in "45 +"
  const [previousValue, setPreviousValue] = useState(null)
  // Operator waiting to be applied: "+", "-", "*", "/" or null
  const [operator, setOperator] = useState(null)
  // Text shown on the first (small) line of the display
  const [history, setHistory] = useState('')
  // When true, the next digit replaces currentValue instead of being appended
  const [overwrite, setOverwrite] = useState(false)
  // True after an invalid calculation such as dividing by zero
  const [isError, setIsError] = useState(false)

  // C button: reset everything to the starting state
  function clearAll() {
    setCurrentValue('0')
    setPreviousValue(null)
    setOperator(null)
    setHistory('')
    setOverwrite(false)
    setIsError(false)
  }

  // Number buttons 0-9
  function handleNumber(digit) {
    // After an error, start a fresh calculation with the pressed digit
    if (isError) {
      clearAll()
      setCurrentValue(digit)
      return
    }

    // After "=" or an operator, start typing a new number
    if (overwrite) {
      setCurrentValue(digit)
      setOverwrite(false)
      return
    }

    // Replace the starting "0" instead of showing "05"
    if (currentValue === '0') {
      setCurrentValue(digit)
      return
    }

    if (currentValue.replace(/[-.]/g, '').length >= MAX_DIGITS) {
      return
    }

    setCurrentValue(currentValue + digit)
  }

  // Decimal point button
  function handleDecimal() {
    if (isError) {
      clearAll()
      setCurrentValue('0.')
      return
    }

    if (overwrite) {
      setCurrentValue('0.')
      setOverwrite(false)
      return
    }

    // Only one decimal point is allowed in a number
    if (currentValue.includes('.')) {
      return
    }

    setCurrentValue(currentValue + '.')
  }

  // Shows an error message and locks the calculator until the next input
  function showError(message, historyText) {
    setCurrentValue(message)
    setHistory(historyText)
    setPreviousValue(null)
    setOperator(null)
    setOverwrite(true)
    setIsError(true)
  }

  // Operator buttons + - * /
  function handleOperator(nextOperator) {
    if (isError) {
      return
    }

    // User pressed two operators in a row: just swap the operator
    if (operator && overwrite) {
      setOperator(nextOperator)
      setHistory(`${previousValue} ${nextOperator}`)
      return
    }

    // Chained operation: 45 + 5 + ... calculates 50 immediately
    if (operator && previousValue !== null) {
      const result = computeResult(previousValue, currentValue, operator)

      if (isErrorResult(result)) {
        showError(result, `${previousValue} ${operator} ${currentValue}`)
        return
      }

      setCurrentValue(result)
      setPreviousValue(result)
      setHistory(`${result} ${nextOperator}`)
    } else {
      // First operator, or continuing from a previous "=" result
      setPreviousValue(currentValue)
      setHistory(`${currentValue} ${nextOperator}`)
    }

    setOperator(nextOperator)
    setOverwrite(true)
  }

  // Equals button
  function handleEquals() {
    if (isError || operator === null || previousValue === null) {
      return
    }

    const result = computeResult(previousValue, currentValue, operator)
    const expression = `${previousValue} ${operator} ${currentValue} =`

    if (isErrorResult(result)) {
      showError(result, expression)
      return
    }

    setHistory(expression)
    setCurrentValue(result)
    setPreviousValue(null)
    setOperator(null)
    // Overwrite after equals: typing "2" now shows "2", not "502"
    setOverwrite(true)
  }

  // DEL button: remove the last character of the number being typed
  function handleDelete() {
    if (isError) {
      clearAll()
      return
    }

    // A finished result or a value waiting for a new number is not edited
    if (overwrite) {
      return
    }

    const shorter = currentValue.slice(0, -1)

    // Fall back to "0" when nothing (or only a minus sign) is left
    if (shorter === '' || shorter === '-') {
      setCurrentValue('0')
    } else {
      setCurrentValue(shorter)
    }
  }

  // Single entry point used by every keypad button
  function handleButtonClick(label) {
    if (/^[0-9]$/.test(label)) {
      handleNumber(label)
    } else if (label === '.') {
      handleDecimal()
    } else if (OPERATORS.includes(label)) {
      handleOperator(label)
    } else if (label === '=') {
      handleEquals()
    } else if (label === 'C') {
      clearAll()
    } else if (label === 'DEL') {
      handleDelete()
    }
  }

  // Keyboard support: translate key presses into button clicks
  useEffect(() => {
    function handleKeyDown(event) {
      const { key } = event
      let label = null

      if (/^[0-9]$/.test(key) || key === '.' || OPERATORS.includes(key)) {
        label = key
      } else if (key === 'Enter' || key === '=') {
        label = '='
      } else if (key === 'Backspace') {
        label = 'DEL'
      } else if (key === 'Escape') {
        label = 'C'
      }

      if (label !== null) {
        // Stops the browser's own action (e.g. "/" quick search, Enter on a
        // focused button triggering a second click)
        event.preventDefault()
        handleButtonClick(label)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    // Remove the old listener so it never uses outdated state
    return () => window.removeEventListener('keydown', handleKeyDown)
  })

  return (
    <main className="app">
      <section className="calculator" aria-label="Calculator">
        <h1 className="calculator-title">Calculator</h1>
        <Display history={history} value={currentValue} isError={isError} />
        <Keypad onButtonClick={handleButtonClick} activeOperator={overwrite ? operator : null} />
      </section>
    </main>
  )
}

export default App
