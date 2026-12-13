// Serves the built site on shubri.ai; every other host (www, shubri.com, shubri.in) 301s there, path kept.
const CANONICAL = 'shubri.ai';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname !== CANONICAL) {
      url.hostname = CANONICAL;
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
