import type { Moment } from './time';

export type PictureId = string | number;

export type Picture = {
  id: PictureId;
  /** Where it is. Without one it is still on its way, or was lost. */
  src?: string;
  /** What it shows. Without one it is “Screenshot” and its number. */
  label?: string;
  /** It is still being sent. */
  busy?: boolean;
  /** When that began. */
  since?: Moment | null;
};
