import { Token } from '../../../types';
export default function TokenSelectModal({ backClick, onSelectToken, currToken, }: {
    backClick: () => void;
    currToken?: Token;
    onSelectToken: (token: Token) => void;
}): import("react").JSX.Element;
