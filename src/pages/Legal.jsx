import { Link, useParams } from 'react-router-dom'

const content = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Last updated: December 2026',
    sections: [
      {
        heading: '1. Information we collect',
        body: 'When you create an account, place an order or contact support, we collect the details you provide — such as your name, email address, phone number and delivery address. We also collect basic technical information needed to keep the site secure and responsive.',
      },
      {
        heading: '2. How we use your information',
        body: 'Your information is used to process and deliver orders, provide customer support, send service and warranty communications, and improve the SAGAR experience. We do not sell your personal information to third parties.',
      },
      {
        heading: '3. Data security',
        body: 'SAGAR products and services are designed around privacy by default. We use encryption in transit, access controls and on-device processing wherever possible. In this preview build, account and order information is stored locally in your browser only.',
      },
      {
        heading: '4. Your choices',
        body: 'You can unsubscribe from marketing communications at any time, and request access to or deletion of your account data by writing to care@sagar.in.',
      },
      {
        heading: '5. Contact',
        body: 'For privacy questions, contact SAGAR Technologies at care@sagar.in or call our toll-free support line at 1800 103 7247.',
      },
    ],
  },
  terms: {
    title: 'Terms and Conditions',
    updated: 'Last updated: December 2026',
    sections: [
      {
        heading: '1. About this website',
        body: 'This website is the SAGAR storefront preview. Product details, prices in Indian Rupees (₹), ratings and testimonials are sample content for demonstration until live catalogue and verified review feeds are connected.',
      },
      {
        heading: '2. Orders and payments',
        body: 'All orders placed in this preview are simulated and no real payment is collected. In a production environment, orders are subject to availability, verification and applicable taxes.',
      },
      {
        heading: '3. Pricing and offers',
        body: 'Prices are displayed in Indian Rupees and inclusive of applicable taxes. Savings and promotional offers shown are indicative and may change without notice.',
      },
      {
        heading: '4. Warranty and service',
        body: 'SAGAR devices include a 1-year manufacturer warranty against defects in materials and workmanship, alongside our software update commitment on eligible models.',
      },
      {
        heading: '5. Returns & replacements', id: 'returns',
        body: 'Unopened products may be returned within 7 days of delivery. Opened devices with a verified manufacturing defect are eligible for replacement under warranty. Original accessories and packaging are required.',
      },
      {
        heading: '6. Intellectual property',
        body: 'The SAGAR name, logo, product designs, copy and visual assets are the property of SAGAR Technologies and may not be reproduced without permission.',
      },
    ],
  },
}

export default function Legal() {
  const { type } = useParams()
  const doc = content[type] || content.privacy

  return (
    <div className="page-enter bg-[#F4F5F8] pb-24 pt-[74px] text-[#090B12]">
      <div className="bg-[#090B12] px-5 py-14 text-white sm:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#7FA8FF]">SAGAR / Legal</div>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight">{doc.title}</h1>
          <p className="mt-3 text-xs text-white/45">{doc.updated}</p>
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-5 pt-12 sm:px-8">
        <article className="rounded-[28px] border border-[#E2E5EC] bg-white p-7 sm:p-12">
          {doc.sections.map((s) => (
            <section key={s.heading} id={s.id} className="mb-8 last:mb-0">
              <h2 className="font-display text-lg font-semibold">{s.heading}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5A6275]">{s.body}</p>
            </section>
          ))}
          <div className="mt-10 flex flex-wrap gap-3 border-t border-[#E8EBF1] pt-6">
            <Link to="/legal/privacy" className="text-xs font-semibold text-[#246BFD] hover:underline">Privacy Policy</Link>
            <Link to="/legal/terms" className="text-xs font-semibold text-[#246BFD] hover:underline">Terms and Conditions</Link>
            <Link to="/contact" className="text-xs font-semibold text-[#246BFD] hover:underline">Contact Support</Link>
          </div>
        </article>
      </div>
    </div>
  )
}
