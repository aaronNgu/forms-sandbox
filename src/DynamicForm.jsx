import { useState } from 'react';

function DynamicForm({ schema }) {
  const [formData, setFormData] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted with data:', formData);
  };

  // TODO: Implement form field rendering based on schema
  // This is where you'll practice building the dynamic form logic!
  //
  // Hints:
  // - Loop through the schema object
  // - Render different input types based on field.type
  // - Handle required fields
  // - Update formData state on input changes

  return (
    <form onSubmit={handleSubmit} className="dynamic-form">
      <h2>Dynamic Form</h2>

      {/* PLACEHOLDER - Implement your form fields here */}
      <div className="placeholder">
        <p>👇 Replace this with your dynamic form implementation</p>
        <p>Schema has {Object.keys(schema).length} fields to render</p>
      </div>

      <button type="submit" className="submit-btn">
        Submit
      </button>
    </form>
  );
}

export default DynamicForm;
