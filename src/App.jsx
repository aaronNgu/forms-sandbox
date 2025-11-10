import { useState } from 'react';
import { DynamicForm4 } from './DynamicForm4.tsx';
import { employeeSchema } from './schemas';
import './App.css';

function App() {
  const [formData, setFormData] = useState({});

  return (
    <div className="app">
      <main>
        <DynamicForm4 schema={employeeSchema} onFormDataChange={setFormData} />

        <div className="form-data-display">
          <h2>Form Data:</h2>
          <pre>{JSON.stringify(formData, null, 2)}</pre>
        </div>
      </main>
    </div>
  );
}

export default App;
