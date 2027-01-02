/** This key belongs to a word that is still being put together, as in Japanese or Chinese. Safari ends the word before it sends the Enter that confirms it, and then only the old code 229 says so. */
export const composing = (e: { isComposing: boolean; keyCode: number }): boolean => e.isComposing || e.keyCode === 229;
