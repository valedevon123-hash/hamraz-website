import Enamad from "@/components/Enamad";

const features = [
  {
    icon: "🎯",
    title: "مدیریت کارهای روزانه",
    description:
      "کارهای روزانه‌ات را برنامه‌ریزی کن و با قدم‌های کوچک به هدف‌هایت برس.",
    color: "bg-violet-100",
  },
  {
    icon: "🌱",
    title: "ساخت عادت‌های خوب",
    description:
      "عادت‌های مثبت بساز، استمرار داشته باش و هر روز نسخه بهتری از خودت باش.",
    color: "bg-emerald-100",
  },
  {
    icon: "💜",
    title: "ثبت و شناخت احساسات",
    description:
      "احساساتت را ثبت کن، حال دلت را بهتر بشناس و تغییراتت را دنبال کن.",
    color: "bg-pink-100",
  },
  {
    icon: "✨",
    title: "رشد و انگیزه",
    description:
      "با امتیاز، سطح و زنجیره استمرار، انگیزه بیشتری برای ادامه مسیر داشته باش.",
    color: "bg-amber-100",
  },
  {
    icon: "🧘",
    title: "مراقبت از خود",
    description:
      "برای آرامش ذهن و جسمت وقت بگذار و مراقبت از خودت را به یک اولویت تبدیل کن.",
    color: "bg-blue-100",
  },
  {
    icon: "📊",
    title: "مشاهده پیشرفت",
    description:
      "مسیر رشدت را ببین، عملکردت را بررسی کن و موفقیت‌های کوچک را جشن بگیر.",
    color: "bg-orange-100",
  },
];

const tasks = [
  { icon: "💧", title: "نوشیدن آب", time: "۰۹:۰۰", done: true },
  { icon: "📖", title: "مطالعه کتاب", time: "۱۰:۳۰", done: true },
  { icon: "🏃", title: "پیاده‌روی", time: "۱۷:۰۰", done: false },
];

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
      <path
        d="m5 12 4 4L19 6"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
      <path
        d="M19 12H5m7 7-7-7 7-7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Logo() {
  return (
    <a href="#" className="flex items-center gap-2.5">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#7C5CFF] text-2xl text-white shadow-lg shadow-violet-200">
        ✦
      </div>
      <span className="text-2xl font-black tracking-tight text-zinc-900">
        همراز
      </span>
    </a>
  );
}

