export default function Hero() {
    return (
      <section className="max-w-7xl mx-auto px-8 py-16">
  
        <div className="grid lg:grid-cols-2 gap-16 items-center">
  
          <div>
  
            <p className="uppercase tracking-[0.3em] text-sm text-gray-500 mb-8">
              Business First. Technology Enabled.
            </p>
  
  
            <h1 className="text-5xl font-bold text-slate-900 leading-tight mb-8">
              Your Vision.
              <br />
              Your Experience.
              <br />
              Your Next Chapter.
            </h1>
  
  
            <p className="text-2xl text-slate-700 leading-relaxed mb-6">
              Get back to what matters most.
            </p>
  
  
            <p className="text-lg text-gray-600 leading-8 mb-10">
              Running a business shouldn't mean spending countless hours on
              non-core activities that keep you from growing your business.
  
              <br />
              <br />
  
              Reid Business Solutions helps entrepreneurs simplify operations,
              eliminate repetitive work, and build practical digital solutions
              that give them more time to focus on what matters most.
            </p>
  
  
            <div className="flex gap-5">
  
              <button className="rounded-lg bg-slate-900 px-8 py-4 text-white font-medium hover:bg-slate-700 transition">
                Schedule a Discovery Call
              </button>
  
              <button className="rounded-lg border border-slate-900 px-8 py-4 hover:bg-slate-100 transition">
                Learn More
              </button>
  
            </div>
  
          </div>
  
  
          <div className="flex items-center justify-center h-[520px]">

          

<img
  src="/rbs-vision-portrait.png"
  alt="Business owner looking toward the future"
  className="rounded-2xl shadow-xl w-full max-w-md h-auto"
/>

</div>
  
        </div>
  
      </section>
    );
  }