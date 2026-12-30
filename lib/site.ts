export const SITE = "https://www.ladsonconcretefl.com";
export const PHONE = "(904) 631-5038";
export const TEL = "tel:+19046315038";
export const SMS = "sms:+19046315038";
export const smsWith = (body: string) => `${SMS}?&body=${encodeURIComponent(body)}`;
export const SMS_ESTIMATE = smsWith("Hi Gage, I'd like a free estimate for a concrete project.");
export const SMS_PHOTO = smsWith("Hi Gage, here are some photos of my project.");
export const EMAIL = "ladsonconcrete@gmail.com";
export const GOOGLE_PROFILE = "https://maps.app.goo.gl/L3WrAph8vT5AR4v3A";
export const GOOGLE_REVIEW = "https://search.google.com/local/writereview?placeid=ChIJa4y8JOEFIA8RQgNsvFh_Ga8";
export const FACEBOOK = "https://www.facebook.com/profile.php?id=100068889672768";
export const PERMIT_GUIDE = "/guides/driveway-permits-jacksonville-nassau";
/** Date the content was last checked. Used in structured data and on the permit guide. */
export const CHECKED = "2026-12-30";