function PhonePreview() {
  return (
    <div className="relative mx-auto w-full max-w-[390px]">
      <div className="absolute -left-8 top-20 h-32 w-32 rounded-full bg-purple-300/30 blur-3xl" />
      <div className="absolute -right-8 bottom-16 h-40 w-40 rounded-full bg-pink-300/40 blur-3xl" />

      <div className="relative rotate-[-2deg] rounded-[36px] border-[7px] border-zinc-800 bg-white p-5 shadow-2xl shadow-violet-200/60">
        <div className="mx-auto mb-6 h-1.5 w-16 rounded-full bg-zinc-200" />

        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-zinc-400">شنبه، یک روز زیبا</p>
            <h3 className="mt-1 text-xl font-black text-zinc-900">
              سلام، دوست من! 👋
            </h3>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-violet-100 text-2xl">
            🐻
          </div>
        </div>

        <div className="mt-6 rounded-3xl bg-gradient-to-br from-[#8062FF] to-[#A48BFF] p-5 text-white shadow-lg shadow-violet-200">
          <div className="flex items-center justify-between">
            <span className="text-sm text-white/80">سطح پیشرفت تو</span>
            <span className="rounded-full bg-white/20 px-3 py-1 text-xs">
              سطح ۳
            </span>
          </div>
          <div className="mt-3 flex items-end gap-2">
            <span className="text-4xl font-black">۲۵۰</span>
            <span className="pb-1 text-sm text-white/70">از ۶۰۰ امتیاز</span>
          </div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/25">
            <div className="h-full w-[42%] rounded-full bg-white" />
          </div>
          <p className="mt-2 text-xs text-white/80">
            فقط کمی تا سطح بعدی فاصله داری!
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <h4 className="font-bold text-zinc-900">کارهای امروز</h4>
          <span className="text-xs font-medium text-[#7C5CFF]">
            مشاهده همه
          </span>
        </div>

        <div className="mt-3 space-y-3">
          {tasks.map((task) => (
            <div
              key={task.title}
              className="flex items-center gap-3 rounded-2xl border border-zinc-100 p-3"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-xl">
                {task.icon}
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-zinc-800">
                  {task.title}
                </p>
                <p className="mt-1 text-xs text-zinc-400">{task.time}</p>
              </div>
              <div
                className={`flex h-6 w-6 items-center justify-center rounded-full ${task.done
                  ? "bg-[#7C5CFF] text-white"
                  : "border-2 border-zinc-200"
                  }`}
              >
                {task.done && <CheckIcon />}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between rounded-2xl bg-orange-50 p-4">
          <div>
            <p className="text-sm font-bold text-zinc-800">
              زنجیره استمرار
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              همین‌طور ادامه بده!
            </p>
          </div>
          <div className="text-center">
            <span className="text-2xl">🔥</span>
            <p className="text-sm font-black text-orange-500">۷ روز</p>
          </div>
        </div>
      </div>

      <div className="absolute -right-5 top-28 flex items-center gap-2 rounded-2xl border border-white bg-white px-4 py-3 shadow-xl">
        <span className="text-2xl">🌟</span>
        <div>
          <p className="text-xs font-bold text-zinc-800">آفرین!</p>
          <p className="text-[10px] text-zinc-400">۱۰۰ امتیاز گرفتی</p>
        </div>
      </div>

      <div className="absolute -left-6 bottom-24 flex items-center gap-2 rounded-2xl border border-white bg-white px-4 py-3 shadow-xl">
        <span className="text-2xl">💜</span>
        <div>
          <p className="text-xs font-bold text-zinc-800">حال دلت چطوره؟</p>
          <p className="text-[10px] text-zinc-400">امروز حالت خوبه!</p>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main dir="rtl" className="overflow-hidden bg-white font-sans text-zinc-900">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-zinc-100/80 bg-white/90 backdrop-blur-xl">
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
          <Logo />

          <div className="hidden items-center gap-9 text-sm font-medium text-zinc-600 md:flex">
            <a href="#home" className="transition hover:text-[#7C5CFF]">
              خانه
            </a>
            <a href="#features" className="transition hover:text-[#7C5CFF]">
              امکانات
            </a>
            <a href="#about" className="transition hover:text-[#7C5CFF]">
              درباره همراز
            </a>
            <a href="#download" className="transition hover:text-[#7C5CFF]">
              دانلود اپلیکیشن
            </a>
          </div>

          <a
            href="#download"
            className="rounded-full bg-[#7C5CFF] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:bg-[#6847ED]"
          >
            شروع مسیر من
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section
        id="home"
        className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 py-20 md:grid-cols-2 md:py-28 lg:px-8"
      >
        <div className="absolute -right-40 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-violet-100/70 blur-[100px]" />
        <div className="absolute bottom-0 left-0 -z-10 h-72 w-72 rounded-full bg-pink-100/60 blur-[90px]" />

        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-violet-50 px-4 py-2 text-sm font-medium text-[#7C5CFF]">
            <span>✨</span>
            <span>همراهی برای یک زندگی بهتر</span>
          </div>

          <h1 className="mt-7 text-4xl font-black leading-[1.5] tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl">
            هر روز، یک قدم
            <br />
            <span className="text-[#7C5CFF]">نزدیک‌تر به خودت</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-9 text-zinc-500 sm:text-lg">
            همراز همراه تو در مسیر ساختن عادت‌های خوب، شناخت احساسات و مراقبت
            از خودته. قرار نیست یک‌شبه تغییر کنی؛ فقط کافیه هر روز یک قدم
            کوچیک برداری.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#download"
              className="inline-flex items-center gap-3 rounded-2xl bg-[#7C5CFF] px-7 py-4 font-bold text-white shadow-xl shadow-violet-200 transition hover:-translate-y-1 hover:bg-[#6847ED]"
            >
              شروع کن
              <ArrowIcon />
            </a>
            <a
              href="#features"
              className="rounded-2xl border border-zinc-200 bg-white px-7 py-4 font-bold text-zinc-700 transition hover:border-violet-200 hover:text-[#7C5CFF]"
            >
              بیشتر آشنا شو
            </a>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-2 space-x-reverse">
              {["🌸", "🌿", "☀️", "💜"].map((item) => (
                <div
                  key={item}
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-violet-50 text-lg"
                >
                  {item}
                </div>
              ))}
            </div>
            <p className="text-sm text-zinc-500">
              از خودت شروع کن،
              <span className="font-bold text-zinc-800"> با همراز ادامه بده.</span>
            </p>
          </div>
        </div>

        <div className="relative py-8">
          <PhonePreview />
        </div>
      </section>

      {/* Small intro strip */}
      <section className="border-y border-zinc-100 bg-zinc-50/80">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-9 sm:grid-cols-3 lg:px-8">
          {[
            ["🌱", "رشد تدریجی", "تغییر با قدم‌های کوچک"],
            ["💜", "مراقبت از خود", "خودت را در اولویت بگذار"],
            ["✨", "استمرار و انگیزه", "هر روز بهتر از دیروز"],
          ].map(([icon, title, description]) => (
            <div key={title} className="flex items-center justify-center gap-4">
              <span className="text-3xl">{icon}</span>
              <div>
                <p className="font-bold text-zinc-800">{title}</p>
                <p className="mt-1 text-xs text-zinc-400">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold text-[#7C5CFF]">
            امکانات همراز
          </span>
          <h2 className="mt-4 text-3xl font-black leading-relaxed sm:text-4xl">
            همه چیز برای یک
            <span className="text-[#7C5CFF]"> حال بهتر</span>
          </h2>
          <p className="mt-4 leading-8 text-zinc-500">
            ابزارهایی ساده و کاربردی برای اینکه بیشتر به خودت توجه کنی و
            مسیر رشدت رو با آرامش ادامه بدی.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-3xl border border-zinc-100 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-violet-100 hover:shadow-xl hover:shadow-violet-100/60"
            >
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl text-3xl ${feature.color} transition group-hover:scale-110`}
              >
                {feature.icon}
              </div>
              <h3 className="mt-6 text-lg font-black text-zinc-800">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-8 text-zinc-500">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-[#F8F6FF] py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 lg:px-8">
          <div className="relative">
            <div className="rounded-[32px] bg-gradient-to-br from-[#8062FF] to-[#B59AFF] p-8 text-white shadow-2xl shadow-violet-200 sm:p-12">
              <div className="text-6xl">🌷</div>
              <h3 className="mt-8 text-3xl font-black leading-relaxed">
                لازم نیست
                <br />
                کامل باشی...
              </h3>
              <p className="mt-5 max-w-sm leading-9 text-white/80">
                کافیه به خودت فرصت بدی، با خودت مهربون باشی و قدم‌های کوچیکت
                رو جدی بگیری.
              </p>
              <div className="mt-10 flex items-center gap-3">
                <div className="h-px flex-1 bg-white/30" />
                <span className="text-sm font-medium text-white/80">
                  با عشق، همراز 💜
                </span>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-4 flex h-20 w-20 items-center justify-center rounded-3xl bg-white text-4xl shadow-xl">
              🦋
            </div>
          </div>

          <div>
            <span className="text-sm font-bold text-[#7C5CFF]">
              درباره همراز
            </span>
            <h2 className="mt-4 text-3xl font-black leading-[1.7] sm:text-4xl">
              رابطه‌ات با خودت رو
              <span className="text-[#7C5CFF]"> قشنگ‌تر کن</span>
            </h2>
            <p className="mt-6 leading-9 text-zinc-500">
              گاهی در شلوغی زندگی، خودمون رو فراموش می‌کنیم. همراز ساخته شده
              تا کمکت کنه دوباره به خودت توجه کنی؛ به کارهایی که انجام می‌دی،
              احساساتی که تجربه می‌کنی و هدف‌هایی که برای زندگی داری.
            </p>
            <p className="mt-4 leading-9 text-zinc-500">
              اینجا قرار نیست با کسی رقابت کنی. مسیر تو، مخصوص خودته. هر
              پیشرفت کوچیک ارزشمنده و هر روز فرصتی تازه برای شروع کردنه.
            </p>
            <a
              href="#download"
              className="mt-8 inline-flex items-center gap-3 font-bold text-[#7C5CFF] transition hover:gap-5"
            >
              مسیرت رو با همراز شروع کن
              <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="text-center">
          <span className="text-sm font-bold text-[#7C5CFF]">
            شروعی ساده
          </span>
          <h2 className="mt-4 text-3xl font-black sm:text-4xl">
            فقط سه قدم تا یک شروع تازه
          </h2>
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-3">
          {[
            {
              number: "۰۱",
              icon: "🎯",
              title: "هدف‌هات رو مشخص کن",
              description: "چیزهایی که دوست داری در زندگی تغییر بدی رو انتخاب کن.",
            },
            {
              number: "۰۲",
              icon: "📅",
              title: "برنامه‌ات رو بساز",
              description: "کارها و عادت‌های روزانه‌ات رو به برنامه تبدیل کن.",
            },
            {
              number: "۰۳",
              icon: "🌱",
              title: "رشدت رو دنبال کن",
              description: "قدم‌های کوچیکت رو ثبت کن و پیشرفتت رو ببین.",
            },
          ].map((step) => (
            <div key={step.number} className="relative text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-violet-50 text-4xl">
                {step.icon}
              </div>
              <span className="mt-6 block text-sm font-black text-[#7C5CFF]">
                قدم {step.number}
              </span>
              <h3 className="mt-3 text-lg font-black">{step.title}</h3>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-8 text-zinc-500">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Download CTA */}
      <section id="download" className="px-5 pb-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[36px] bg-gradient-to-l from-[#6847ED] via-[#8062FF] to-[#A58AFF] px-7 py-16 text-center text-white sm:px-16 sm:py-20">
          <div className="absolute -right-20 -top-32 h-72 w-72 rounded-full border-[40px] border-white/10" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border-[50px] border-white/10" />

          <div className="relative">
            <span className="text-5xl">💜</span>
            <h2 className="mt-7 text-3xl font-black leading-relaxed sm:text-4xl">
              وقتشه بیشتر هوای خودت رو داشته باشی
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-8 text-white/80">
              با همراز همراه خودت باش، عادت‌های خوب بساز و هر روز یک قدم
              به زندگی دلخواهت نزدیک‌تر شو.
            </p>
            <a
              href="#"
              className="mt-9 inline-flex items-center gap-3 rounded-2xl bg-white px-8 py-4 font-black text-[#7C5CFF] shadow-xl transition hover:-translate-y-1 hover:shadow-2xl"
            >
              به زودی در دسترس
              <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-100 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row lg:px-8">
          <div>
            <Logo />
            <p className="mt-3 text-xs text-zinc-400">
              همراه تو در مسیر رشد و مراقبت از خود 💜
            </p>
          </div>
          <Enamad />
          <div className="flex flex-wrap justify-center gap-6 text-sm text-zinc-500">
            <a href="#home" className="hover:text-[#7C5CFF]">خانه</a>
            <a href="#features" className="hover:text-[#7C5CFF]">امکانات</a>
            <a href="#about" className="hover:text-[#7C5CFF]">درباره ما</a>
            <a href="#download" className="hover:text-[#7C5CFF]">دانلود</a>
          </div>

          <p className="text-xs text-zinc-400">
            © ۱۴۰۵ همراز. تمام حقوق محفوظ است.
          </p>
        </div>
      </footer>
    </main>
  );
}
