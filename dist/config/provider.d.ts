export declare enum AggregatorProvider {
    CETUS = "CETUS",
    KRIYA = "KRIYA",
    KRIYAV3 = "KRIYAV3",
    FLOWX = "FLOWX",
    FLOWXV3 = "FLOWXV3",
    AFTERMATH = "AFTERMATH",
    HAEDAL = "HAEDAL",
    VOLO = "VOLO",
    AFSUI = "AFSUI",
    DEEPBOOKV3 = "DEEPBOOKV3",
    SCALLOP = "SCALLOP",
    BLUEMOVE = "BLUEMOVE",
    TURBOS = "TURBOS",
    SPRINGSUI = "SPRINGSUI",
    BLUEFIN = "BLUEFIN",
    HAEDALPMM = "HAEDALPMM",
    ALPHAFI = "ALPHAFI",
    STEAMM = "STEAMM",
    STEAMM_OMM = "STEAMM_OMM",
    OBRIC = "OBRIC",
    METASTABLE = "METASTABLE",
    MOMENTUM = "MOMENTUM",
    STEAMM_OMM_V2 = "STEAMM_OMM_V2",
    MAGMA = "MAGMA",
    SEVENK = "SEVENK",
    HAWAL = "HAWAL",
    HAEDALHMMV2 = "HAEDALHMMV2",
    FULLSAIL = "FULLSAIL",
    CETUSDLMM = "CETUSDLMM",
    FERRACLMM = "FERRACLMM",
    FERRADLMM = "FERRADLMM",
    BOLT = "BOLT",
    MAGMAPROPAMM = "MAGMAPROPAMM",
    HAEDALPROPAMM = "HAEDALPROPAMM",
    CETUS_TIDE = "CETUS_TIDE",
    DIPCOIN = "DIPCOIN"
}
export type MarketType = "pyth" | "coingecko" | "birdeye" | "Cetus";
export type AggregatorDex = {
    name: string;
    id: AggregatorProvider;
    logo: string;
    type: string;
    sort: number;
    subItems?: AggregatorDex[];
};
export declare const MarketSourceMap: Record<MarketType, string>;
export declare const MarketSourceLogoMap: Record<MarketType, string>;
export declare const AggregatorSourceImg: Record<AggregatorProvider, string>;
export declare const AggregatorDexGroup: {
    groupName: string;
    items: AggregatorProvider[];
}[];
export declare const AggregatorDexMap: Record<string, AggregatorDex>;
export declare const findGroupDex: (provider: AggregatorProvider) => {
    groupName: string;
    items: AggregatorProvider[];
} | undefined;
export declare const findDisplayName: (provider: AggregatorProvider) => string;
