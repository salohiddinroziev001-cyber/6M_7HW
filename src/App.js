import { useState } from "react";
import { useAuthStore } from "./store";

export default function App() {
  const [email, setEmail] = useState("eve.holt@reqres.in");
  const [password, setPassword] = useState("cityslicka");

  const { login, message } = useAuthStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(email, password);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h1 style={{
       marginLeft: '597px',
       marginTop: '200px',
       color:'lime',
      }}>Вход в систему</h1>

      <input style={{
        marginLeft: '600px',
        marginTop: '8px',
        width:'200px',
        padding:'5px',
        border:'2px solid',
        borderRadius:'6px',
      }}
        type="email"
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <br/>
      <input style={{
        marginLeft: '600px',
        marginTop: '10px',
        width:'200px',
        padding:'5px',
        border:'2px solid',
        borderRadius:'6px',
      }}
        type="password"
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Пароль"
      />
      <br/>
      <br/>
      <button type="submit" style={{
       marginLeft: '660px',
       width:'80px',
       padding:'5px',
       border:'2px solid',
       borderRadius:'2px',
      }}>Войти</button>

      {message && <p>{message}</p>}
    </form>
  );
}
