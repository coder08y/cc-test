import { Token, TokenBalance } from '../../types/common';
type TradeInputProps = {
    label?: string;
    amount: string;
    amountValue?: string;
    balance?: TokenBalance;
    onInputChange: (value: string) => void;
    handleTokenSelectClick?: () => void;
    token?: Token;
    loading?: boolean;
    showMax?: boolean;
    showHalf?: boolean;
    inputAllowed?: boolean;
    marginTop?: string;
};
export default function TradeInput({ label, amount, amountValue, balance, onInputChange, handleTokenSelectClick, token, loading, showMax, showHalf, inputAllowed, marginTop, }: TradeInputProps): import("react").JSX.Element;
export {};
