import { CLOUDFRONT_URL } from "./Environment";

export const getIconUrl = (name) => `${CLOUDFRONT_URL}/icons/${name}.svg`;

export const getImageUrl = (name) => `${CLOUDFRONT_URL}/images/${name}`;
