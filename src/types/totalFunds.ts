export type TotalFunds = {
    total: number;
}

export type TotalFundsState = {
    total: number;
    loading?: boolean;
    error?: string | null;
}