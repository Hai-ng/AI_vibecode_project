/** Bỏ dấu tiếng Việt, chữ thường. @param {string} s */
export const plain = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
/** @param {string} s */
export const slugify = (s) => plain(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
