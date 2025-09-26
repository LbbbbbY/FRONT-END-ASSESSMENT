# Sales Dashboard (Next.js 15 + TypeScript + Tailwind + Recharts)

A small dashboard that visualizes yearly sales from a Kaggle dataset.

## Tech Stack
- Next.js 15 (App Router) + TypeScript
- Tailwind CSS
- Recharts (Bar / Line / Pie)
- API Route: `/api/sales` (serves JSON data)

## Features
- Year selector (All / specific year)
- **Sales threshold** filter (custom input)
- Chart switch: **Bar / Line / Pie**
- Currency formatting with `Intl.NumberFormat`

## Data Source (Kaggle)
- Example dataset: **Sample Superstore**  
  https://www.kaggle.com/datasets/vivek468/superstore-dataset-final
- I aggregated the raw rows to **yearly totals** and saved the result as `public/sales.json`.  
  Sample file used by the app:
```json come from Kaggle Dataset
[
  { "year": 2003, "total_sales": 3516979.54 },
  { "year": 2004, "total_sales": 4724162.60 },
  { "year": 2005, "total_sales": 1791486.71 }
]

