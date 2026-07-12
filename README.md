# Testing WebServices - Restful Booker API Automation

This project was created as a QA Automation task to practice API testing fundamentals using JavaScript, Mocha, and Chai.

The goal of this project is to familiarize with REST API testing concepts and automate different API scenarios using the Restful Booker API.

## Technologies Used

- JavaScript (ES Modules)
- Node.js
- Mocha - Test framework
- Chai - Assertion library
- Native Fetch API
- Restful Booker API

API Documentation:
https://restful-booker.herokuapp.com/apidoc/index.html

# Prerequisites & Setup Guide

## 1. Project Dependencies

The project leverages the following dependencies configured within your `package.json`:

*   **Mocha (`^11.7.6`)**: The primary test framework running asynchronous test suites inside the Node.js environment.
*   **Chai (`^6.2.2`)**: An assertion library providing `expect` / `should` / `assert` BDD/TDD assertions.
*   **ECMAScript Modules (ESM)**: Enabled via `"type": "module"` to allow clean, modern modern syntax variations like `import`/`export` natively without transpilers like Babel.

## 2. Installation Steps

Follow these instructions to spin up the automation test suite locally:

1.  **Clone the Repository:**
    ```bash
    git clone [https://github.com/LEmma3/Testing-WebServices.git](https://github.com/LEmma3/Testing-WebServices.git)
    cd Testing-WebServices
    ```

2.  **Install Dependencies:**
    Run the clean install command to fetch specified packages (`mocha`, `chai`) into your local environment:
    ```bash
    npm install
    ```

3.  **Run the Test Suite:**
    Execute the predefined test execution script via the command-line interface (CLI):
    ```bash
    npm test
    ```
    *(This runs the `mocha tests/*.test.js` pattern targeted by your package configuration)*