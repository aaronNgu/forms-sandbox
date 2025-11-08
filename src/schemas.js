// Practice Schema - Modify this to test different field combinations
export const employeeSchema = {
  name: {
    type: 'text',
    label: 'Full Name',
    required: true,
  },
  email: {
    type: 'email',
    label: 'Email Address',
    required: true,
  },
  age: {
    type: 'number',
    label: 'Age',
    required: true,
  },
  department: {
    type: 'select',
    label: 'Department',
    options: ['Engineering', 'Sales', 'HR'],
    required: true,
  },
  isManager: {
    type: 'checkbox',
    label: 'Is Manager',
    required: false,
  },
  startDate: {
    type: 'date',
    label: 'Start Date',
    required: false,
  },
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
