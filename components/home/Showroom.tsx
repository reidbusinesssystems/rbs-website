const showcaseItems = [
    {
      title: "Today's Visits",
      image: "/images/showroom/home-health/today-visits.png",
      description:
        "View scheduled visits, client information, and daily priorities in one place.",
    },
    {
      title: "Client Management",
      image: "/images/showroom/home-health/client-management.png",
      description:
        "Manage client information, services, and care details from a centralized location.",
    },
    {
      title: "Scheduling",
      image: "/images/showroom/home-health/scheduling.png",
      description:
        "Coordinate caregivers and visits while improving operational visibility.",
    },
    {
      title: "QR Visit Verification",
      image: "/images/showroom/home-health/qr-verification.png",
      description:
        "Simplify visit verification using secure QR code check-in and check-out.",
    },

    {
        title: "Visit Check-In",
        image: "/images/showroom/home-health/visit-login.png",
        description:
          "Caregivers securely begin their day by accessing assigned client visits.",
      },

    {
      title: "Billing & Invoicing",
      image: "/images/showroom/home-health/billing.png",
      description:
        "Generate invoices and simplify the billing process from completed visits.",
    },
    {
      title: "Reporting",
      image: "/images/showroom/home-health/reporting.png",
      description:
        "Transform operational information into meaningful business insights.",
    },
  ];



export default function Showroom() {
    return (
        <section id="showroom" className="max-w-7xl mx-auto px-8 py-24">
  
        <div className="text-center mb-16">
  
          <p className="uppercase tracking-[0.3em] text-sm text-gray-500 mb-6">
            The Showroom
          </p>
  
          <h2 className="text-4xl font-bold text-slate-900 mb-6">
          Business Solutions Built Around Real Work
          </h2>
  
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Explore practical business solutions designed around real operational challenges. Every solution begins with understanding the business before designing the technology.
          </p>
  
        </div>
  
        <div className="mb-20">

<p className="uppercase tracking-[0.3em] text-sm text-gray-500 mb-2">
  Solution 01
</p>

<h3 className="text-3xl font-bold text-slate-900 mb-3">
  Home Health Operations Platform
</h3>

<p className="text-lg text-slate-600 mb-10">
  From Caregiver Check-In to Executive Reporting
</p>

<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

  {showcaseItems.map((item) => (

    <div
      key={item.title}
      className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden hover:shadow-lg transition"
    >

<img
  src={item.image}
  alt={item.title}
  className="w-full h-80 object-contain bg-gray-50"

/>

      <div className="p-5">

      <h4 className="text-base font-semibold text-slate-900 mb-2">
          {item.title}
        </h4>

        <p className="text-sm text-gray-600 leading-6">
          {item.description}
        </p>

      </div>

    </div>

  ))}

</div>

</div>


        <div className="rounded-2xl border border-gray-200 p-10">
  
          <h3 className="text-3xl font-semibold text-slate-900 mb-10">
          Transforming Home Health Operations Through Better Systems
          </h3>
  
  
          <div className="grid md:grid-cols-2 gap-10">
  
  
            <div>
              <h4 className="font-semibold text-slate-900 mb-3">
              Business Challenge
              </h4>
  
              <p className="text-gray-600 leading-7">
              A growing home health organization was managing critical operational activities across people, processes, and information, creating a need for better visibility and more efficient workflows.
              </p>
            </div>
  
  
            <div>
              <h4 className="font-semibold text-slate-900 mb-3">
              Business Discovery
              </h4>
  
              <p className="text-gray-600 leading-7">
                We learned how managers, caregivers, and operational
                workflows connected to understand the real needs of the business.
              </p>
            </div>
  
  
            <div>
              <h4 className="font-semibold text-slate-900 mb-3">
              Solution Design
              </h4>
  
              <p className="text-gray-600 leading-7">
              A practical business operations platform designed around the organization's existing workflows, while creating flexibility for future growth.
              </p>
            </div>
  
  
            <div>
              <h4 className="font-semibold text-slate-900 mb-3">
              Business Impact
              </h4>
  
              <p className="text-gray-600 leading-7">
              Improved visibility, simplified operations, and more time returned to the people doing the work and serving the community.
              </p>
            </div>
  
  
          </div>
  
        </div>
  
      </section>
    );
  }