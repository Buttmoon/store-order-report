# Store order report

A standalone browser example of store selection and order reporting using synthetic events. There is no backend, payment integration or customer data. It recreates a small reporting problem independently of any commercial UI.

Run node --test on Node.js 22 or later. To view the report, run python -m http.server 8000 --bind 127.0.0.1 here and open http://127.0.0.1:8000. Select River to see two orders with a paid total of EUR 4.99. Reset to All for EUR 25.99.

The reducer keeps the highest revision per order before filtering by store. It checks every revision for conflicting duplicates, including older events, at the cost of retaining all seen versions. Totals use integer cents. The sample assumes one currency and full refunds. It is not a settlement ledger.
