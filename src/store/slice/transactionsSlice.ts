import { createAsyncThunk } from "@reduxjs/toolkit";
import { Transaction, transactionsState } from "../../types/transactions";
import { getTransactionById, getTransactions, insertTransaction } from "../../utils/database";

const initialState: transactionsState = {
    transactions: [],
    loading: false,
    error: null
};

export const fetchTransactions = createAsyncThunk<Transaction[]>(
    "transactions/fetch",
    async (_, { rejectWithValue }) => {
        try {
            return await getTransactions();
        } catch (e: any) {
            return rejectWithValue(e.message);
        }
    }
);

export const fetchTransactionById = createAsyncThunk<Transaction | null, number>(
    "transactions/fetchById",
    async (payload, { rejectWithValue }) => {
        try {
            return await getTransactionById(payload);
        } catch (e: any) {
            return rejectWithValue(e.message);
        }
    }
)

export const addTransaction = createAsyncThunk<number, Omit<Transaction, "id">>(
    "transactions/add",
    async (payload, { rejectWithValue }) => {
        try {
            const id = await insertTransaction(payload);
            if (typeof id !== "number") throw new Error("Add new transaction failed");
            return id;
        } catch (e: any) {
            return rejectWithValue(e.message);
        }
    }
);