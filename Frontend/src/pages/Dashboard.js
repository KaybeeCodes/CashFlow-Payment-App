import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Dashboard.css';

const Dashboard = () => {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [transferData, setTransferData] = useState({
    amount: '',
    to: ''
  });

  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    try {
      const response = await axios.get('http://localhost:3000/api/v1/account/balance', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAccounts(response.data.accounts || []);
      setError('');
    } catch (err) {
      setError('Failed to load accounts');
    } finally {
      setLoading(false);
    }
  };

  const handleTransfer = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        'http://localhost:3000/api/v1/account/transfer',
        transferData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setShowTransferModal(false);
      setTransferData({ amount: '', to: '' });
      fetchAccounts();
    } catch (err) {
      setError(err.response?.data?.message || 'Transfer failed');
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Your Accounts</h2>
        <button className="transfer-btn" onClick={() => setShowTransferModal(true)}>
          ➜ Send Money
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading accounts...</div>
      ) : (
        <div className="accounts-grid">
          {accounts.length > 0 ? (
            accounts.map((account) => (
              <div key={account.id} className="account-card">
                <div className="account-header">
                  <h3>{account.firstName} {account.lastName}</h3>
                  <span className="account-id">ID: {account.id}</span>
                </div>
                <div className="account-balance">
                  <span className="balance-label">Balance</span>
                  <span className="balance-amount">₹ {account.balance?.toFixed(2) || '0.00'}</span>
                </div>
              </div>
            ))
          ) : (
            <div className="no-accounts">
              <p>No accounts found</p>
            </div>
          )}
        </div>
      )}

      {showTransferModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Send Money</h3>
              <button className="close-btn" onClick={() => setShowTransferModal(false)}>✕</button>
            </div>
            <form onSubmit={handleTransfer}>
              <div className="form-group">
                <label>Recipient ID</label>
                <input
                  type="text"
                  value={transferData.to}
                  onChange={(e) => setTransferData({ ...transferData, to: e.target.value })}
                  placeholder="Enter recipient ID"
                  required
                />
              </div>
              <div className="form-group">
                <label>Amount (₹)</label>
                <input
                  type="number"
                  step="0.01"
                  value={transferData.amount}
                  onChange={(e) => setTransferData({ ...transferData, amount: e.target.value })}
                  placeholder="Enter amount"
                  required
                />
              </div>
              <button type="submit" className="transfer-submit">Transfer</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
