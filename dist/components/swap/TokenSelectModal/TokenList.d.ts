import { Token, TokenActionType } from '../../../types';
export default function TokenList({ showTokenList, onHandleTokenAction, showCollect, showDelete, }: {
    showTokenList: Token[];
    onHandleTokenAction: (data: Token, actionType: TokenActionType) => void;
    showCollect?: boolean;
    showDelete?: boolean;
}): import("react").JSX.Element;
export declare function TokenListItem({ data, showCollect, showDelete, onHandleTokenAction, }: {
    data: any;
    showCollect: boolean;
    showDelete: boolean;
    onHandleTokenAction: (data: Token, actionType: TokenActionType) => void;
}): import("react").JSX.Element;
