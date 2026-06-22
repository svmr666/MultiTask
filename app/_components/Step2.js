export default function Step2({ onBack, onNext }) {
  return (
    <div className="bg-white w-full max-w-md mx-4 rounded-2xl p-10 flex flex-col gap-6">
      <div className="text-3xl font-bold">&#10216; &#10217;</div>

      <div>
        <h1 className="text-2xl font-bold text-black">Join Us! 😎</h1>
        <p className="text-gray-400 text-sm mt-1">
          Please provide all current information accurately.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-black">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            placeholder="Placeholder"
            className="border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-sky-400 placeholder-gray-300 text-black"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-black">
            Phone number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            placeholder="Placeholder"
            className="border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-sky-400 placeholder-gray-300 text-black"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-black">
            Password <span className="text-red-500">*</span>
          </label>
          <input
            type="password"
            placeholder="Placeholder"
            className="border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-sky-400 placeholder-gray-300 text-black"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-black">
            Confirm password <span className="text-red-500">*</span>
          </label>
          <input
            type="password"
            placeholder="Placeholder"
            className="border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-sky-400 placeholder-gray-300 text-black"
          />
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 border border-gray-200 text-black rounded-xl py-4 text-sm font-medium flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors"
        >
          ‹ Back
        </button>
        <button
          onClick={onNext}
          className="flex-[2] bg-black text-white rounded-xl py-4 text-sm font-medium flex items-center justify-center gap-2 hover:bg-gray-900 transition-colors"
        >
          Continue 2/3 ›
        </button>
      </div>
    </div>
  );
}
