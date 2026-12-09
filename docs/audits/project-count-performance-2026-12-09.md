# Project listing count performance

The project listing counts assigned items directly through the existing project index. It preserves project order, payload fields, zero counts and behavior for unassigned items.

An in-memory SQLite 3.37.2 benchmark on Intel macOS listed 600 projects against 100,000 synthetic items. Ten alternating samples had medians of 12.04 ms before and 6.67 ms after. Every output row matched. The backend test suite, API smoke, performance baseline and backup/restore drill passed with Kujo 1.10.0.
