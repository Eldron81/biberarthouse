const b = import.meta.env.BASE_URL.replace(/\/$/, '');
export const pfad = (p = '/') => b + p;
