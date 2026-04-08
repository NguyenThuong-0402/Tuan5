import React from 'react'
import ReactDOM from 'react-dom/client'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column',
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh', 
      backgroundColor: '#f0f2f5',
      fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif'
    }}>
      <div style={{
        padding: '40px',
        borderRadius: '15px',
        backgroundColor: '#ffffff',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        textAlign: 'center'
      }}>
        <h1 style={{ color: '#007bff', marginBottom: '10px' }}>Chào Thương! 🚀</h1>
        <p style={{ color: '#555', fontSize: '18px' }}>
          Ứng dụng <strong>React</strong> của bạn đang chạy cực mượt trên <strong>Nginx</strong>.
        </p>
        <div style={{ 
          marginTop: '20px', 
          padding: '10px', 
          backgroundColor: '#e7f3ff', 
          borderRadius: '8px',
          color: '#0056b3',
          fontWeight: 'bold'
        }}>
          Docker Build Success! ✅
        </div>
      </div>
    </div>
  </React.StrictMode>,
)