import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { TotalFunds, TotalFundsState } from "../../types/totalFunds";
import { getTotalFunds } from "../../utils/database";

const initialState: TotalFundsState = {
    total: 0,
    loading: false,
    error: null
};

export const fetchTotalFunds = createAsyncThunk<number>(
    "totalFunds/fetch",
    async (_, { rejectWithValue }) => {
        try {
            return await getTotalFunds();
        } catch (e: any) {
            return rejectWithValue(e.message);
        }
    }
);

const totalFundsSlice = createSlice({
    name: "totalFunds",
    initialState,
    reducers: {
        clearTotalFunds(state) {
            state.total = 0;
        }
    },
    extraReducers: (builder) => {
        builder

        // get
        .addCase(fetchTotalFunds.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(fetchTotalFunds.fulfilled, (state, action) => {
            state.loading = false;
            state.total = action.payload;
        })
        .addCase(fetchTotalFunds.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });
    }
});