import axios from 'axios';
import React, { useEffect } from 'react';

const Auth: React.FC = () => {
  const [isLogin, setIsLogin] = React.useState(true);
  const [userName, setUserName] = React.useState("");
  const [password, setPassword] = React.useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      window.location.href = "/";
    }
  }, [])
  
  const authHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log({
      mode: isLogin ? "login" : "register",
      userName,
      password,
    });

    axios.post(`http://localhost:3000/api/auth/${isLogin ? "sign-in" : "sign-up"}`, {
      userName,
      password,
    })
    .then((res) => {    
      console.log(res.data);
      localStorage.setItem("token", res.data.token);
      window.location.href = "/";
    })
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => setIsLogin(true)}
            className={`text-start bg-white w-1/2 shadow px-4 py-2 rounded ${
              isLogin ? "opacity-100 ring-2 ring-gray-500" : "opacity-65"
            }`}
          >
            Вход
          </button>
          <button
            type="button"
            onClick={() => setIsLogin(false)}
            className={`text-start bg-white w-1/2 shadow px-4 py-2 rounded ${
              !isLogin ? "opacity-100 ring-2 ring-gray-500" : "opacity-65"
            }`}
          >
            Регистрация
          </button>
        </div>

        <form
          onSubmit={authHandler}
          className="bg-white p-4 flex flex-col gap-4 rounded shadow"
        >
          <h1 className="text-2xl font-semibold">
            {isLogin ? "Войти" : "Зарегистрироваться"}
          </h1>

          <input
            type="text"
            placeholder="Имя пользователя"
            className="w-full p-2 shadow rounded focus:outline-none focus:ring-2 focus:ring-gray-500"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />

          <input
            type="password"
            placeholder="Пароль"
            className="w-full p-2 shadow rounded focus:outline-none focus:ring-2 focus:ring-gray-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="text-gray-700 font-semibold bg-gray-200 px-4 py-2 hover:bg-gray-300 hover:text-gray-900 rounded shadow"
          >
            {isLogin ? "Войти" : "Зарегистрироваться"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Auth;
