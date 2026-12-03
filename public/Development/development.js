import { requireAdmin } from './admin-guard.js';

// Legacy directory entry opens the full testing workspace after the account check.
if(await requireAdmin())window.location.replace(new URL('movement.html',document.baseURI).href);
