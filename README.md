# 🚀 Project 01: Interactive Calculator & Unit Converter

> **Internship Assignment Submission for InternCircle ([interncircle.in](https://interncircle.in))**  
> **Status:** Completed & Ready for Submission  
> **Live Demo:** [Open Live Web App](https://<your-username>.github.io/project-01-interactive-calculator-unit-converter/) *(Replace `<your-username>` with your GitHub username after deploying)*

---

## 📌 Project Overview

This repository contains the complete implementation for **Project 01** of the **InternCircle Student Program**: **Interactive Calculator & Unit Converter**.

The project is built with dual accessibility:
1. **🐍 Beginner-Friendly Python CLI:** A clean, modular command-line program utilizing functions, loops, and input validation to handle basic arithmetic, unit conversions, and currency conversions.
2. **🌐 Interactive Web Application:** A responsive modern Single Page Application styled with dark glassmorphism (matching InternCircle's student portal) designed for immediate deployment to **GitHub Pages**.

---

## 🎯 Requirements Met

| Requirement | Implementation Details |
| :--- | :--- |
| **Basic Arithmetic (+, -, *, /)** | Supports Addition, Subtraction, Multiplication, Division, Modulus (`%`), and Exponentiation (`^`). Includes safety guards against division by zero. |
| **Unit Conversions** | Bi-directional conversion for Kilometers ↔ Miles, Celsius ↔ Fahrenheit, Meters ↔ Feet, and Kilograms ↔ Pounds. |
| **Currency Conversion** | Real-time exchange rate calculation between USD, INR, EUR, GBP, CAD, AED, and JPY. |
| **Input Validation with While Loops** | Robust `while` loops prevent program crashes from non-numeric inputs, negative amounts, or invalid menu choices. |
| **Expected Outcome** | Demonstrates mastery of fundamental Python syntax, conditionals, functions, and user inputs. |

---

## 📂 Project Directory Structure

```plaintext
project-01-interactive-calculator-unit-converter/
├── index.html                 # Main Web Application (GitHub Pages)
├── style.css                  # Modern dark glassmorphism styling
├── app.js                     # Calculator & converter client-side logic
├── README.md                  # Comprehensive project documentation
├── .gitignore                 # Git ignore configuration
└── python/
    └── calculator.py          # Standalone Python CLI program
```

---

## 🛠️ How to Run Locally

### 1. Running the Python CLI Program
Navigate to the project directory and run the Python script:
```bash
python python/calculator.py
```
Or directly from the folder:
```bash
cd python
python calculator.py
```

### 2. Running the Web Application
Open `index.html` directly in your favorite web browser, or launch a quick local Python server:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000` in your web browser.

---

## 🌐 Step-by-Step: Push to GitHub & Enable the Live Link

To complete your assignment submission on **InternCircle**:

### Step 1: Create a New GitHub Repository
1. Log into your GitHub account at [github.com](https://github.com).
2. Click **New** repository.
3. Repository name: `project-01-interactive-calculator-unit-converter`.
4. Leave it **Public** (do not check "Initialize with README").
5. Click **Create repository**.

### Step 2: Push Your Code to GitHub
Open your terminal / PowerShell and run:
```bash
cd "C:\Users\nandu\.gemini\antigravity\scratch\project-01-interactive-calculator-unit-converter"
git init
git add .
git commit -m "feat: complete Project 01 Interactive Calculator & Unit Converter"
git branch -M main
git remote add origin https://github.com/<your-username>/project-01-interactive-calculator-unit-converter.git
git push -u origin main
```
*(Remember to replace `<your-username>` with your actual GitHub username)*

### Step 3: Turn on GitHub Pages (For Your Free Live Demo Link)
1. Go to your repository on GitHub.
2. Click on **Settings** (gear icon) → **Pages** (in the left navigation).
3. Under **Build and deployment > Branch**:
   - Choose `main` branch.
   - Folder: `/ (root)`.
   - Click **Save**.
4. In about 1 to 2 minutes, GitHub will publish your live website at:
   `https://<your-username>.github.io/project-01-interactive-calculator-unit-converter/`

---

## 📋 Copy-Paste Details for InternCircle Submission Modal

When you click **"➔ Submit project"** on `interncircle.in/student-panel`:

| Field in Modal | Value to Paste |
| :--- | :--- |
| **Link to your work** | `https://github.com/<your-username>/project-01-interactive-calculator-unit-converter` |
| **Live demo link (optional)** | `https://<your-username>.github.io/project-01-interactive-calculator-unit-converter/` |
| **Submission notes** | *(Copy the text below)* |

### Suggested Submission Notes:
```text
Project 01: Interactive Calculator & Unit Converter completed successfully.

Key Implementation Highlights:
1. Basic Arithmetic: Supports addition, subtraction, multiplication, division, modulus, and power with robust division-by-zero protection.
2. Unit Converter: Accurate bi-directional conversions for length (km to miles, meters to feet), temperature (Celsius to Fahrenheit), and weight (kg to lbs).
3. Currency Converter: Multi-currency calculator supporting USD, INR, EUR, GBP, CAD, and AED.
4. Input Validation: All inputs are guarded with continuous while loops to handle non-numeric inputs and invalid menu selections gracefully.
5. Dual Delivery: Provided as both a structured Python CLI program (python/calculator.py) and an interactive web app hosted live on GitHub Pages.
```
