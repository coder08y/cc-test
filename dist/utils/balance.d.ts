import { TokenBalance } from '../types';
import { SuiClientTypes } from '@mysten/sui/client';
export declare function toTokenBalance(balance: SuiClientTypes.Balance): TokenBalance;
export declare const formatBalance: (info: any, token: any) => any;
