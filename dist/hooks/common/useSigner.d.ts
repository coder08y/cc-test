import { SuiClientTypes } from '@mysten/sui/client';
import { Transaction } from '@mysten/sui/transactions';
import { SignedTransaction } from '@mysten/wallet-standard';
export declare function useSigner(): {
    signAndExecuteTransactionBlock: (transactionBlock: Transaction, useDevInspect?: boolean) => Promise<SuiClientTypes.TransactionResult>;
    signTransactionBlock: (transactionBlock: Uint8Array | Transaction | string) => Promise<SignedTransaction>;
    executeTransactionBlock: (rawBytes: string, signature: string | string[], useDevInspect?: boolean) => Promise<SuiClientTypes.TransactionResult>;
};
