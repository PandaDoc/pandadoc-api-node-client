/**
 * PandaDoc runtime helpers for generated polymorphic models.
 *
 * Goal: keep generator-template / postgenerate patches tiny, and put real logic here in TypeScript.
 */

export type SerializerMode = "serialize" | "deserialize";

/**
 * Undiscriminated `oneOf` unions are generated as a `<Parent>Class` stub with `oneOfTypes`
 * metadata and without `getAttributeTypeMap()`.
 *
 * Resolve each undiscriminated union to its concrete member model name by matching the runtime
 * payload keys against each candidate class's `attributeTypeMap` (`name` for serialize, `baseName`
 * for deserialize). Discriminated stubs (where `discriminator != null`), primitive/record unions,
 * and ambiguous/empty objects return `type` unchanged so `ObjectSerializer` falls back to
 * returning `data` directly without crashing.
 */
export function resolveTypeForAttributeMap(
    type: string,
    data: any,
    typeMap: { [index: string]: any },
    mode: SerializerMode = "serialize",
): string {
    const ctor = typeMap[type];
    if (!ctor || typeof ctor.getAttributeTypeMap === "function") return type;
    if (ctor.discriminator != null) return type;
    if (!data || typeof data !== "object" || Array.isArray(data)) return type;

    const candidates: unknown = ctor.oneOfTypes;
    if (!Array.isArray(candidates) || candidates.length === 0) return type;

    const objectCandidates = candidates.filter((candidate): candidate is string => {
        if (typeof candidate !== "string") return false;
        const candidateCtor = typeMap[candidate];
        return Boolean(candidateCtor && typeof candidateCtor.getAttributeTypeMap === "function");
    });

    if (objectCandidates.length === 0) return type;
    if (objectCandidates.length === 1) return objectCandidates[0]!;

    const dataKeys = Object.keys(data).filter((k) => data[k] !== undefined);
    if (dataKeys.length === 0) return type;

    const keyField = mode === "deserialize" ? "baseName" : "name";

    let bestType: string | undefined;
    let bestMatched = 0;
    let bestTotalAttrs = Number.POSITIVE_INFINITY;
    let tied = false;

    for (const candidate of objectCandidates) {
        const attrMap: Array<{ name: string; baseName: string }> = typeMap[candidate].getAttributeTypeMap();
        const attrKeys = new Set(attrMap.map((attr) => attr[keyField]));
        let matched = 0;
        for (const key of dataKeys) {
            if (attrKeys.has(key)) matched++;
        }
        if (matched === 0) continue;

        const totalAttrs = attrKeys.size;
        if (
            matched > bestMatched ||
            (matched === bestMatched && totalAttrs < bestTotalAttrs)
        ) {
            bestType = candidate;
            bestMatched = matched;
            bestTotalAttrs = totalAttrs;
            tied = false;
        } else if (matched === bestMatched && totalAttrs === bestTotalAttrs) {
            tied = true;
        }
    }

    if (!bestType || tied) return type;
    return bestType;
}
