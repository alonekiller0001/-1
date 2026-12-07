const localContactNumber = "03016283827";
const internationalContactNumber = `+92${localContactNumber.slice(1)}`;
const whatsappNumber = internationalContactNumber.slice(1);

export const siteConfig = {
  name: "نورِ ہدایت",
  nameEn: "Noor-e-Hidayat",
  tagline: "روحانی رہنمائی، سکون اور بصیرت",
  taglineEn: "Spiritual guidance, inner peace and insight",
  ownerName: "مہتاب حسین شاہ",
  phone: localContactNumber,
  phoneDisplay: `${localContactNumber.slice(0, 4)} ${localContactNumber.slice(4)}`,
  phoneInternational: internationalContactNumber,
  whatsapp: whatsappNumber,
  whatsappUrl: `https://wa.me/${whatsappNumber}`,
  phoneUrl: `tel:${internationalContactNumber}`,
  email: "",
  location: "",
  stats: [
    { value: "مجرب", label: "تجربہ", labelEn: "Experience" },
    { value: "وقف", label: "خدمت", labelEn: "Dedicated" },
    { value: "محفوظ", label: "مشاورت", labelEn: "Confidential" },
  ],
};
