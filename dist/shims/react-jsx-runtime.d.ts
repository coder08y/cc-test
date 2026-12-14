import { createElement, Fragment, Key } from 'react';
type JsxProps = Record<string, unknown> | null;
type JsxType = Parameters<typeof createElement>[0];
declare function createJsxElement(type: JsxType, props: JsxProps, key?: Key): import('react').ReactElement<{}, string | import('react').JSXElementConstructor<any>>;
export { Fragment };
export declare const jsx: typeof createJsxElement;
export declare const jsxs: typeof createJsxElement;
export declare const jsxDEV: typeof createJsxElement;
