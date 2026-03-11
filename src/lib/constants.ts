export const BUSINESS = {
  name: "Kanishka Tours & Travels",
  phone: "8807695972",
  whatsapp: "918807695972",
  email: "kanishkatravels@gmail.com",
  address: "Madurai, Tamil Nadu",
  whatsappMessage: "Hello! I want to book a travel car with Kanishka Tours & Travels.",
};

export const WHATSAPP_URL = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(BUSINESS.whatsappMessage)}`;
