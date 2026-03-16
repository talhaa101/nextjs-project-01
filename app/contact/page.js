import Link from "next/link";
import React from "react";

const Contact = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4"> Contact Us</h1>
        <p className="text-xl text-gray-600">
          We'd love to hear from you. Send us a message and we'll respond as
          soon as possible.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="bg-gray-100 rounded-lg border-gray-200  border p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Send us a message
          </h2>
          <form className="space-y-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Your Full Name"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="your.email@example.com"
              />
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="What is this about?"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                placeholder="Tell us more about your inquiry..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* // dev profile card */}
        <div className="bg-gray-100 rounded-lg shadow-md border-gray-200  border p-8 flex flex-col items-center text-center">
          <img
            src="/profile.jpg"
            alt="Developer"
            className="w-32 h-32 rounded-full mb-4 object-cover"
          />

          <h3 className="text-xl font-semibold text-gray-900">Abu Talha</h3>
          <p className="text-gray-600 mb-4">React-NextJS Frontend Developer</p>

          <p className="text-gray-500 text-sm mb-4">
            Passionate about building modern web applications with React,
            Next.js and Tailwind CSS.
          </p>

          <div className="space-y-2 text-sm text-gray-600">
            <p>📧 abutalha@example.com</p>
            <br />
            <Link href="https://github.com/talhaa101">
              <p>https://github.com/talhaa101</p>
            </Link>
<br />
            <p>📍Dhaka-Bangladesh</p>
          </div>

          <button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg">
            View Portfolio
          </button>
        </div>
      </div>
    </div>
  );
};

export default Contact;
