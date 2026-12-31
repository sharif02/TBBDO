import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { FaCamera, FaCheck } from "react-icons/fa6";
import { useDonors } from "../context/DonorsContext";
import { bloodGroups } from "../data/bloodGroups";
import { cleanPhone, toEn, toISODate } from "../utils/format";
import { resizePhoto } from "../utils/image";

const empty = { name: "", bloodGroup: "", phone: "", donationCount: "", lastDonation: "", consent: false };

function validate(form) {
  const errors = {};
  const count = toEn(form.donationCount.trim() || "0");
  if (form.name.trim().length < 2) errors.name = "আপনার নাম লিখুন।";
  if (!form.bloodGroup) errors.bloodGroup = "রক্তের গ্রুপ বেছে নিন।";
  if (!/^01[3-9]\d{8}$/.test(cleanPhone(form.phone))) errors.phone = "১১ সংখ্যার মোবাইল নম্বর লিখুন, যেমন 01XXXXXXXXX।";
  if (!/^\d{1,3}$/.test(count)) errors.donationCount = "শুধু সংখ্যা লিখুন। আগে না দিলে ০ লিখুন।";
  else if (Number(count) > 0 && !form.lastDonation) errors.lastDonation = "শেষ কবে দিয়েছেন জানান, আনুমানিক হলেও চলবে।";
  else if (Number(count) === 0 && form.lastDonation) errors.donationCount = "মোট কতবার রক্ত দিয়েছেন লিখুন।";
  if (form.lastDonation > toISODate(new Date())) errors.lastDonation = "আজকের পরের তারিখ দেওয়া যাবে না।";
  if (!form.consent) errors.consent = "তালিকায় নাম দেখাতে আপনার সম্মতি লাগবে।";
  return errors;
}

