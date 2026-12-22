import { SwapRouterData, Token } from '../../types';
export declare function useFindBestRouting(): {
    findBestRouters: (options: {
        fromToken: Token;
        toToken: Token;
        amount: string;
        providersKeys: string[];
        by_amount_in: boolean;
        uuid: string;
        slippage: number;
    }) => Promise<SwapRouterData>;
};
