import axios from "axios";


export   const authHandler = async (e: React.FormEvent, {
    setIsLoading,
    isLogin,
    userName,
    password,
}: {
    setIsLoading: (value: boolean) => void;
    isLogin: boolean;
    userName: string;
    password: string;
}) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const endpoint = isLogin ? "sign-in" : "sign-up";
      const { data } = await axios.post(`http://localhost:3000/api/auth/${endpoint}`, {
        userName,
        password,
      });
      localStorage.setItem("token", data.token);
      window.location.href = "/";
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };