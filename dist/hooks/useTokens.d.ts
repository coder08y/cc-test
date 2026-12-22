import { Token } from '../types';
export declare function coinMetadataToCoinInfo(metadata: any, coinType: string): Token;
export declare function useTokens(): {
    getTrustTokens: () => Promise<void>;
    fetchTokenInfo: (coinType: string) => Promise<Token | undefined>;
    getTokenInfo: (coinType?: string) => Token | undefined;
    getTokens: (coinTypes: string[]) => Promise<any>;
    getTokenListInfo: (coinTypes?: string[]) => Promise<Map<string, Token> | undefined>;
};
