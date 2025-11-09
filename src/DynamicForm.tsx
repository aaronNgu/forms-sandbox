import React, { ChangeEvent } from 'react';
import { useState } from 'react';

export type FieldType = 'text' | 'email' | 'number' | 'date' | 'datetime-local' | 'checkbox' | 'select';

export interface InputField {
  type: FieldType;
  label: string; 
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  options?: string[];
}

export interface DynamicFormParam {
  [key: string]: InputField;
}

export interface InputFieldProps {
  name: string,
  field: InputField,
  value?: any,
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void,
  onBlur?: (e: ChangeEvent<HTMLInputElement>) => void,
  error?: string,
}

const inputRenderer = {
  text: (field: InputFieldProps) =>
    (<input type={field.field.type} name={field.name} value={field.value || ''} onChange={field.onChange} onBlur={field.onBlur} />),
  email: (field: InputFieldProps) =>
    (<input type={field.field.type} name={field.name} value={field.value || ''} onChange={field.onChange} onBlur={field.onBlur} />),
  number: (field: InputFieldProps) =>
    (<input type={field.field.type} name={field.name} value={field.value || ''} onChange={field.onChange} onBlur={field.onBlur} />),
  date: (field: InputFieldProps) =>
    (<input type={field.field.type} name={field.name} value={field.value || ''} onChange={field.onChange} onBlur={field.onBlur} />),
  'datetime-local': (field: InputFieldProps) =>
    (<input type={field.field.type} name={field.name} value={field.value || ''} onChange={field.onChange} onBlur={field.onBlur} />),
  checkbox:(field: InputFieldProps) =>
    (<input type={field.field.type} name={field.name} checked={field.value || false} onChange={field.onChange} onBlur={field.onBlur} />),
  select: (field: InputFieldProps) =>
    (
      <select name={field.name} value={field.value || ''} onChange={field.onChange as any}>
        <option value="">Select an option</option>
        {field.field?.options?.map(opt => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    ),
};

export const Input = (props: InputFieldProps) => {
  const renderer = inputRenderer[props.field.type];

  if (!renderer) {
    console.warn(`No renderer found for field type: ${props.field.type}`);
    return null;
  }

  return (
    <div style={{ display: 'flex', flexDirection: "column", alignItems: "start" }}>
      <div style={{ display: 'flex', gap: "20px"}}>
        <label>{props.field.label}</label>
        {renderer(props)}
      </div>
      <p>{props.error && props.error}</p>
    </div>);
}

export const DynamicForm = ({ schema, onFormDataChange }: { schema: DynamicFormParam, onFormDataChange?: (data: any) => void }) => {
  
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  
  const validate = (fData: any, sch: DynamicFormParam) => {
    const errs = {};
    Object.entries(sch).map(([name, inputField]) =>  {
      if (inputField.required && !fData[name]) {
        errs[name] = "Missing field"
      }
    })
    return errs;
  }
  const updateFormData = (newData: any) => {
    setFormData(newData);
    if (onFormDataChange) {
      onFormDataChange(newData);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrors(validate(formData, schema));
    updateFormData(formData);

  };

  const onBlur = (e) => {}
  const onChange = (e) => {
    const { name, type, value, checked} = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type != "checkbox" ? value : checked,
    }))
  }

  const onClear = () => {
    console.log("onClear");
    setFormData({});
    setErrors({});
    updateFormData({});
  }

  return (
    <form onSubmit={handleSubmit} className="dynamic-form">

      <div className="placeholder" style={{ display: 'flex', flexDirection: "column", gap: "20px"}}>
        {
          Object.entries(schema).map(
            ([name, field]) => 
                <Input 
                  key={name} 
                  name={name} 
                  field={field} 
                  value={formData[name]} 
                  onBlur={onBlur} 
                  onChange={onChange}
                  error={errors[name]}
                />)
        }
      </div>
      <div style={{display: "flex", gap: "20px"}}>
        <button type="submit" className="submit-btn">
          Submit
        </button>
        <button type="button" onClick={() => onClear()} className="submit-btn">
          Clear
        </button>
      </div>
    </form>
  );
};
