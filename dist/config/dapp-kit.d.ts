import { SuiGrpcClient } from '@mysten/sui/grpc';
export declare const dAppKit: import('@mysten/dapp-kit-core').DAppKit<["mainnet", "testnet", "devnet", "localnet"], SuiGrpcClient>;
declare module "@mysten/dapp-kit-react" {
    interface Register {
        dAppKit: typeof dAppKit;
    }
}
