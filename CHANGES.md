# CHANGES.md

## Section 1 - Variable Renames

| Old Name | New Name | Why |
|---|---|---|
| d | confessionData | unclear meaning |
| arr | confessionStore | describes actual data |
| res2 | apiResponse | clearer response meaning |

---

## Section 2 - Function Splits

### Original function: handleAll()

Split into:

- validateConfessionInput()
- saveConfession()
- createConfession()

### Why:
Original function had multiple responsibilities:
- validation
- data storage
- response handling

Splitting improves:
- readability
- testability
- maintainability

---

## Section 3 - Structural Changes

- Introduced MVC architecture
- routes → handle HTTP
- controllers → manage req/res
- services → business logic

---

## Section 4 - Environment Variables

- Removed hardcoded port
- Added .env and .env.example

---

## Section 5 - Comments

- Added inline comments explaining WHY logic exists