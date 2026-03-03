export declare const VALUE_CREATED = "created", VALUE_UPDATED = "updated", VALUE_DELETED = "deleted", NOT_COMPARABLE = "NA";
export type DifferenceType = typeof VALUE_CREATED | typeof VALUE_UPDATED | typeof VALUE_DELETED | typeof NOT_COMPARABLE;
export type Difference = {
    property: string;
    type: DifferenceType;
    from: unknown;
    to: unknown;
};
