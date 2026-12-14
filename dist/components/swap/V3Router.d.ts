interface V3RouterProps {
    data: any;
    originFromCoinType?: string;
    originToCoinType?: string;
    isWidget?: boolean;
    config?: {
        nodeWidth?: number;
        searchStep?: number;
        nodePadding?: number;
        maxSearchDistance?: number;
        arrowOffset?: number;
    };
}
export default function V3Router({ data, config, originFromCoinType, originToCoinType, isWidget, }: V3RouterProps): import("react").JSX.Element;
export {};
