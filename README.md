# Loan EMI Calculator
A simple and responsive Loan EMI Calculator built using React.js. This application helps users calculate their monthly loan EMI, total interest and total repayment amount based on the loan details entered.

## Features
- Enter loan amount, annual interest rate and loan tenure.
- Calculate monthly EMI using the standard EMI formula.
- Display monthly EMI, total interest and total repayment amount.
- Input validation for empty, negative and invalid values.
- Supports zero-interest loan calculations.
- Reset button to clear all inputs and results.
- Responsive design for desktop and mobile devices.

## Technologies Used
- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite

## Getting Started
Follow these steps to run the project on your local machine.

### 1. Clone the repository
git clone YOUR_GITHUB_REPOSITORY_URL

### 2. Navigate to the project folder
cd loan-emi-calculator

### 3. Install dependencies
npm install

### 4. Start the development server
npm run dev

Open the local URL displayed in your terminal to use the application.

## EMI Calculation Formula
The calculator uses the standard EMI formula:
EMI = [P × R × (1 + R)^N] / [(1 + R)^N - 1]

Where:
- P = Principal loan amount
- R = Monthly interest rate (annual rate / 12 / 100)
- N = Total number of monthly instalments

For zero-interest loans, EMI is calculated by dividing the principal amount by the total number of months.

## Input Validation
- Loan amount must be greater than zero.
- Interest rate cannot be negative.
- Loan tenure must be a positive whole number.
- Empty and invalid inputs display appropriate error messages.

## Author
Rubi Chauhan