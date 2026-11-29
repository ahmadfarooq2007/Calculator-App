# Simple Calculator App

[Live Demo](https://ahmadfarooq2007.github.io/Calculator-App/)

## 1. Project Overview

**Project Name:** Simple Calculator App

The Simple Calculator is a basic web application developed using HTML, CSS, and JavaScript. It allows users to perform mathematical calculations through an interactive calculator interface.

The project uses basic JavaScript concepts such as variables, conditions, event listeners, and DOM manipulation to handle calculator operations.

## 2. Technologies Used

| Technology | Purpose                              |
| ---------- | ------------------------------------ |
| HTML5      | Creates the calculator structure.    |
| CSS3       | Designs and styles the calculator.   |
| JavaScript | Implements calculator functionality. |
| DOM        | Accesses and updates HTML elements.  |

## 3. Features

- Addition (+)
- Subtraction (-)
- Multiplication (×)
- Division (÷)
- Percentage (%)
- Positive/Negative (+/-)
- Clear All (AC)
- Delete Last Character (DEL)
- Error handling for invalid expressions.

## 4. How Does It Work?

The calculator works through JavaScript event handling.

1. **User Input:** The user clicks a calculator button.
2. **Event Listener:** JavaScript detects the button click using `addEventListener()`.
3. **Get Value:** The `textContent` property reads the clicked button's value.
4. **Conditions:** `if/else` statements identify which operation the user selected.
5. **Calculation:** The `eval()` function evaluates the mathematical expression.
6. **Display:** The result is displayed using DOM manipulation.

## 5. JavaScript Concepts Used

| Concept           | Description                                       |
| ----------------- | ------------------------------------------------- |
| Variables (`let`) | Store the display element and calculation result. |
| DOM Manipulation  | Access and update the calculator display.         |
| Event Listener    | Detects calculator button clicks.                 |
| If/Else           | Handles different button operations.              |
| `textContent`     | Reads and updates text.                           |
| `slice()`         | Deletes the last character.                       |
| `Number()`        | Converts strings into numbers.                    |
| `eval()`          | Evaluates mathematical expressions.               |
| Try/Catch         | Handles invalid expressions.                      |

## 6. Project Working Example

Suppose the user wants to calculate:

**25 + 15 = 40**

Working process:

1. Click `2` and `5`.
2. Click `+`.
3. Click `1` and `5`.
4. Click `=`.
5. JavaScript evaluates the expression.
6. The calculator displays `40`.

## 7. Project Structure

```text
Calculator-App/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## 8. Conclusion

This project demonstrates how HTML, CSS, and basic JavaScript work together to create an interactive calculator. It provides practical experience with DOM manipulation, event listeners, conditional statements, and basic JavaScript operations.

**Learning Outcome:** Through this project, I learned how to handle user interactions, manipulate HTML elements, and implement basic calculator functionality using JavaScript.

## Note

This project uses `eval()` for evaluating mathematical expressions. It is suitable for this controlled learning exercise but is not recommended for production applications because it can execute arbitrary JavaScript code.
