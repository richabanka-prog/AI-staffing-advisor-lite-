import { CLOUDFRONT_URL } from "./Environment";

export const getIconUrl = (name) => `${CLOUDFRONT_URL}/icons/${name}.svg`
