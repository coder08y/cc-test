import { Token, TokenActionType } from '../../../types';
export type CollectTokenBlockProps = {
    tokenList: Token[];
    onHandleTokenAction: (data: Token, actionType: TokenActionType) => void;
};
export default function CollectTokenBlock({ tokenList, onHandleTokenAction, }: CollectTokenBlockProps): import("react").JSX.Element;
