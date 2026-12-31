// Slider er lekha. Nijer chobi dite chaile `image: "/images/slide-1.webp"` jog korun,
// tokhon aka chobir (art) bodole apnar chobi dekhabe.
export const slides = [
  {
    id: "find",
    art: "bag",
    background: "#c4112b",
    dark: true,
    title: "রক্ত লাগবে? এখনই ডোনার খুঁজুন",
    text: "রক্তের গ্রুপ বেছে নিন, কে এখন রক্ত দিতে পারবেন দেখুন, আর সরাসরি ডোনারকে কল করুন।",
    primary: { label: "ডোনার খুঁজুন", to: "/#donors" },
    secondary: { label: "ডোনার হোন", to: "/register" },
  },
  {
    id: "bazar",
    art: "bazar",
    background: "#3d0711",
    dark: true,
    title: "তাকিয়া বাজারের মানুষ, মানুষের পাশে",
    text: "এলাকার স্বেচ্ছায় রক্তদাতাদের আমরা এক তালিকায় এনেছি, যাতে বিপদের সময় কাউকে একা খুঁজতে না হয়।",
    primary: { label: "আমাদের কাজ দেখুন", to: "/#work" },
    secondary: { label: "টিমের সাথে পরিচিত হোন", to: "/#team" },
  },
  {
    id: "again",
    art: "calendar",
    background: "#ffb627",
    dark: false,
    title: "চার মাস পর আবার রক্ত দিন",
    text: "শেষ কবে রক্ত দিয়েছেন জানিয়ে রাখুন। সময় হলে তালিকায় আপনার নাম আবার সবার আগে দেখাবে।",
    primary: { label: "ডোনার হিসেবে নাম দিন", to: "/register" },
    secondary: { label: "নিয়মগুলো জেনে নিন", to: "/#rules" },
  },
];
