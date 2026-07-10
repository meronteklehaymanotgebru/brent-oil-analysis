from flask import Flask, jsonify, request
import pandas as pd
import numpy as np
from flask_cors import CORS

app = Flask(__name__)

CORS(app)
# Load data once at startup
df = pd.read_csv('data/raw/BrentOilPrices.csv', parse_dates=['Date'], dayfirst=True)
df.set_index('Date', inplace=True)

# Load events
events = pd.read_csv('data/processed/events.csv', parse_dates=['start_date'])

@app.route('/api/price')
def price():
    """Return historical prices for a given date range."""
    start = request.args.get('start', '1987-05-20')
    end = request.args.get('end', '2022-09-30')
    mask = (df.index >= start) & (df.index <= end)
    data = df[mask].reset_index().to_dict(orient='records')
    return jsonify(data)

@app.route('/api/events')
def get_events():
    """Return list of events."""
    data = events.to_dict(orient='records')
    for e in data:
        e['start_date'] = e['start_date'].strftime('%Y-%m-%d')
    return jsonify(data)

@app.route('/api/change-point')
def change_point():
    """Return the most likely change point date (from our PyMC model)."""
    # In production you'd load the saved model; here we return a fixed value for demo.
    return jsonify({'date': '2008-07-01'})

if __name__ == '__main__':
    app.run(debug=True)