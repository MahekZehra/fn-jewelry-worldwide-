import { useState } from "react";
import { FiArrowDown, FiArrowUp } from "react-icons/fi";

const OurStory = () => {
  const [isStoryOpen, setIsStoryOpen] = useState(false);

  return (
    <section
      className="
        relative
        overflow-hidden
        bg-[#FFF9F7]
        px-5
        py-20
        sm:px-8
        sm:py-24
        lg:px-16
        lg:py-32
      "
    >
      {/* =====================================================
          SOFT PASTEL BACKGROUND DETAILS
      ===================================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -left-32
          top-20
          h-80
          w-80
          rounded-full
          bg-[#F8DDE5]/40
          blur-3xl
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -right-32
          bottom-10
          h-96
          w-96
          rounded-full
          bg-[#EADCF5]/35
          blur-3xl
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-72
          w-72
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#F6E9D8]/25
          blur-3xl
        "
      />

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* =================================================
            TOP DECORATION
        ================================================= */}

        <div className="mb-6 flex items-center justify-center gap-3">

          <span className="h-px w-8 bg-[#C9A66B]/45 sm:w-12" />

          <span
            className="
              text-[10px]
              font-semibold
              uppercase
              tracking-[0.35em]
              text-[#A87585]
              sm:text-xs
            "
          >
            A Little About Us
          </span>

          <span className="h-px w-8 bg-[#C9A66B]/45 sm:w-12" />

        </div>

        {/* =================================================
            HEADING
        ================================================= */}

        <div className="mx-auto max-w-3xl text-center">

          <h2
            className="
              font-serif
              text-4xl
              leading-tight
              tracking-[-0.02em]
              text-[#3B2930]
              sm:text-5xl
              lg:text-6xl
            "
          >
            A Love Letter
            <span className="block italic text-[#B9788B]">
              to Every Woman.
            </span>
          </h2>

          <p
            className="
              mx-auto
              mt-6
              max-w-2xl
              text-sm
              leading-7
              text-[#6F5A61]
              sm:text-base
              sm:leading-8
            "
          >
            F&A Fashion & Jewellery Collection was founded in Dubai
            with a love for timeless fashion and elegant jewellery.
            Our collection is a celebration of individuality,
            femininity, tradition and modern elegance.
          </p>

        </div>

        {/* =================================================
            DECORATIVE DIVIDER
        ================================================= */}

        <div className="mx-auto mt-8 flex items-center justify-center gap-2">

          <span className="h-1 w-1 rounded-full bg-[#C9A66B]/70" />

          <span className="h-px w-16 bg-[#C9A66B]/35 sm:w-24" />

          <span className="text-sm text-[#C9A66B]/70">
            ✦
          </span>

          <span className="h-px w-16 bg-[#C9A66B]/35 sm:w-24" />

          <span className="h-1 w-1 rounded-full bg-[#C9A66B]/70" />

        </div>

        {/* =================================================
            READ OUR STORY BUTTON
        ================================================= */}

        <div className="mt-8 flex justify-center">

          <button
            type="button"
            onClick={() => setIsStoryOpen((previous) => !previous)}
            aria-expanded={isStoryOpen}
            className="
              group
              inline-flex
              items-center
              gap-3
              rounded-full
              border
              border-[#D9B9C1]
              bg-white/70
              px-7
              py-3.5
              text-sm
              font-semibold
              tracking-wide
              text-[#704E59]
              shadow-[0_8px_25px_rgba(128,82,96,0.08)]
              backdrop-blur-sm
              transition-all
              duration-300
              hover:-translate-y-0.5
              hover:border-[#B9788B]
              hover:bg-[#FBECEF]
              hover:shadow-[0_12px_30px_rgba(128,82,96,0.12)]
              active:translate-y-0
            "
          >

            <span>
              {isStoryOpen
                ? "Close Our Story"
                : "Read Our Story"}
            </span>

            {isStoryOpen ? (
              <FiArrowUp
                className="
                  text-base
                  transition-transform
                  duration-300
                  group-hover:-translate-y-0.5
                "
              />
            ) : (
              <FiArrowDown
                className="
                  text-base
                  transition-transform
                  duration-300
                  group-hover:translate-y-0.5
                "
              />
            )}

          </button>

        </div>

        {/* =================================================
            FULL STORY
        ================================================= */}

        <div
          className={`
            grid
            transition-all
            duration-700
            ease-in-out
            ${
              isStoryOpen
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }
          `}
        >

          <div className="overflow-hidden">

            <div
              className="
                mx-auto
                mt-10
                max-w-4xl
                rounded-[2rem]
                border
                border-[#E8D4D8]
                bg-white/65
                px-6
                py-8
                shadow-[0_15px_50px_rgba(91,60,70,0.07)]
                backdrop-blur-sm
                sm:px-10
                sm:py-10
                lg:px-14
                lg:py-12
              "
            >

              {/* =================================================
                  STORY INTRO
              ================================================= */}

              <div className="text-center">

                <p
                  className="
                    font-serif
                    text-2xl
                    italic
                    leading-relaxed
                    text-[#9D687A]
                    sm:text-3xl
                  "
                >
                  It began with a love for timeless fashion, elegant jewellery,
                  and the memories we carry in our hearts.
                </p>

              </div>

              {/* =================================================
                  STORY BODY
              ================================================= */}

              <div
                className="
                  mx-auto
                  mt-8
                  max-w-3xl
                  space-y-5
                  text-sm
                  leading-7
                  text-[#6F5A61]
                  sm:text-base
                  sm:leading-8
                "
              >

                {/* INTRODUCTION */}

                <p>
                  <span className="font-semibold text-[#704E59]">
                    F&A Fashion & Jewellery Collection
                  </span>{" "}
                  was founded in Dubai to bring timeless fashion and elegant
                  jewellery to women who love expressing their individuality.
                </p>

                {/* NAME MEANING */}

                <p>
                  <span className="font-semibold text-[#704E59]">
                    F&A stands for Fakhar & Amna.
                  </span>{" "}
                  My sister and I created this brand in loving memory of our
                  mother. Her love, strength, and grace inspire us,
                  and F&A is our way of keeping her close on this journey.
                </p>

                <p>
                  Her memory lives in everything we do and in the confidence
                  and joy we hope every woman feels wearing F&A.
                </p>

                {/* COLLECTION PHILOSOPHY */}

                <p>
                  Our collection brings traditional elegance together with
                  modern style, celebrating every woman in her own way.
                </p>

                <p>
                  From timeless details to modern statement pieces, we celebrate
                  every side of a woman — elegant, confident, romantic,
                  bold, and beautifully unique.
                </p>

                <p>
                  To us, jewellery is more than an accessory. It's a little
                  sparkle for special evenings, a touch of confidence,
                  or something beautiful that brightens an ordinary day.
                </p>

              </div>

              {/* =================================================
                  LOVE LETTER QUOTE
              ================================================= */}

              <div
                className="
                  my-9
                  rounded-[1.5rem]
                  bg-gradient-to-br
                  from-[#FBECEF]
                  via-[#FFF8F5]
                  to-[#F2EAF7]
                  px-6
                  py-8
                  text-center
                  sm:px-10
                "
              >

                <p
                  className="
                    font-serif
                    text-2xl
                    italic
                    leading-relaxed
                    text-[#704E59]
                    sm:text-3xl
                  "
                >
                  F&A is more than a collection.
                  <br />
                  It is our love letter to women,
                  <br />
                  and a tribute to the woman who inspired us.
                </p>

                <p
                  className="
                    mt-4
                    text-xs
                    uppercase
                    tracking-[0.25em]
                    text-[#A87585]
                  "
                >
                  Love • Strength • Grace
                </p>

              </div>

              {/* =================================================
                  STORY CONTINUATION
              ================================================= */}

              <div
                className="
                  mx-auto
                  max-w-3xl
                  space-y-5
                  text-sm
                  leading-7
                  text-[#6F5A61]
                  sm:text-base
                  sm:leading-8
                "
              >

                <p>
                  We celebrate her stories, her milestones, and all the
                  beautiful versions of herself.
                </p>

                <p>
                  Born in Dubai, F&A brings elegance, tradition, and modern
                  glamour together, one thoughtfully chosen piece at a time.
                </p>

                <p>
                  Every piece is chosen to help you feel special, confident,
                  and beautifully yourself.
                </p>

              </div>

              {/* =================================================
                  FINAL STATEMENT
              ================================================= */}

              <div className="mt-9 text-center">

                <div className="mx-auto mb-5 flex items-center justify-center gap-2">

                  <span className="h-px w-10 bg-[#C9A66B]/40" />

                  <span className="text-[#C9A66B]/70">
                    ✦
                  </span>

                  <span className="h-px w-10 bg-[#C9A66B]/40" />

                </div>

                <p
                  className="
                    font-serif
                    text-2xl
                    italic
                    leading-relaxed
                    text-[#3B2930]
                    sm:text-3xl
                  "
                >
                  Because every woman deserves a little
                  sparkle that feels like her.
                  <span className="ml-1">
                    ✨
                  </span>
                </p>

                <p
                  className="
                    mt-4
                    text-xs
                    uppercase
                    tracking-[0.25em]
                    text-[#A87585]
                  "
                >
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default OurStory;