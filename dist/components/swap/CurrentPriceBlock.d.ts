import { Token } from '../../types';
type CurrentPriceProps = {
    baseToken: Token;
    quoteToken: Token;
    baseAmount: string;
    quoteAmount: string;
    loading: boolean;
    fontSize?: string;
};
export default function CurrentPriceBlock({ baseToken, quoteToken, baseAmount, quoteAmount, loading, fontSize, }: CurrentPriceProps): import("react").JSX.Element;
export {};
