import { makeTutorApi } from '../tutor-api.mjs';

export default { fetch: makeTutorApi().status };
