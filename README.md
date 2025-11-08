# React Interview Practice - Dynamic Forms

A minimal React + Vite setup for practicing dynamic form generation based on schema objects.

## Quick Start

```bash
npm run dev
```

Then open your browser to the URL shown (usually http://localhost:5173)

## Your Task

Implement the dynamic form rendering logic in `src/DynamicForm.jsx`. The form should:

1. **Render different input types** based on the schema field type:
   - `text` → `<input type="text">`
   - `email` → `<input type="email">`
   - `number` → `<input type="number">`
   - `date` → `<input type="date">`
   - `checkbox` → `<input type="checkbox">`
   - `select` → `<select>` with options from schema

2. **Handle required fields** - Add the `required` attribute if field.required is true

3. **Manage form state** - Update formData when inputs change

4. **Display labels** - Show the label for each field

## Current Schema

The default schema in `src/schemas.js`:
- name (text, required)
- email (email, required)
- age (number, required)
- department (select with options, required)
- isManager (checkbox)
- startDate (date)

## Practice Different Scenarios

Edit `src/schemas.js` to practice with different field combinations:

```javascript
export const customSchema = {
  username: {
    type: 'text',
    label: 'Username',
    required: true,
  },
  bio: {
    type: 'text',
    label: 'Bio',
    required: false,
  },
  // Add more fields...
};
```

Then update `src/App.jsx` to use your new schema:
```javascript
<DynamicForm schema={customSchema} />
```

## Tips

- Open the browser console to see form submissions
- The CSS is already set up with `.form-field` classes
- Start simple: get text inputs working first, then add other types
- Think about how to handle checkboxes differently (boolean vs string values)

## Project Structure

```
src/
  ├── main.jsx          # Entry point
  ├── App.jsx           # Main app component
  ├── App.css           # Styling (ready to use)
  ├── DynamicForm.jsx   # Your implementation goes here
  └── schemas.js        # Practice schemas (easy to swap)
```

## Common Interview Follow-ups

Once you have basic rendering working, you might be asked to add:
- Form validation
- Error messages
- Default values
- Conditional fields
- Custom validators per field
- Field dependencies

Good luck! 🚀
