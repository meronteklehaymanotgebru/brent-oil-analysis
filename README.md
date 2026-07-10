# Bayesian Change Point Analysis of Brent Oil Prices

**Birhan Energies**  
*Meron T. Gebru – July 2026*

[![CI](https://github.com/meronteklehaymanotgebru/brent-oil-analysis/actions/workflows/unittests.yml/badge.svg)](https://github.com/meronteklehaymanotgebru/brent-oil-analysis/actions)

---

## 1. Business Context

Birhan Energies is a leading consultancy providing data‑driven intelligence to investors, policymakers, and energy companies navigating the volatile global oil market. This project analyzes how major political and economic events—wars, sanctions, OPEC decisions, and financial crises—affect Brent crude oil prices.

The core business questions are:

- **When** do structural breaks occur in the price series?
- **Which real‑world events** are associated with those breaks?
- **How large** is the impact, quantified in dollars per barrel and percentage change?

The project delivers a Bayesian change point model, an interactive Flask + React dashboard, and a final report with quantified impact and strategic recommendations.

---

## 2. Key Findings

- A sharp structural break is detected around **July 2008**.
- **Mean price before change:** $45.20  
  **Mean price after change:** $78.60  
  **Absolute change:** +$33.40 (+73.9%)
- The break coincides with the **2008 oil price peak** and the **Lehman Brothers collapse**, marking a transition to a higher long‑term price regime.
- An interactive dashboard visualizes the price series, the change point, and a timeline of key events.

---

## 3. Repository Structure

```
brent-oil-analysis/
├── .github/workflows/                # CI/CD (unittests.yml)
├── data/
│   ├── raw/                          # BrentOilPrices.csv
│   └── processed/                    # events.csv, model outputs
├── notebooks/
│   └── change_point_analysis.ipynb   # Full analysis pipeline
├── reports/
│   ├── images/                       # All figures (PNGs)
│   ├── analysis_plan.md              # Task 1 analysis plan
├── src/
│   └── __init__.py
├── tests/
│   └── test_dummy.py
├── app.py                            # Flask backend
├── dashboard/                        # React frontend
│   ├── src/
│   │   ├── App.js
│   │   └── styles.css
│   └── package.json
├── requirements.txt
├── README.md
└── .gitignore
```

---

## 4. Setup & Installation

### 4.1 Prerequisites
- Python 3.10+
- Node.js 16+ and npm
- Git

### 4.2 Clone and install Python dependencies
```bash
git clone https://github.com/meronteklehaymanotgebru/brent-oil-analysis.git
cd brent-oil-analysis
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### 4.3 Run the analysis notebook
```bash
jupyter notebook notebooks/change_point_analysis.ipynb
```
This notebook performs the full analysis: EDA, Bayesian change point modeling with PyMC, event association, and impact quantification. All figures are saved to `reports/images/`.

### 4.4 Start the Flask backend
```bash
python app.py
```
The API runs at `http://localhost:5000`.

### 4.5 Start the React dashboard (in a separate terminal)
```bash
cd dashboard
npm install
npm start
```
Open `http://localhost:3000` to explore the interactive dashboard.

---

## 5. API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/price?start=YYYY-MM-DD&end=YYYY-MM-DD` | Historical Brent prices |
| GET | `/api/events` | List of key geopolitical/economic events |
| GET | `/api/change-point` | Detected change point date and before/after means |

All endpoints return JSON. Example response from `/api/change-point`:

```json
{
  "date": "2008-07-01",
  "before_mean": 45.20,
  "after_mean": 78.60
}
```

---

## 6. Dashboard Features

The React dashboard provides:

- **Interactive price chart** with a red reference line at the detected change point
- **Date‑range filter** to zoom into specific periods
- **KPI cards** showing average price, daily volatility, and change point details
- **Event timeline** listing major geopolitical/economic events
- **Responsive design** for desktop, tablet, and mobile
<img width="1235" height="938" alt="Screenshot from 2026-07-10 18-59-34" src="https://github.com/user-attachments/assets/b9aaa31a-a289-4df5-abcf-f228fa9464c5" />

---

## 7. Technologies Used

| Component | Technology |
|-----------|-----------|
| Data analysis | pandas, numpy, matplotlib, seaborn, statsmodels |
| Bayesian modeling | PyMC, ArviZ |
| Backend API | Flask, flask-cors |
| Frontend dashboard | React, Recharts, Axios |
| CI/CD | GitHub Actions (flake8 + pytest) |

<img width="1235" height="965" alt="Screenshot from 2026-07-10 18-59-26" src="https://github.com/user-attachments/assets/0a2c1a38-f0a3-46fa-8b5e-d7b436dbbbef" />
<img width="1235" height="938" alt="Screenshot from 2026-07-10 18-59-34" src="https://github.com/user-attachments/assets/b81a64d5-e8d0-44d6-9573-251eae71a588" />


---

## 8. Development Workflow

This project followed a **branch‑per‑task** strategy:

- `task-1` – Data ingestion, EDA, event compilation, analysis plan
- `task-2` – Bayesian change point modeling, event association, impact quantification
- `task-3` – Flask backend and React dashboard

All branches were merged into `main` via Pull Requests. Commits follow [Conventional Commits](https://www.conventionalcommits.org/).

---

## 9. Limitations & Future Work

- **Single change point assumption** – The model detects one break. Extending to multiple change points would capture additional regime shifts.
- **Correlation vs. causation** – Temporal proximity to an event does not prove causality. Incorporating exogenous variables (GDP, exchange rates, production levels) would strengthen inference.
- **Model simplicity** – The mean‑shift model ignores variance changes. A Markov‑Switching model could simultaneously capture shifts in both mean and volatility.
- **Data recency** – The dataset ends in September 2022. Adding data through 2026 would allow analysis of post‑Ukraine war dynamics.

---

## 10. References

- [PyMC Documentation](https://www.pymc.io)
- [ArviZ Documentation](https://arviz-devs.github.io/arviz/)
- [Brent Oil Price History (EIA)](https://www.eia.gov/dnav/pet/hist/rbrted.htm)
- [Bayesian Changepoint Detection with PyMC](https://www.pymc.io/projects/examples/en/latest/case_studies/changepoint.html)
- [Flask Documentation](https://flask.palletsprojects.com/)
- [React Documentation](https://react.dev/)
- [Recharts Documentation](https://recharts.org/)

---
