// Session rules for /page-editor. This file is shared by the server and the browser, so keep it free of server code.

/** The server logs you out after this many minutes without any activity. */
export const SESSION_IDLE_MINUTES = 30;
/** Even if you stay active, you must log in again after this many hours. */
export const SESSION_MAX_HOURS = 12;
/**
 * The editor page logs you out by itself after this many minutes without mouse / keyboard use
 * (a little shorter than the server limit, so you always get a clean "logged out because of inactivity" message).
 */
export const CLIENT_IDLE_MINUTES = 25;
/** The warning countdown shown before that automatic logout. */
export const CLIENT_WARNING_SECONDS = 60;

export const SESSION_IDLE_MS = SESSION_IDLE_MINUTES * 60 * 1000;
export const SESSION_MAX_MS = SESSION_MAX_HOURS * 60 * 60 * 1000;
