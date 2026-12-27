/* For a page without a build step: every part on window.Intent. */
import * as parts from './index';

(window as unknown as { Intent: typeof parts }).Intent = { ...parts };
