// Practice Schema - Modify this to test different field combinations
export const employeeSchema = {
  name: {
    type: 'text',
    label: 'Full Name',
   // required: true,
  },
  email: {
    type: 'email',
    label: 'Email Address',
    //required: true,
  },
  age: {
    type: 'number',
    label: 'Age',
    //required: true,
  },
  department: {
    type: 'select',
    label: 'Department',
    options: ['Engineering', 'Sales', 'HR'],
    //required: true,
  },
  isManager: {
    type: 'checkbox',
    label: 'Is Manager',
    //required: true,
  },
  numberOfReports: {
    type: 'number',
    label: 'Number of reports',
    when: {
      isManager: {
        is: true
      }
    },
  },
  startDate: {
    type: 'date',
    label: 'Start Date',
    //required: true,
  }, 
  endDate: {
    type: 'datetime-local',
    label: 'End Date',
    //required: true,
  },
  emergencyContact: {
    type: "fieldArray",
    label: "Emergency Contacts",
    fields: {
      name: { type: 'text', label: 'Name' },
      phone: { type: 'text', label: 'Phone' },
    }
  }
};

// Add more schemas here to practice with different field combinations
// Example:
// export const userProfileSchema = {
//   username: {
//     type: 'text',
//     label: 'Username',
//     required: true,
//   },
//   bio: {
//     type: 'textarea',
//     label: 'Bio',
//     required: false,
//   },
// };
