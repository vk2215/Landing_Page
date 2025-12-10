export default function Pricing() {
  return (
    <section className="px-6 py-20 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold">Pricing</h2>

      <div className="mt-8 grid md:grid-cols-3 gap-6">
        <div className="p-6 bg-white rounded-xl border">
          <h3 className="font-semibold text-lg">Free</h3>
          <p className="text-3xl font-bold mt-2">$0</p>
        </div>

        <div className="p-6 bg-indigo-600 text-white rounded-xl shadow-lg">
          <h3 className="font-semibold text-lg">Pro</h3>
          <p className="text-3xl font-bold mt-2">$24/mo</p>
        </div>

        <div className="p-6 bg-white rounded-xl border">
          <h3 className="font-semibold text-lg">Enterprise</h3>
          <p className="text-3xl font-bold mt-2">Contact</p>
        </div>
      </div>
    </section>
  );
}