export default function RegisterPage() {
  const { addDonor } = useDonors();
  const [form, setForm] = useState(empty);
  const [photo, setPhoto] = useState(null); // { blob, url }
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(null);
  const formRef = useRef(null);
  const doneRef = useRef(null);

  useEffect(() => () => photo && URL.revokeObjectURL(photo.url), [photo]);

  useEffect(() => {
    if (!done) return;
    window.scrollTo({ top: 0 });
    doneRef.current?.focus({ preventScroll: true });
  }, [done]);

  const update = (e) => {
    const { name, type, checked, value } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
    setErrors((old) => ({ ...old, [name]: undefined, submit: undefined }));
  };

  const pickPhoto = async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    try {
      const blob = await resizePhoto(file);
      setPhoto({ blob, url: URL.createObjectURL(blob) });
      setErrors((old) => ({ ...old, photo: undefined }));
    } catch {
      setErrors((old) => ({ ...old, photo: "এই ফাইলটি খোলা যায়নি। JPG বা PNG ছবি দিন।" }));
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    const first = ["name", "bloodGroup", "phone", "donationCount", "lastDonation", "consent"].find((k) => found[k]);
    if (first) {
      formRef.current.querySelector(`[name="${first}"]`)?.focus();
      return;
    }
    setSending(true);
    try {
      const donor = await addDonor({
        name: form.name.trim(),
        bloodGroup: form.bloodGroup,
        phone: cleanPhone(form.phone),
        donationCount: Number(toEn(form.donationCount.trim() || "0")),
        lastDonation: form.lastDonation || null,
        photo: photo?.blob ?? null,
      });
      setForm(empty);
      setPhoto(null);
      setDone(donor);
    } catch (error) {
      setErrors({ submit: error.message });
    } finally {
      setSending(false);
    }
  };

  // Input er shathe error lekha jure dey, jate screen reader o porte pare.
  const bind = (name) => ({
    id: name,
    name,
    value: form[name],
    onChange: update,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    className: "field",
  });

  return (
    <section className="bg-blush">
      <div className="shell grid gap-10 py-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16 lg:py-16">
        <div className="lg:pt-6">
          <h1 className="text-4xl lg:text-5xl lg:leading-tight">ডোনার হিসেবে নাম দিন</h1>
          <p className="mt-3 max-w-md text-lg">
            আপনার তথ্য ডোনার তালিকায় থাকবে। কারো রক্ত লাগলে সরাসরি আপনার নম্বরে কল করবেন।
          </p>
          <LivePreview form={form} photo={photo} />
        </div>

        <div className="rounded-3xl bg-white p-6 sm:p-9">
          {done ? (
            <div ref={doneRef} tabIndex={-1} className="py-10 text-center outline-none">
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 16 }}
                className="mx-auto grid size-20 place-items-center rounded-full bg-leaf text-4xl text-white"
              >
                <FaCheck aria-hidden="true" />
              </motion.span>
              <h2 className="mt-6 text-3xl">ধন্যবাদ, {done.name}</h2>
              <p className="mt-2 text-lg text-muted">আপনার নাম {done.bloodGroup} গ্রুপের তালিকায় যোগ হয়েছে।</p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link
                  to={{ pathname: "/", search: `?group=${encodeURIComponent(done.bloodGroup)}`, hash: "#donors" }}
                  className="btn bg-blood text-white hover:bg-blood-deep"
                >
                  তালিকায় দেখুন
                </Link>
                <button type="button" onClick={() => setDone(null)} className="btn border-2 border-ink/60 hover:bg-blush">
                  আরেকজনের নাম দিন
                </button>
              </div>
            </div>
          ) : (
            <form ref={formRef} onSubmit={submit} noValidate className="space-y-6">
              <div className="flex items-center gap-5">
                <div className="size-24 shrink-0 overflow-hidden rounded-2xl bg-blush">
                  {photo ? (
                    <img src={photo.url} alt="আপনার বাছাই করা ছবি" className="h-full w-full object-cover" />
                  ) : (
                    <span className="grid h-full place-items-center text-3xl text-blood">
                      <FaCamera aria-hidden="true" />
                    </span>
                  )}
                </div>
                <div>
                  <label className="btn border-2 border-blood text-blood focus-within:outline-3 focus-within:outline-marigold hover:bg-blush">
                    {photo ? "ছবি বদলান" : "ছবি দিন"}
                    <input
                      id="photo"
                      type="file"
                      accept="image/*"
                      onChange={pickPhoto}
                      aria-describedby="photo-help"
                      className="sr-only"
                    />
                  </label>
                  <p id="photo-help" className={`mt-1.5 text-sm ${errors.photo ? "font-medium text-blood" : "text-muted"}`}>
                    {errors.photo ?? "ছবি না দিলেও চলবে।"}
                  </p>
                </div>
              </div>

              <Field name="name" label="পুরো নাম" error={errors.name}>
                <input {...bind("name")} type="text" autoComplete="name" />
              </Field>

              <fieldset aria-describedby={errors.bloodGroup ? "bloodGroup-error" : undefined}>
                <legend className="font-semibold">রক্তের গ্রুপ</legend>
                <div className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-8">
                  {bloodGroups.map((g) => (
                    <label
                      key={g}
                      className="grid min-h-12 place-items-center rounded-xl bg-blush text-lg font-bold transition-colors focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-marigold hover:bg-line has-checked:bg-blood has-checked:text-white"
                    >
                      <input
                        type="radio"
                        name="bloodGroup"
                        value={g}
                        checked={form.bloodGroup === g}
                        onChange={update}
                        className="sr-only"
                      />
                      {g}
                    </label>
                  ))}
                </div>
                <ErrorText name="bloodGroup" error={errors.bloodGroup} />
              </fieldset>

              <Field name="phone" label="মোবাইল নম্বর" error={errors.phone}>
                <input {...bind("phone")} type="tel" autoComplete="tel" placeholder="01XXXXXXXXX" />
              </Field>

              <div className="grid gap-6 sm:grid-cols-2">
                <Field name="donationCount" label="মোট কতবার রক্ত দিয়েছেন" error={errors.donationCount}>
                  <input {...bind("donationCount")} type="text" inputMode="numeric" placeholder="০" />
                </Field>
                <Field name="lastDonation" label="শেষ কবে রক্ত দিয়েছেন" error={errors.lastDonation}>
                  <input {...bind("lastDonation")} type="date" max={toISODate(new Date())} />
                </Field>
              </div>

              <div>
                <label className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={form.consent}
                    onChange={update}
                    aria-invalid={Boolean(errors.consent)}
                    aria-describedby={errors.consent ? "consent-error" : undefined}
                    className="mt-1 size-5 shrink-0 accent-blood"
                  />
                  আমার নাম, ছবি ও মোবাইল নম্বর ওয়েবসাইটের তালিকায় সবাই দেখতে পারবে, এতে আমি রাজি।
                </label>
                <ErrorText name="consent" error={errors.consent} />
              </div>

              {errors.submit && (
                <p role="alert" className="rounded-xl bg-blush px-4 py-3 font-medium text-blood-deep">
                  {errors.submit}
                </p>
              )}

              <button
                type="submit"
                disabled={sending}
                className="btn w-full bg-blood text-lg text-white hover:bg-blood-deep disabled:opacity-60"
              >
                {sending ? "জমা হচ্ছে..." : "নাম জমা দিন"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

// Form puron korar shathe shathe card ta kemon dekhabe.
function LivePreview({ form, photo }) {
  return (
    <div aria-hidden="true" className="mt-8 hidden max-w-sm -rotate-2 overflow-hidden rounded-2xl bg-white shadow-xl lg:block">
      <div className="grid grid-cols-[1.15fr_1fr]">
        <div className="aspect-square bg-line">
          {photo ? (
            <img src={photo.url} alt="" className="h-full w-full object-cover" />
          ) : (
            <span className="grid h-full place-items-center text-5xl text-white">
              <FaCamera />
            </span>
          )}
        </div>
        <div className="grid place-items-center bg-blood font-display text-6xl font-extrabold text-white">
          <motion.span key={form.bloodGroup} initial={{ scale: 0.6 }} animate={{ scale: 1 }}>
            {form.bloodGroup || "?"}
          </motion.span>
        </div>
      </div>
      <div className="p-5">
        <p className="truncate font-display text-2xl font-bold">{form.name || "আপনার নাম"}</p>
        <p className="truncate text-lg text-muted">{form.phone || "মোবাইল নম্বর"}</p>
      </div>
    </div>
  );
}

function Field({ name, label, error, children }) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block font-semibold">
        {label}
      </label>
      {children}
      <ErrorText name={name} error={error} />
    </div>
  );
}

function ErrorText({ name, error }) {
  if (!error) return null;
  return (
    <p id={`${name}-error`} className="mt-1.5 font-medium text-blood">
      {error}
    </p>
  );
}
