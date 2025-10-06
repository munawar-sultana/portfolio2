"use client";

const Contact = () => {
  return (
    <section className="text-center">
      <h1 className="text-3xl font-bold text-indigo-600 mb-4">Get in Touch</h1>
      <p className="text-gray-700 mb-6">
        Feel free to reach out via form or connect through social media.
      </p>
      <form className="max-w-md mx-auto space-y-4">
        <input className="w-full border p-2 rounded" placeholder="Your Name" />
        <input className="w-full border p-2 rounded" placeholder="Your Email" />
        <textarea className="w-full border p-2 rounded" placeholder="Your Message" rows={4}></textarea>
        <button className="w-full py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:scale-105 transition">
          Send Message
        </button>
      </form>
    </section>
  );
};

export default Contact;
