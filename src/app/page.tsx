import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center px-4 py-16 sm:py-24">
      {/* Hero */}
      <div className="max-w-2xl text-center">
        <div className="mb-6 inline-flex items-center rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-medium text-indigo-700">
          AI-Powered Interview Practice
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Ace your next interview with{" "}
          <span className="text-indigo-600">confidence</span>
        </h1>
        <p className="mt-6 text-lg leading-8 text-slate-600">
          Practice behavioral, case study, and situational interview questions.
          Get instant AI feedback on your answers, with personalized tips based
          on your resume and target role.
        </p>
      </div>

      {/* CTA Cards */}
      <div className="mt-12 grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
        <Link
          href="/interview"
          className="group rounded-2xl border-2 border-slate-200 bg-white p-6 transition-all hover:border-indigo-300 hover:shadow-lg"
        >
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-slate-900">Practice by Category</h3>
          <p className="mt-2 text-sm text-slate-500">
            Choose from behavioral, case study, or situational questions at your preferred difficulty level.
          </p>
        </Link>

        <Link
          href="/interview?mode=jd"
          className="group rounded-2xl border-2 border-slate-200 bg-white p-6 transition-all hover:border-indigo-300 hover:shadow-lg"
        >
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-slate-900">Practice from Job Description</h3>
          <p className="mt-2 text-sm text-slate-500">
            Paste a job description and get tailored interview questions specific to that role and company.
          </p>
        </Link>
      </div>

      {/* Features */}
      <div className="mt-16 grid w-full max-w-3xl grid-cols-1 gap-6 sm:grid-cols-3">
        {[
          {
            title: "Resume-Aware",
            desc: "Upload your resume for personalized questions tailored to your experience.",
            icon: (
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            ),
          },
          {
            title: "STAR Framework",
            desc: "Behavioral questions evaluated against the Situation, Task, Action, Result method.",
            icon: (
              <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
            ),
          },
          {
            title: "Instant Feedback",
            desc: "AI-powered analysis highlighting your strengths and areas for improvement.",
            icon: (
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            ),
          },
        ].map((f) => (
          <div key={f.title} className="text-center">
            <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100">
              <svg className="h-5 w-5 text-slate-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                {f.icon}
              </svg>
            </div>
            <h4 className="text-sm font-semibold text-slate-900">{f.title}</h4>
            <p className="mt-1 text-xs text-slate-500">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
