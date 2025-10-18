const SUBDOMAIN_REJECT_LIST = ["fuck"] as const;
const SUBDOMAIN_LENGTH = 3;
const SUBDOMAIN_REGEX = /^(?!-)(?!.*--)[a-z-]+(?<!-)$/i;

export const getValidSubdomain = (hostname?: string) => {
  let subdomain: string = "";
  // Get hostname of request (e.g. demo.vercel.pub, demo.localhost:3000)
  if (hostname && hostname.includes(".")) {
    const hostSplit = hostname.split(".");

    if (hostSplit.length > 3) {
      return "";
    } else if (hostSplit[0] && !hostSplit[0].includes("locahost")) {
      subdomain = hostSplit[0];
    }

    // Test subdomain
    if (subdomain.length <= SUBDOMAIN_LENGTH) {
      // doesn't respect length
      return "";
    } else if (!SUBDOMAIN_REGEX.test(subdomain)) {
      // doesn't respect format
      return "";
    }

    SUBDOMAIN_REJECT_LIST.forEach((val) => {
      if (val.toLowerCase() === subdomain.toLowerCase()) {
        subdomain = "";
        return "";
      }
    });

    return subdomain;
  }
};
