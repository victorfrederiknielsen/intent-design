type Said<V extends string> = { value: V; label: string };

/** A choice is a word, or a value with a label when the app's word differs from the one you read. More: what else a part takes with it. */
export type Choice<V extends string = string, More = unknown> = V | (Said<V> & More);

export function choice<V extends string, More>(option: Choice<V, More>): Said<V> & Partial<More> {
  return typeof option === 'object' ? option : ({ value: option, label: option } as unknown as Said<V> & Partial<More>);
}
