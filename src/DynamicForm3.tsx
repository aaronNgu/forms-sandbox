import React, { useState } from 'react';
export const DynamicForm3 = (
    { schema, onFormDataChange }: { schema: any, onFormDataChange?: (data: any) => void }) => 
{
    const [formData, setFormData] = useState({});
    const [errors, setErrors] = useState({});

    const validate = (fData, sch) =>  {
        const errs = {};
        Object.entries(sch).map(([name, val]) => {
            if (sch[name].required && !fData[name]) {
                errs[name] = "Missing required field."
            }
        });
        return errs;
    }
    const onSubmit = (e) => {
        e.preventDefault();
        const errs = validate(formData, schema);
        if (Object.keys(errs).length === 0) {
            onFormDataChange && onFormDataChange(formData);
        } else {
            setErrors(errs);
        }
    
    };
    const onChange = (e) => {
        const {value, name, type,  checked} = e.target;
        setFormData((prev) => 
            ({
                ...prev, 
                [name]: type == 'checkbox' ? checked : value
            }));
    };
    const onClear = () => {
        setFormData({});
        setErrors({});
        onFormDataChange && onFormDataChange({});
    };

    const renderInputs = (name, fieldInput, onChange, value) => {
        if (['text', 'email', 'number', 'date', 'datetime-local'].includes(fieldInput.type)){
            return <input name={name} type={fieldInput.type} onChange={onChange} value={value || ''}/>
        }
        if (['checkbox'].includes(fieldInput.type)){
            return <input name={name} type={fieldInput.type} onChange={onChange} checked={value || false}/>
        }
        
        if (['select'].includes(fieldInput.type)){
            return  (
            <select 
                name={name} 
                value={value || ''}
                onChange={onChange}>
            <option value="">Select an option</option>
            {fieldInput.options?.map(opt => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>);
        }
        return <></>
    }

    const isFieldVisible = (fieldInput, fData) => {
        if (!fieldInput.when) {
            return true;
        }
        let isVisible = false;
        Object.entries(fieldInput.when).map(([name, value]) => {
            isVisible = fData[name] == (value as any).is;
        });
        return isVisible;
    }

    return (
    <form onSubmit={onSubmit} className="dynamic-form">
        <div className="placeholder" style={{ display: 'flex', flexDirection: "column", gap: "20px"}}>
            {Object.entries(schema).map(([name, fieldInput]) => {
                if (!isFieldVisible(fieldInput, formData)) {
                    return <></>
                }
                return (
                    <div key={name} style={{display: 'flex', flexDirection: 'column', alignItems: 'start'}}>
                        <div style={{ display: 'flex', gap: '20px'}}>
                            <label>{name}</label>
                            {renderInputs(name, fieldInput, onChange, formData[name])}
                        </div>
                        <p>{errors[name] && errors[name]}</p>
                    </div>
                    );
            })}
        </div>
        <div style={{display: "flex", gap: "20px"}}>
            <button type="submit" className="submit-btn">
            Submit
            </button>
            <button type="button" onClick={() => onClear()} className="submit-btn">
            Clear
            </button>
        </div>
    </form>);
};
