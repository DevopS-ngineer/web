// app/dashboard/page.jsx
// YE FILE: Login ke baad dikhegi (Table show + Delete button)

'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [user, setUser] = useState(null);
  const router = useRouter();
  
  // Check if user is logged in
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (!token || !userData) {
      router.push('/login');
      return;
    }
    
    setUser(JSON.parse(userData));
    fetchCustomers();
  }, []);
  
  // 📋 FETCH CUSTOMERS from API
  const fetchCustomers = async () => {
    const token = localStorage.getItem('token');
    
    const response = await fetch('/api/customers', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    const data = await response.json();
    
    if (response.ok) {
      setCustomers(data.customers);
    } else if (response.status === 401) {
      // Token expired
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      router.push('/login');
    } else {
      setError(data.error);
    }
    
    setLoading(false);
  };
  
  // 🗑️ DELETE CUSTOMER
  const handleDelete = async (customerId) => {
    if (!confirm('Are you sure you want to delete this customer?')) {
      return;
    }
    
    const token = localStorage.getItem('token');
    
    const response = await fetch(`/api/customers/${customerId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    const data = await response.json();
    
    if (response.ok) {
      // ✅ Delete successful - Refresh list
      alert('Customer deleted successfully!');
      fetchCustomers();  // Reload data
    } else {
      alert(data.error);
    }
  };
  
  // 🚪 LOGOUT
  const handleLogout = async () => {
    // Call logout API (optional)
    await fetch('/api/auth/logout', { method: 'POST' });
    
    // Remove token and user from localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    
    // Redirect to login
    router.push('/login');
  };
  
  if (loading) {
    return <div style={styles.loading}>Loading customers...</div>;
  }
  
  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <h1>Salon Management Dashboard</h1>
        <div style={styles.userInfo}>
          <span>Welcome, {user?.fullName || user?.email}!</span>
          <button onClick={handleLogout} style={styles.logoutBtn}>
            Logout
          </button>
        </div>
      </div>
      
      {/* Customers Table */}
      <div style={styles.tableContainer}>
        <h2>Customer List ({customers.length} customers)</h2>
        
        {error && <div style={styles.error}>{error}</div>}
        
        <table style={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Service</th>
              <th>Appointment Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.length === 0 ? (
              <tr>
                <td colSpan="8" style={styles.noData}>
                  No customers found. Add some customers to get started.
                </td>
              </tr>
            ) : (
              customers.map((customer) => (
                <tr key={customer.Id}>
                  <td>{customer.Id}</td>
                  <td>{customer.CustomerName}</td>
                  <td>{customer.CustomerPhone}</td>
                  <td>{customer.CustomerEmail}</td>
                  <td>{customer.ServiceType}</td>
                  <td>{new Date(customer.AppointmentDate).toLocaleDateString()}</td>
                  <td>
                    <span style={{
                      ...styles.statusBadge,
                      backgroundColor: customer.Status === 'active' ? '#d4edda' : '#f8d7da',
                      color: customer.Status === 'active' ? '#155724' : '#721c24'
                    }}>
                      {customer.Status}
                    </span>
                  </td>
                  <td>
                    <button
                      onClick={() => handleDelete(customer.Id)}
                      style={styles.deleteBtn}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f0f2f5'
  },
  header: {
    backgroundColor: 'white',
    padding: '20px 40px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px'
  },
  logoutBtn: {
    padding: '8px 16px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  },
  tableContainer: {
    padding: '20px 40px'
  },
  table: {
    width: '100%',
    backgroundColor: 'white',
    borderCollapse: 'collapse',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  },
  statusBadge: {
    padding: '4px 8px',
    borderRadius: '4px',
    fontSize: '12px'
  },
  deleteBtn: {
    padding: '5px 10px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  },
  loading: {
    textAlign: 'center',
    padding: '50px',
    fontSize: '18px'
  },
  error: {
    backgroundColor: '#f8d7da',
    color: '#721c24',
    padding: '10px',
    borderRadius: '4px',
    marginBottom: '20px'
  },
  noData: {
    textAlign: 'center',
    padding: '40px',
    color: '#666'
  }
};