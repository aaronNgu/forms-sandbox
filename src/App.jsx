import DynamicForm from './DynamicForm';
import { employeeSchema } from './schemas';
import './App.css';

function App() {
  return (
    <div className="app">
      <main>
        <DynamicForm schema={employeeSchema} />
      </main>
    </div>
  );
}

export default App;
