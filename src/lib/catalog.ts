/**
 * catalog.ts — keeps static image imports (used as fallback/placeholder)
 * and re-exports types. Live data now comes from the API via src/lib/api.ts
 */
import hero from "@/assets/hero.jpg";
import ecommerce from "@/assets/ecommerce.jpg";
import systems from "@/assets/systems.jpg";
import research from "@/assets/research.jpg";
import hoodie from "@/assets/merch-hoodie.jpg";
import tshirt from "@/assets/merch-tshirt.jpg";
import trousers from "@/assets/merch-trousers.jpg";
import hat from "@/assets/merch-hat.jpg";
import portrait from "@/assets/portrait.jpg";
import logo1 from "@/assets/logo-1.png";
import logo2 from "@/assets/logo-2.png";
import logo3 from "@/assets/logo-3.png";
import logo4 from "@/assets/logo-4.png";
import logo5 from "@/assets/logo-5.png";
import logo6 from "@/assets/logo-6.png";
import sysFleet from "@/assets/sys-fleet.jpg";
import sysClinic from "@/assets/sys-clinic.jpg";
import sysAgri from "@/assets/sys-agri.jpg";
import sysEdu from "@/assets/sys-edu.jpg";
import sysPos from "@/assets/sys-pos.jpg";
import sysHr from "@/assets/sys-hr.jpg";

export { hero, ecommerce, systems, research, hoodie, tshirt, trousers, hat, portrait };

// ── Fallback image maps (used when API item has no image) ───────
export const SYSTEM_IMG_MAP: Record<string, string> = {
  FleetOps: sysFleet,
  Clinic: sysClinic,
  Agri: sysAgri,
  Edu: sysEdu,
  POS: sysPos,
  HR: sysHr,
  LOGISTICS: sysFleet,
  HEALTH: sysClinic,
  AGRI: sysAgri,
  EDUCATION: sysEdu,
  FINANCE: sysPos,
};

export const PRODUCT_IMG_MAP: Record<string, string> = {
  p1: hoodie,
  p2: tshirt,
  p3: trousers,
  p4: hat,
  p5: portrait,
  p6: systems,
  p7: ecommerce,
  p8: research,
  p9: hero,
};

export const BRAND_LOGO_MAP: Record<string, string> = {
  SAFARICOM: logo1,
  EQUITY: logo2,
  KCB: logo3,
  JUMIA: logo4,
  TWIGA: logo5,
  "M-KOPA": logo6,
  SENDY: logo1,
  BRITAM: logo2,
  NAIVAS: logo3,
  BAMBA: logo4,
};

export const WEBSITE_IMG_MAP: Record<string, string> = {
  TRAVEL: hero,
  ECOMMERCE: ecommerce,
  HEALTH: sysClinic,
  EDU: sysEdu,
  RETAIL: sysPos,
  AGRI: sysAgri,
  HR: sysHr,
  LOGISTICS: sysFleet,
};

/** Helper — pick a local image when the API returns no URL */
export function resolveImg(
  apiImg: string | null,
  apiImgUrl: string,
  fallback: string
): string {
  if (apiImg) return apiImg; // served by Django /media/
  if (apiImgUrl) return apiImgUrl;
  return fallback;
}

// ── Legacy static exports kept so old imports don't break ───────
export type Product = {
  id: string;
  name: string;
  price: string;
  category: "APPAREL" | "ART" | "SYSTEM" | "SERVICE";
  img: string;
};
