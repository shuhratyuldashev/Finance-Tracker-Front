import axios, { AxiosResponse } from "axios";
import { Dispatch, SetStateAction } from "react";
import { TransactionType } from "../components/transactions/transaction-form";

type SetTransactions = Dispatch<SetStateAction<TransactionType[]>>;

const API = "http://localhost:3000/api/transactions";

const getToken = (): string => {
  const token = localStorage.getItem("token");
  if (!token) {
    window.location.href = "/auth";
    throw new Error("No token");
  }
  return token;
};

export const fetchTransactions = async ({
  setTransactions,
}: {
  setTransactions: SetTransactions;
}): Promise<void> => {
  const token = getToken();

  try {
    const res: AxiosResponse<TransactionType[]> = await axios.get(API, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setTransactions(res.data);
  } catch (err) {
    console.error(err);
  }
};

export const addTransaction = async (
  tr: Omit<TransactionType, "_id">, 
  {
    setTransactions,
    setIsFormOpen,
  }: {
    setTransactions: SetTransactions;
    setIsFormOpen: Dispatch<SetStateAction<boolean>>;
  }
): Promise<void> => {
  const token = getToken();

  try {
    const res: AxiosResponse<TransactionType> = await axios.post(
      `${API}/create`,
      tr,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setTransactions((prev) => [res.data, ...prev]);
    setIsFormOpen(false);
  } catch (err) {
    console.error(err);
  }
};

export const deleteTransaction = async (
  id: number,
  {
    setTransactions,
  }: {
    setTransactions: SetTransactions;
  }
): Promise<void> => {
  const token = getToken();

  try {
    await axios.delete(`${API}/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    setTransactions((prev) =>
      prev.filter((tr) => tr._id !== id)
    );
  } catch (err) {
    console.error(err);
  }
};