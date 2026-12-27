export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.NODE_ENV === "production"
    ? "https://shivam-verse.netlify.app"
    : "http://localhost:3000");
