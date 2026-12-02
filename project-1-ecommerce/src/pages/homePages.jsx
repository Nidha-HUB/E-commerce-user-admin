import { NavLink } from "react-router-dom";

function Home() {
  return (
    <div className="bg-[#faf6f1] text-[#332823] px-6 md:px-16 py-10">

      {/* HERO SECTION */}

      <section className="flex flex-col md:flex-row items-center gap-10 min-h-[450px]">

        <div className="flex-1">

          <p className="text-[#b9877d] tracking-[3px] text-xs">
            BEAUTY BEGINS WITH YOU
          </p>

          <h1 className="font-serif text-5xl md:text-6xl leading-tight my-6">
            Let Beauty Be <br />
            <span className="text-[#b9877d]">
              What You Feel.
            </span>
          </h1>

          <p className="text-[#81766f] text-sm leading-7 mb-6">
            Discover your beauty with our exclusive collection
            of cosmetics and elegant jewellery.
          </p>

          <NavLink
            to="/products"
            className="inline-block bg-[#b9877d] text-white px-7 py-3 rounded-full hover:bg-[#765149] transition"
          >
            Explore Collection →
          </NavLink>

        </div>

        <div className="flex-1">

          <img
            src="https://i.pinimg.com/736x/ab/96/61/ab96615c1829f8e630c47ee181e9c0da.jpg"
            alt="Beauty Products"
            className="w-full h-[400px] object-cover rounded-2xl"
          />

        </div>

      </section>


      {/* SECOND SECTION - BRAND INTRODUCTION */}

      <section className="py-20">

        <div className="bg-white rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-2 items-center shadow-sm border border-[#eee3da]">

          <div className="h-[350px] md:h-[470px]">

            <img
              src="https://i.pinimg.com/736x/86/82/7f/86827ffded1e263bfb0dc04046b8ac2d.jpg"
              alt="Beauty Collection"
              className="w-full h-full object-cover"
            />

          </div>

          <div className="p-8 md:p-14 text-center md:text-left">

            <p className="text-[#b9877d] tracking-[3px] text-xs">
              A LITTLE LUXURY
            </p>

            <h2 className="font-serif text-4xl md:text-5xl leading-tight mt-5">
              Made to Make <br />
              <span className="text-[#b9877d]">
                You Feel Special.
              </span>
            </h2>

            <p className="text-[#81766f] text-sm leading-7 mt-6">
              From everyday beauty essentials to timeless
              pieces that add a little sparkle, discover
              beautiful things that make every moment special.
            </p>

            <p className="text-[#81766f] text-sm leading-7 mt-3">
              Because you deserve a little luxury every day.
            </p>

            <NavLink
              to="/products"
              className="inline-block bg-[#b9877d] text-white px-7 py-3 rounded-full mt-7 hover:bg-[#765149] transition"
            >
              Discover More →
            </NavLink>

          </div>

        </div>

      </section>


      {/* THIRD SECTION - WHY CHOOSE US */}

      <section className="py-14">

        <div className="text-center mb-12">

          <p className="text-[#b9877d] tracking-[3px] text-xs">
            THE LITTLE THINGS MATTER
          </p>

          <h2 className="font-serif text-4xl mt-3">
            A Touch of Something Special
          </h2>

          <p className="text-[#81766f] text-sm mt-4">
            Everything you love, beautifully brought together.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">

          {/* FEATURE 1 */}

          <div className="bg-white rounded-2xl p-9 text-center border border-[#eee3da] hover:shadow-lg transition duration-300">

            <div className="text-4xl text-[#b9877d] mb-5">
              ✨
            </div>

            <h3 className="font-serif text-2xl text-[#332823]">
              Carefully Curated
            </h3>

            <p className="text-[#81766f] text-sm leading-7 mt-4">
              Beautifully selected products to add a
              little charm to your everyday life.
            </p>

          </div>


          {/* FEATURE 2 */}

          <div className="bg-white rounded-2xl p-9 text-center border border-[#eee3da] hover:shadow-lg transition duration-300">

            <div className="text-4xl text-[#b9877d] mb-5">
              ♡
            </div>

            <h3 className="font-serif text-2xl text-[#332823]">
              Beauty & Elegance
            </h3>

            <p className="text-[#81766f] text-sm leading-7 mt-4">
              Little details that bring out your
              natural beauty and personal style.
            </p>

          </div>


          {/* FEATURE 3 */}

          <div className="bg-white rounded-2xl p-9 text-center border border-[#eee3da] hover:shadow-lg transition duration-300">

            <div className="text-4xl text-[#b9877d] mb-5">
              🎀
            </div>

            <h3 className="font-serif text-2xl text-[#332823]">
              Made for You
            </h3>

            <p className="text-[#81766f] text-sm leading-7 mt-4">
              Find your favourites and celebrate
              your own unique kind of beauty.
            </p>

          </div>

        </div>

      </section>


      {/* BOTTOM BANNER */}

      <section className="bg-[#ead9c9] text-center py-16 px-5 mt-12 rounded-2xl">

        <h2 className="font-serif text-3xl md:text-4xl">
          Feel Beautiful. Be Yourself.
        </h2>

        <p className="text-[#81766f] text-sm my-5">
          A little beauty, a little sparkle,
          and a whole lot of confidence.
        </p>

        <NavLink
          to="/products"
          className="inline-block bg-[#b9877d] text-white px-7 py-3 rounded-full hover:bg-[#765149] transition"
        >
          Shop Now →
        </NavLink>

      </section>

    </div>
  );
}

export default Home; 