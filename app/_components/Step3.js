export default function Step3({ onBack }) {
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
            Date of birth <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            className="border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-sky-400 text-gray-400"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-black">
            Profile image <span className="text-red-500">*</span>
          </label>
          <div className="border border-gray-200 rounded-xl h-40 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-gray-50 transition-colors">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span className="text-sm text-gray-400">Add image</span>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 border border-gray-200 text-black rounded-xl py-4 text-sm font-medium flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors"
        >
          ‹ Back
        </button>
        <button className="flex-[2] bg-black text-white rounded-xl py-4 text-sm font-medium flex items-center justify-center gap-2 hover:bg-gray-900 transition-colors">
          Continue 3/3 ›
        </button>
      </div>
    </div>
  );
}
