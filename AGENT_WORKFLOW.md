# AI Agent Workflow Log

---

## Agents Used

During development, I used the following AI tools:

* **ChatGPT** → For understanding concepts, debugging, and structured implementation guidance
* **GitHub Copilot** → For inline code suggestions and boilerplate generation
* **VS Code IntelliSense** → For syntax completion and minor fixes

---

## Prompts & Outputs

### Example 1: Backend Banking Logic

**Prompt:**

```
Explain how to implement banking logic for FuelEU compliance including CB calculation, banking, and apply operations.
```

**Generated Output (Simplified):**

```
const diff = target - ghgIntensity;
if (diff > 0) cb += diff;
```

**Usage:**

* Used this logic to implement `/banking/bank` API
* Extended it to compute total surplus and store in `complianceBalance`

---

### Example 2: Debugging Frontend Loading Issue

**Prompt:**

```
Why is my React page stuck on loading when using routesData?
```

**Generated Insight:**

* Identified that `routesData` was empty
* Suggested fixing condition:

```tsx
if (!routesData.length) return <p>Loading...</p>;
```

---

## Validation / Corrections

* Verified all backend APIs using:
  * Browser testing (GET endpoints)
  * Frontend integration (POST requests via UI)

* Fixed multiple issues:
  * Missing `fetch()` causing `.then` error
  * Using `data` instead of `routesData`
  * React crash due to undefined state

* Ensured:
  * Correct API paths (`/routes/...`)
  * Proper JSON structure

---

## Observations

### Where AI Saved Time

* Quickly generated backend logic for:
  * Banking (CB calculation)
  * Pooling validation
* Provided structured step-by-step implementation

---

### Where AI Failed / Needed Correction

* Suggested code sometimes:
  * Missed variable naming consistency
  * Used outdated state references (`data` vs `routesData`)
* Required manual validation for:
  * API correctness
  * UI integration

---

### Combining Tools

* Used **ChatGPT** for logic + debugging
* Used **Copilot** for fast typing + boilerplate
* Combined both to:
  * Build faster
  * Fix errors efficiently

---

## Best Practices Followed

* Broke features into small steps (Routes → Compare → Banking → Pooling)
* Tested each feature before moving forward
* Focused on:
  * Correct business logic
  * Clean UI feedback
  * Clear API structure

---