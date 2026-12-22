// Signed links and credentials stay out of everything ultrawatch prints or
// writes itself: a video's address may carry `?signature=…`, `X-Amz-…`, a token
// or `user:password@`, and outputs get pasted, committed and shared.

const URLS = /\b[a-z][a-z0-9+.-]*:\/\/[^\s"'<>`\\]+/gi;
const PARAM = /([?&#;])([^=&#;?\s]+)=([^&#;\s)\]]+)/g;
/** Words of a parameter's name that say its value grants access. */
const SECRET =
  /^x-(?:amz|goog|ms|oss|cos)-|(?:^|[-_.])(?:sig|sign|signature|hmac|token|auth|authorization|key|secret|password|passwd|pwd|pass|jwt|session|sid|credentials?|policy|ticket|hdn\w*)(?:$|[-_.])|(?:token|secret|signature|password|apikey|accesskey|keyid|sessionid|authkey)$/i;

const decoded = (s: string) => {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
};

/** `text` with the secret part of every URL in it replaced: parameter values by REDACTED, credentials dropped. */
export function redactUrls(text: string): string {
  return text.replace(URLS, (url) =>
    url
      .replace(/^([a-z][a-z0-9+.-]*:\/\/)[^/?#]*@/i, "$1")
      // `&amp;` is `&` in a page: its `;` starts the next parameter.
      .replace(PARAM, (whole, lead: string, name: string) => (SECRET.test(decoded(name)) ? `${lead}${name}=REDACTED` : whole)),
  );
}
