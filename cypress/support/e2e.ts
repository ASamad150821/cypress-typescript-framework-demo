import { register as registerGrep } from '@cypress/grep';
import './commands';

registerGrep(); // adds support for `tags` in test options and the grepTags env filter
