'use client';

import { useState } from 'react';
import { UserClientService } from '@/core/adapters/out/client/UserClientService';
import { User } from '@/core/domain/model/users/User';

interface UserFormProps {
  onUserCreated?: (user: User) => void;
}

export function UserForm({ onUserCreated }: UserFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const UserClientService = new UserClientService();
      const newUser = await UserClientService.createUser({ name, email });
      
      setName('');
      setEmail('');
      
      if (onUserCreated) {
        onUserCreated(newUser);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create user');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
      <h2>Create New User</h2>
      
      {error && (
        <div style={{ color: 'red', marginBottom: '1rem' }}>
          {error}
        </div>
      )}

      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor="name">Name:</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          disabled={loading}
          style={{ marginLeft: '0.5rem', padding: '0.5rem' }}
        />
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor="email">Email:</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={loading}
          style={{ marginLeft: '0.5rem', padding: '0.5rem' }}
        />
      </div>

      <button 
        type="submit" 
        disabled={loading}
        style={{ padding: '0.5rem 1rem', cursor: loading ? 'not-allowed' : 'pointer' }}
      >
        {loading ? 'Creating...' : 'Create User'}
      </button>
    </form>
  );
}
