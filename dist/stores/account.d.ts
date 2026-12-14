import { TokenBalance } from '../types';
import { UiWalletAccount } from '@mysten/dapp-kit-react';
interface AccountState {
    accounts: UiWalletAccount[];
    currentAccount: UiWalletAccount | undefined;
    saveCurrentAccount: (account: UiWalletAccount | undefined) => void;
    saveAccounts: (accounts: UiWalletAccount[]) => void;
    isOpenWalletModal: boolean;
    onWalletModal: (isOpen: boolean) => void;
    isOpenAccountList: boolean;
    setIsOpenAccountList: (value: boolean) => void;
    tokenBalanceObj: Record<string, TokenBalance>;
    setTokenBalanceObj: (data: Record<string, TokenBalance>) => void;
    accountServiceNameObj: any;
    setAccountServiceNameObj: (value: any) => void;
}
declare const useAccountStore: import('zustand').UseBoundStore<import('zustand').StoreApi<AccountState>>;
export { useAccountStore };
