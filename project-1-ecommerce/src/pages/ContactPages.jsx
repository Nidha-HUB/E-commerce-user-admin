import { useState } from "react";

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSuccess(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  return (
    <div className="bg-[#f7f1e9] text-[#292421] min-h-screen">

      {/* HERO */}
      <section className="relative h-[350px] flex items-center justify-center">

        <img
          src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=1500"
          alt="Jewellery"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative text-center text-white px-5">

          <p className="uppercase tracking-[5px] text-sm mb-4">
            We'd Love To Hear From You
          </p>

          <h1 className="text-5xl md:text-6xl font-serif">
            Get In Touch
          </h1>

          <p className="mt-5 text-sm tracking-wide">
            We're always here to make your experience beautiful.
          </p>

        </div>

      </section>


      {/* CONTACT SECTION */}
      <section className="max-w-6xl mx-auto px-6 py-20">

        <div className="text-center mb-14">

          <p className="text-[#bd827d] uppercase tracking-[4px] text-sm mb-3">
            Contact Us
          </p>

          <h2 className="text-4xl font-serif">
            Let's Start A Conversation
          </h2>

          <p className="text-gray-500 mt-4">
            Have a question? Send us a message and we'll be happy to help.
          </p>

        </div>


        <div className="grid md:grid-cols-2 gap-12">

          {/* LEFT SIDE */}
          <div className="bg-[#efe3d6] rounded-2xl p-10">

            <h2 className="text-3xl font-serif mb-6">
              We'd Love To Connect
            </h2>

            <p className="text-gray-600 leading-8 mb-10">
              Whether you have questions about our products,
              your order or simply want to say hello,
              feel free to reach out.
            </p>


            <div className="space-y-8">

              <div className="flex gap-5 items-center">

                <div className="bg-[#f7f1e9] w-14 h-14 rounded-full flex items-center justify-center text-2xl text-[#bd827d]">
                  ♡
                </div>

                <div>
                  <h3 className="font-serif text-xl">
                    Email Us
                  </h3>

                  <p className="text-gray-600 text-sm mt-1">
                    hello@glowandglam.com
                  </p>
                </div>

              </div>


              <div className="flex gap-5 items-center">

                <div className="bg-[#f7f1e9] w-14 h-14 rounded-full flex items-center justify-center text-2xl text-[#bd827d]">
                  ✧
                </div>

                <div>
                  <h3 className="font-serif text-xl">
                    Our Collections
                  </h3>

                  <p className="text-gray-600 text-sm mt-1">
                    Beauty, Cosmetics & Jewellery
                  </p>
                </div>

              </div>


              <div className="flex gap-5 items-center">

                <div className="bg-[#f7f1e9] w-14 h-14 rounded-full flex items-center justify-center text-2xl text-[#bd827d]">
                  ❀
                </div>

                <div>
                  <h3 className="font-serif text-xl">
                    Customer Support
                  </h3>

                  <p className="text-gray-600 text-sm mt-1">
                    We're happy to assist you.
                  </p>
                </div>

              </div>

            </div>


            <div className="mt-12 border-t border-[#d9c5b5] pt-8">

              <p className="font-serif italic text-2xl text-[#bd827d]">
                Stay beautiful. Stay confident.
              </p>

            </div>

          </div>


          {/* RIGHT SIDE - FORM */}
          <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm">

            <h2 className="text-3xl font-serif mb-3">
              Send Us A Message
            </h2>

            <p className="text-gray-500 text-sm mb-8">
              Fill in the details below.
            </p>


            {success && (

              <div className="bg-green-50 text-green-700 p-4 rounded-xl mb-6 text-sm">
                Your message has been submitted successfully! ♡
              </div>

            )}


            <form onSubmit={handleSubmit} className="space-y-6">

              <div>

                <label className="block text-sm mb-2">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full border border-[#e5d9cd] rounded-xl p-4 outline-none focus:border-[#bd827d] transition"
                />

              </div>


              <div>

                <label className="block text-sm mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full border border-[#e5d9cd] rounded-xl p-4 outline-none focus:border-[#bd827d] transition"
                />

              </div>


              <div>

                <label className="block text-sm mb-2">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  required
                  className="w-full border border-[#e5d9cd] rounded-xl p-4 outline-none focus:border-[#bd827d] transition"
                />

              </div>


              <div>

                <label className="block text-sm mb-2">
                  Your Message
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows="5"
                  required
                  className="w-full border border-[#e5d9cd] rounded-xl p-4 outline-none focus:border-[#bd827d] transition resize-none"
                ></textarea>

              </div>


              <button
                type="submit"
                className="w-full bg-[#bd827d] text-white py-4 rounded-xl uppercase tracking-[2px] text-sm hover:bg-[#292421] transition duration-300"
              >
                Send Message →
              </button>

            </form>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Contact;