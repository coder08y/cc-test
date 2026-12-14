import { SwapRouterData, Token } from '../../types';
export declare function useSwapHook(): {
    handleAmountChange: (amount: string, by_amount_in: boolean, resetOtherInput?: boolean) => void;
    handleSelectToken: (coin: Token, isFrom?: boolean) => void;
    fromBalanceInfo: import('../../types').TokenBalance | undefined;
    toBalanceInfo: import('../../types').TokenBalance | undefined;
    fromAmountValue: string;
    toAmountValue: string;
    doSwapAction: (data: SwapRouterData, partner?: string, dlmmPartner?: string) => Promise<void>;
    reCalculateRouteData: () => void;
    refreshMarketPrice: () => void;
    scamsText: string | undefined;
};
