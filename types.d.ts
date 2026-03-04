export declare const VALUE_CREATED = "created";
export declare const VALUE_UPDATED = "updated";
export declare const VALUE_DELETED = "deleted";
export declare const NOT_COMPARABLE = "NA";
export type DifferenceType = typeof NOT_COMPARABLE | typeof VALUE_CREATED | typeof VALUE_DELETED | typeof VALUE_UPDATED;
export interface Difference {
    property: string;
    type: DifferenceType;
    from: unknown;
    to: unknown;
}
