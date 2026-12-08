import {
  renderSocialCard,
  socialContentType,
  socialSize,
} from "@/features/marketing/social-card";

export const alt = "A23 Labs — Ideas into systems.";
export const size = socialSize;
export const contentType = socialContentType;

export default function OpenGraphImage() {
  return renderSocialCard();
}
