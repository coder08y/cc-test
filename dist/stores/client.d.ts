import { AggregatorClient } from '@cetusprotocol/aggregator-sdk';
import { SuiGrpcClient } from '@mysten/sui/grpc';
interface ClientState {
    suiClient: SuiGrpcClient;
    setSuiClient: (value: SuiGrpcClient) => void;
    aggregatorSDK: AggregatorClient;
    setAggregatorSDK: (client: AggregatorClient) => void;
}
declare const useClientStore: import('zustand').UseBoundStore<import('zustand').StoreApi<ClientState>>;
export { useClientStore };
