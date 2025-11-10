import React, { useState } from 'react';
export const DynamicForm4 = (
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
        const {value, name, type, checked} = e.target;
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

    // Add item (no validation)
    const addContact = (e) => {
        console.log("adding contacts");
        e.preventDefault();
        setFormData((prev: any) => ({
            ...prev,
            emergencyContacts: prev.emergencyContacts ? [...prev.emergencyContacts, { name: '', phone: '' }] : [{ name: '', phone: '' }]
        }));
    };

    // Remove item (no min/max checks)
    const removeContact = (index) => {
        setFormData((prev: any) => ({
        ...prev,
        emergencyContacts: prev.emergencyContacts.filter((_, i) => i !== index)
        }));
    };

    const onChangeFieldArray = (e, i) => {
        setFormData((prev: any) => {
            const {name, value} = e.target;
            const newContacts = [...prev.emergencyContacts];
            newContacts[i][name] = value;
            return ({...prev, emergencyContacts: newContacts});
        });
    }

    // fData to render the data
    // fieldInput to render field types etc
    const renderFieldArray = (fData, fieldInput) => {
        return (<div>
        {fData.emergencyContacts && fData.emergencyContacts.map((contact, i) => (
          <div key={i}>
            {Object.entries(fieldInput.fields).map(([name, inputType]) => {
                return <div key={name}>
                {renderInput(name, inputType, (e) => onChangeFieldArray(e, i), contact[name])}
                </div>
            })}
            {/* <input 
              value={contact.name}
              onChange={(e) => {
                const newContacts = [...fData.emergencyContacts];
                newContacts[i].name = e.target.value;
                setFormData({ ...formData, emergencyContacts: newContacts });
              }}
            />
            <input 
              value={contact.phone}
              onChange={(e) => {
                const newContacts = [...fData.emergencyContacts];
                newContacts[i].phone = e.target.value;
                setFormData({ ...formData, emergencyContacts: newContacts });
              }}
            /> */}
            <button onClick={() => removeContact(i)}>Remove</button>
          </div>
        ))}
        <button onClick={addContact}>Add Contact</button>
      </div>);    
    }

    const renderInput = (name, fieldInput, onChange, value) => {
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

    return (
    <form onSubmit={onSubmit} className="dynamic-form">
        <div className="placeholder" style={{ display: 'flex', flexDirection: "column", gap: "20px"}}>
            {Object.entries(schema).map(([name, fieldInput]) => {
                return (
                    <div key={name} style={{display: 'flex', flexDirection: 'column', alignItems: 'start'}}>
                        <div style={{ display: 'flex', gap: '20px'}}>
                            <label>{name}</label>
                            {(fieldInput as any).type == 'fieldArray' ? 
                                renderFieldArray(formData, fieldInput):
                                renderInput(name, fieldInput, onChange, formData[name])}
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
