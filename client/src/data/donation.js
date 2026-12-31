// Onudan er tothyo. Ashol number boshiye `isSample: false` kore din,
// tahole "namuna number" er shotorkota ta chole jabe.
export const donation = {
  isSample: true,
  title: "আপনার অনুদানে আমাদের কাজ চলে",
  text: "আমাদের সব কার্যক্রম মানুষের দেওয়া টাকায় চলে। যত টাকাই হোক, আপনার সাহায্য কাজে লাগবে।",

  // Notun method (jemon Rocket) lagle ekta object jog korlei button chole ashbe.
  methods: [
    {
      id: "bkash",
      name: "বিকাশ",
      color: "#d11263",
      type: "পার্সোনাল নম্বর",
      number: "01000000000",
      steps: ["বিকাশ অ্যাপ খুলে সেন্ড মানি বেছে নিন", "নম্বরটি বসিয়ে টাকার পরিমাণ লিখুন", "রেফারেন্সে আপনার নাম লিখে পাঠান"],
    },
    {
      id: "nagad",
      name: "নগদ",
      color: "#c9341c",
      type: "পার্সোনাল নম্বর",
      number: "01000000000",
      steps: ["নগদ অ্যাপ খুলে সেন্ড মানি বেছে নিন", "নম্বরটি বসিয়ে টাকার পরিমাণ লিখুন", "রেফারেন্সে আপনার নাম লিখে পাঠান"],
    },
    {
      id: "bank",
      name: "ব্যাংক",
      color: "#17734a",
      type: "অ্যাকাউন্ট নম্বর",
      number: "0000000000000",
      details: [
        { label: "অ্যাকাউন্টের নাম", value: "তাকিয়া বাজার রক্তদান সংগঠন" },
        { label: "ব্যাংক", value: "ব্যাংকের নাম" },
        { label: "শাখা", value: "শাখার নাম" },
        { label: "রাউটিং নম্বর", value: "000000000" },
      ],
    },
  ],
};
