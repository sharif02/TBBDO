// "/images/x.webp" er shamne site er base path boshay.
// GitHub Pages e site ta /TBBDO/ er bhitore thake, tai eta lage. data: ar https: link ager motoi thake.
export const asset = (path) =>
  path?.startsWith("/") && !path.startsWith("//") ? import.meta.env.BASE_URL + path.slice(1) : path;
