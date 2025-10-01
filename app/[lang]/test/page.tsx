export default function TestPage() {
  return (
    <div className="min-h-screen bg-black">
      {/* Test if Tailwind is working */}
      <div className="bg-gradient-to-br from-gray-900 via-black to-gray-900 min-h-screen p-8">
        <div className="max-w-6xl mx-auto">
          {/* Test Card 1 */}
          <div className="bg-gradient-to-r from-[#39FF14] to-[#00E5FF] p-1 rounded-2xl mb-8">
            <div className="bg-black rounded-2xl p-8">
              <h1 className="text-6xl font-bold text-white mb-4">KARTODROM ALBANIA</h1>
              <p className="text-[#39FF14] text-2xl">Testing if CSS is working!</p>
              <p className="text-gray-400 mt-4">This should have a gradient border and black background</p>
            </div>
          </div>

          {/* Test Card 2 */}
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <div className="w-16 h-16 bg-[#39FF14] rounded-full mb-4"></div>
              <h3 className="text-white text-xl font-bold">Card 1</h3>
              <p className="text-gray-400">Testing glass effect</p>
            </div>
            <div className="bg-gradient-to-br from-[#39FF14]/20 to-[#00E5FF]/20 rounded-xl p-6 border border-[#39FF14]/30">
              <div className="w-16 h-16 bg-[#00E5FF] rounded-full mb-4"></div>
              <h3 className="text-white text-xl font-bold">Card 2</h3>
              <p className="text-gray-400">Testing gradient background</p>
            </div>
            <div className="bg-gray-900 rounded-xl p-6 shadow-2xl shadow-[#39FF14]/20">
              <div className="w-16 h-16 bg-gradient-to-r from-[#39FF14] to-[#00E5FF] rounded-full mb-4"></div>
              <h3 className="text-white text-xl font-bold">Card 3</h3>
              <p className="text-gray-400">Testing shadow</p>
            </div>
          </div>

          {/* Test Button */}
          <div className="mt-8 flex gap-4">
            <button className="px-8 py-4 bg-[#39FF14] text-black font-bold rounded-xl hover:bg-[#39FF14]/80 transition-all shadow-lg shadow-[#39FF14]/25">
              BOOK NOW
            </button>
            <button className="px-8 py-4 bg-white/10 backdrop-blur text-white font-bold rounded-xl border border-white/20 hover:bg-white/20 transition-all">
              LEARN MORE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}