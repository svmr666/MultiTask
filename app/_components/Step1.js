export default function Step1({ onNext }) {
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
            First name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Placeholder"
            className="border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-sky-400 placeholder-gray-300 text-black"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-black">
            Last name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Placeholder"
            className="border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-sky-400 placeholder-gray-300 text-black"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-black">
            Username <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Placeholder"
            className="border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-sky-400 placeholder-gray-300 text-black"
          />
        </div>
      </div>

      <button
        onClick={onNext}
        className="w-full bg-black text-white rounded-xl py-4 text-sm font-medium flex items-center justify-center gap-2 hover:bg-gray-900 transition-colors"
      >
        Continue 1/3 ›
      </button>
    </div>
  );
}
