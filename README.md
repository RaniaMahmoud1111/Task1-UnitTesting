# Unit Testing Task 1

A Jasmine unit testing project with custom matchers and test cases.

## Features

- Array creation and testing
- Random number generation
- Time conversion (12-hour to 24-hour format)
- Calculator spy tests
- Custom `toBeSorted()` matcher for arrays

## Setup

Install dependencies:
```bash
npm install
```

## Running Tests

Run tests with auto-reload:
```bash
npm test
```

## Project Structure

```
├── assignment.js          # Functions to test
├── spec/
│   └── assignment.spec.js # Test cases
├── package.json
└── README.md
```

## Test Cases

- **createArray()** - Creates arrays with sequential numbers
- **random()** - Generates random numbers in a range
- **timeConversion()** - Converts 12-hour to 24-hour format
- **calculator.add()** - Spy tests for function calls
- **toBeSorted()** - Custom matcher for sorted arrays
