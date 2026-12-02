function About() {
  return (
    <div className="bg-[#f7f1e9] text-[#292421]">

      {/* HERO SECTION */}
      <section className="relative h-[450px] flex items-center justify-center">

        <img
          src="https://images.unsplash.com/photo-1748543668643-1ada33167539?w=1600"
          className="absolute inset-0 w-full h-full object-cover"
          alt="Jewellery collection"
        />

        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative text-center text-white px-5">

          <p className="uppercase tracking-[5px] text-sm mb-4">
            Welcome to Avenza~
          </p>

          <h1 className="text-5xl md:text-7xl font-serif mb-5">
            Beauty Begins Here
          </h1>

          <p className="text-sm md:text-base tracking-wide">
            A little sparkle, a little glow, a lot of confidence.
          </p>

        </div>
      </section>


      {/* OUR STORY */}
      <section className="max-w-6xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-2 gap-14 items-center">

          <div>
            <img
              src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1000"
              className="rounded-2xl w-full h-[430px] object-cover"
              alt="Beauty collection"
            />
          </div>

          <div>

            <p className="text-[#bd827d] uppercase tracking-[4px] text-sm mb-4">
              Our Story
            </p>

            <h2 className="text-4xl md:text-5xl font-serif mb-6">
              More Than Beauty, It's Your Expression
            </h2>

            <p className="text-gray-600 leading-8 mb-5">
              Welcome to Glow & Glam, your little destination for
              beauty, elegance and everyday luxury.
            </p>

            <p className="text-gray-600 leading-8 mb-5">
              We believe that beauty is not about perfection.
              It's about expressing yourself, feeling confident
              and celebrating your unique style.
            </p>

            <p className="text-gray-600 leading-8">
              From beautiful cosmetics to timeless jewellery,
              we bring together everything that makes you feel
              special.
            </p>

            <p className="font-serif italic text-2xl text-[#bd827d] mt-8">
              Glow beautifully. Shine endlessly.
            </p>

          </div>

        </div>

      </section>


      {/* OUR VALUES */}
      <section className="bg-[#efe3d6] py-20 px-6">

        <div className="text-center mb-14">

          <p className="text-[#bd827d] uppercase tracking-[4px] text-sm mb-3">
            Why Avenza~
          </p>

          <h2 className="text-4xl font-serif">
            A Little Something Special
          </h2>

        </div>

        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-8">

          {[
            {
              icon: "♡",
              title: "Beauty & Elegance",
              desc: "Discover products that celebrate your individual beauty."
            },
            {
              icon: "✧",
              title: "Handpicked Style",
              desc: "Explore beautiful collections selected with love."
            },
            {
              icon: "❀",
              title: "Made For You",
              desc: "Every little detail is designed to make shopping special."
            }
          ].map((item, index) => (

            <div
              key={index}
              className="bg-[#f7f1e9] p-10 rounded-2xl text-center hover:-translate-y-2 transition duration-300"
            >

              <div className="text-5xl text-[#bd827d] mb-5">
                {item.icon}
              </div>

              <h3 className="font-serif text-2xl mb-4">
                {item.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {item.desc}
            </p>

            </div>

          ))}

        </div>

      </section>


      {/* CLOSING SECTION */}
      <section className="py-20 text-center px-6">

        <p className="text-[#bd827d] tracking-[4px] uppercase text-sm mb-5">
          Your Beauty, Your Rules
        </p>

        <h2 className="text-4xl md:text-5xl font-serif mb-6">
          Let Your Inner Glow Shine
        </h2>

        <p className="text-gray-600 max-w-xl mx-auto leading-8">
          Thank you for being a part of our journey.
          We are happy to add a little more sparkle to your everyday life.
        </p>

      </section>

    </div>
  );
}

export default About;