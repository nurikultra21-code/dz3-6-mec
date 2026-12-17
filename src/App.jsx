import { useState } from 'react';
import { useUsersStore } from './useUsersStore';
import './App.css';

function App() {
  const users = useUsersStore((state) => state.users);
  const addUser = useUsersStore((state) => state.addUser);
  const deleteUser = useUsersStore((state) => state.deleteUser);

  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = 'Введите имя';
    } else if (name.trim().length < 2) {
      newErrors.name = 'Имя должно содержать минимум 2 символа';
    }

    const numericAge = Number(age);
    if (!age.toString().trim()) {
      newErrors.age = 'Введите возраст';
    } else if (!Number.isInteger(numericAge) || numericAge <= 0) {
      newErrors.age = 'Возраст должен быть положительным целым числом';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = 'Введите email';
    } else if (!emailRegex.test(email.trim())) {
      newErrors.email = 'Некорректный формат электронной почты';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    addUser({ name, age, email });

    setName('');
    setAge('');
    setEmail('');
    setErrors({});
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <form noValidate onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <div>
          <input
            type="text"
            placeholder="Введите имя"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {errors.name && <div style={{ color: 'red', fontSize: '12px' }}>{errors.name}</div>}
        </div>

        <div>
          <input
            type="number"
            placeholder="Введите возраст"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
          {errors.age && <div style={{ color: 'red', fontSize: '12px' }}>{errors.age}</div>}
        </div>

        <div>
          <input
            type="email"
            placeholder="Введите email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && <div style={{ color: 'red', fontSize: '12px' }}>{errors.email}</div>}
        </div>

        <button type="submit">создать пользователя</button>
      </form>

      <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '450px' }}>
        {users.map((user) => (
          <div
            key={user.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px',
              border: '1px solid #ccc',
              borderRadius: '6px',
            }}
          >
            <div>
              <strong>{user.name}</strong> — {user.age} лет ({user.email})
            </div>
            <button
              onClick={() => deleteUser(user.id)}
              style={{ backgroundColor: '#e53935', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}
            >
              Удалить
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
