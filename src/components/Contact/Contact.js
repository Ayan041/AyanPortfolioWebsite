import React, { useState } from "react";

const Contact = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Message Sent Successfully!");
        setForm({ name: "", email: "", message: "" });
    };

    return (
        <section
            id="contact"
            className="py-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans relative"
        >
            {/* Heading */}
            <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-white">CONTACT</h2>
                <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
                <p className="text-gray-400 mt-4 text-lg font-semibold">
                    Feel free to reach out! I’m open for collaborations or opportunities.
                </p>
            </div>

            {/* Contact Form */}
            <div className="bg-gray-900 rounded-2xl shadow-xl p-10 border border-white">
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name */}
                    <div>
                        <label className="text-white text-lg font-semibold">Name</label>
                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            required
                            className="w-full mt-2 px-4 py-3 bg-[#1b1a22] border border-gray-700 text-white rounded-xl focus:outline-none focus:border-purple-500"
                            placeholder="Enter your name"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="text-white text-lg font-semibold">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            className="w-full mt-2 px-4 py-3 bg-[#1b1a22] border border-gray-700 text-white rounded-xl focus:outline-none focus:border-purple-500"
                            placeholder="Enter your email"
                        />
                    </div>

                    {/* Message */}
                    <div>
                        <label className="text-white text-lg font-semibold">Message</label>
                        <textarea
                            name="message"
                            value={form.message}
                            onChange={handleChange}
                            required
                            rows={5}
                            className="w-full mt-2 px-4 py-3 bg-[#1b1a22] border border-gray-700 text-white rounded-xl focus:outline-none focus:border-purple-500"
                            placeholder="Write your message..."
                        ></textarea>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full bg-purple-600 hover:bg-purple-800 text-white py-3 rounded-xl text-lg font-semibold transition duration-300"
                    >
                        Send Message
                    </button>
                </form>

                {/* Social Links */}
                <div className="mt-10 text-center">
                    <h3 className="text-white text-xl font-bold mb-4">Connect with me</h3>
                    <div className="flex justify-center gap-6">
                        <a
                            href="https://github.com/Ayan041"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-purple-500 text-2xl transition duration-300"
                        >
                            <i className="fab fa-github"></i>
                        </a>

                        <a
                            href="https://www.linkedin.com/in/ayan-jana-21778724a"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-purple-500 text-2xl transition duration-300"
                        >
                            <i className="fab fa-linkedin"></i>
                        </a>

                        <a
                            href="mailto:ayanjana300702@gmail.com"
                            className="text-gray-400 hover:text-purple-500 text-2xl transition duration-300"
                        >
                            <i className="fas fa-envelope"></i>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
