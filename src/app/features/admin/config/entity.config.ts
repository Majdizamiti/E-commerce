import { EntityConfig } from '../../../core/api.models';

export const ENTITY_CONFIGS: EntityConfig[] = [
  {
    key: 'products',
    title: 'Products',
    singular: 'Product',
    endpoint: 'products',
    columns: ['name', 'price', 'description', 'providerId', 'subcategoryId'],
    fields: [
      { key: 'name', label: 'Name', type: 'text', required: true },
      { key: 'price', label: 'Price', type: 'number', required: true, step: '0.01' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'providerId', label: 'Provider', type: 'select', optionsKey: 'providers', optionLabel: 'name' },
      { key: 'subcategoryId', label: 'Subcategory', type: 'select', optionsKey: 'subcategories', optionLabel: 'title' }
    ]
  },
  {
    key: 'categories',
    title: 'Categories',
    singular: 'Category',
    endpoint: 'categories',
    columns: ['title', 'description'],
    fields: [
      { key: 'title', label: 'Title', type: 'text', required: true },
      { key: 'description', label: 'Description', type: 'textarea' }
    ]
  },
  {
    key: 'subcategories',
    title: 'Subcategories',
    singular: 'Subcategory',
    endpoint: 'subcategories',
    columns: ['title', 'description', 'categoryId'],
    fields: [
      { key: 'title', label: 'Title', type: 'text', required: true },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'categoryId', label: 'Category', type: 'select', optionsKey: 'categories', optionLabel: 'title' }
    ]
  },
  {
    key: 'orders',
    title: 'Orders',
    singular: 'Order',
    endpoint: 'orders',
    columns: ['ref', 'price', 'date', 'customerId', 'productIds'],
    fields: [
      { key: 'ref', label: 'Reference', type: 'text', required: true },
      { key: 'price', label: 'Price', type: 'number', required: true, step: '0.01' },
      { key: 'date', label: 'Date', type: 'date', required: true },
      { key: 'customerId', label: 'Customer', type: 'select', optionsKey: 'customers', optionLabel: 'name' },
      { key: 'productIds', label: 'Products', type: 'multiselect', optionsKey: 'products', optionLabel: 'name' }
    ]
  },
  {
    key: 'customers',
    title: 'Customers',
    singular: 'Customer',
    endpoint: 'customers',
    columns: ['name', 'email', 'phone', 'age', 'salary', 'address', 'city'],
    fields: [
      { key: 'name', label: 'Name', type: 'text', required: true },
      { key: 'email', label: 'Email', type: 'email', required: true },
      { key: 'password', label: 'Password', type: 'password', required: true },
      { key: 'phone', label: 'Phone', type: 'text' },
      { key: 'age', label: 'Age', type: 'number' },
      { key: 'salary', label: 'Salary', type: 'number', step: '0.01' },
      { key: 'address', label: 'Address', type: 'text' },
      { key: 'city', label: 'City', type: 'text' }
    ]
  },
  {
    key: 'providers',
    title: 'Providers',
    singular: 'Provider',
    endpoint: 'providers',
    columns: ['name', 'email', 'phone', 'age', 'salary', 'matricule', 'service', 'company'],
    fields: [
      { key: 'name', label: 'Name', type: 'text', required: true },
      { key: 'email', label: 'Email', type: 'email', required: true },
      { key: 'password', label: 'Password', type: 'password', required: true },
      { key: 'phone', label: 'Phone', type: 'text' },
      { key: 'age', label: 'Age', type: 'number' },
      { key: 'salary', label: 'Salary', type: 'number', step: '0.01' },
      { key: 'matricule', label: 'Matricule', type: 'text' },
      { key: 'service', label: 'Service', type: 'text' },
      { key: 'company', label: 'Company', type: 'text' }
    ]
  },
  {
    key: 'users',
    title: 'Users',
    singular: 'User',
    endpoint: 'users',
    columns: ['name', 'email', 'phone', 'age', 'salary'],
    fields: [
      { key: 'name', label: 'Name', type: 'text', required: true },
      { key: 'email', label: 'Email', type: 'email', required: true },
      { key: 'password', label: 'Password', type: 'password', required: true },
      { key: 'phone', label: 'Phone', type: 'text' },
      { key: 'age', label: 'Age', type: 'number' },
      { key: 'salary', label: 'Salary', type: 'number', step: '0.01' }
    ]
  }
];
