import { AggregatorProvider } from '../config/provider';
import { ConfigLinkItem } from '../types';
interface GlobalState {
    currentExplorer: string;
    setCurrentExplorer: (value: string) => void;
    rpcList: ConfigLinkItem[];
    setRpcList: (list: ConfigLinkItem[]) => void;
    currentRpc: ConfigLinkItem;
    setCurrentRpc: (value: ConfigLinkItem) => void;
    customRpc: string;
    setCustomRpc: (value: string) => void;
    slippage: string;
    setSlippage: (value: string) => void;
    isOpenSlippageDialog: boolean;
    setIsOpenSlippageDialog: (value: boolean) => void;
    providers: AggregatorProvider[];
    setProviders: (providers: AggregatorProvider[]) => void;
    poolApiMap: Record<string, any[]>;
    setPoolApiMap: (key: string, poolAddress: any[]) => void;
    ignoreWarnTokenMap: Record<string, boolean>;
    setIgnoreWarnToken: (coin_type: string) => void;
}
declare const useGlobalStore: import('zustand').UseBoundStore<Omit<import('zustand').StoreApi<GlobalState>, "setState" | "persist"> & {
    setState(partial: GlobalState | Partial<GlobalState> | ((state: GlobalState) => GlobalState | Partial<GlobalState>), replace?: false | undefined): unknown;
    setState(state: GlobalState | ((state: GlobalState) => GlobalState), replace: true): unknown;
    persist: {
        setOptions: (options: Partial<import('zustand/middleware').PersistOptions<GlobalState, {
            currentExplorer: string;
            currentRpc: ConfigLinkItem;
            slippage: string;
            customRpc: string;
            providers: AggregatorProvider[];
            ignoreWarnTokenMap: Record<string, boolean>;
        }, unknown>>) => void;
        clearStorage: () => void;
        rehydrate: () => Promise<void> | void;
        hasHydrated: () => boolean;
        onHydrate: (fn: (state: GlobalState) => void) => () => void;
        onFinishHydration: (fn: (state: GlobalState) => void) => () => void;
        getOptions: () => Partial<import('zustand/middleware').PersistOptions<GlobalState, {
            currentExplorer: string;
            currentRpc: ConfigLinkItem;
            slippage: string;
            customRpc: string;
            providers: AggregatorProvider[];
            ignoreWarnTokenMap: Record<string, boolean>;
        }, unknown>>;
    };
}>;
export { useGlobalStore };
