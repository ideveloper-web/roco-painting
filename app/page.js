export default function PaintingDemoSite() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <header className="bg-white shadow p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">ROCO Painting Services</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-2xl">Get Free Quote</button>
      </header>

      <section className="text-center py-12 px-4">
        <h2 className="text-3xl font-bold mb-3">Professional Interior & Exterior Painting</h2>
        <p className="text-gray-600 mb-5">High-quality painting services with trusted results</p>
        <button className="bg-black text-white px-6 py-3 rounded-2xl">Request a Quote</button>
      </section>

      <section className="px-6 py-10">
        <h3 className="text-2xl font-semibold mb-6 text-center">Our Services</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {["Interior Painting", "Exterior Painting", "Commercial Projects"].map((service, index) => (
            <div key={index} className="bg-white p-5 rounded-2xl shadow text-center">
              <h4 className="font-semibold text-lg">{service}</h4>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-10 px-6">
        <h3 className="text-2xl font-semibold mb-6 text-center">Our Work</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="h-48 bg-gray-200 rounded-xl"></div>
          ))}
        </div>
      </section>

      <section className="py-10 px-6 text-center">
        <h3 className="text-2xl font-semibold mb-6">Why Choose Us</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-bold">Top Rated</h4>
            <p className="text-gray-600">Highly rated by satisfied customers</p>
          </div>
          <div>
            <h4 className="font-bold">Quality Work</h4>
            <p className="text-gray-600">Professional and long-lasting results</p>
          </div>
          <div>
            <h4 className="font-bold">Free Estimates</h4>
            <p className="text-gray-600">Get a quote with no obligation</p>
          </div>
        </div>
      </section>

      <section className="bg-white py-10 text-center">
        <h3 className="text-2xl font-semibold mb-4">Get a Free Quote</h3>
        <p className="text-gray-600 mb-4">Call or message us today</p>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-2xl">Call Now</button>
      </section>

      <footer className="bg-black text-white text-center py-4">
        <p>© 2026 ROCO Painting Services. All rights reserved.</p>
      </footer>
    </div>
  );
}
