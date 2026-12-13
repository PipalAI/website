export default {
  /** @param {Request} request */
  fetch(request) {
    const { pathname, search } = new URL(request.url);
    const target = new URL('https://www.pipalai.org');
    target.pathname = `/book${pathname}`;
    target.search = search;
    return Response.redirect(target, 301);
  }
};
