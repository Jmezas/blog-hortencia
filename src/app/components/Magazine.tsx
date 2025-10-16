'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Magazine() {
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = 13;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        nextPage();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        previousPage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage]);

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
      window.scrollTo(0, 0);
    }
  };

  const previousPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
      window.scrollTo(0, 0);
    }
  };

  const pages = [
    // Page 0 - Cover
    <div key="0" className="bg-gradient-to-br from-pink-600 to-rose-500 text-white text-center py-16 px-6 min-h-[500px] flex flex-col justify-center rounded-t-2xl">
      <h1 className="text-5xl md:text-6xl font-bold mb-6 drop-shadow-lg leading-tight">
        🎉 61 YEARS 🎉
      </h1>
      <div className="text-xl md:text-2xl italic my-3">Hortencia Pardo Mancebo School</div>
      <div className="text-xl md:text-2xl italic my-3">Chala, Caravelí - Peru</div>
      <div className="text-lg mt-8 border-t-2 border-white pt-4 max-w-md mx-auto">
        COMMEMORATIVE MAGAZINE<br/>1964 - 2025
      </div>
    </div>,

    // Page 1 - Anniversary Cake
    <div key="1" className="p-6 md:p-8">
      <h2 className="text-3xl md:text-4xl font-bold text-pink-600 mb-6 pb-3 border-b-4 border-rose-400">
        🎂 HAPPY ANNIVERSARY
      </h2>
      <div className="relative w-full h-64 md:h-96 rounded-xl overflow-hidden shadow-xl mb-4">
        <Image
          src="/images/cake.jpg"
          alt="Anniversary Cake"
          fill
          className="object-cover"
        />
      </div>
      <p className="text-center italic text-gray-600 text-sm mb-4">
        &quot;Happy Anniversary&quot; - 61 Years Celebration
      </p>
      <h3 className="text-2xl font-bold text-gray-800 my-4">&quot;61 YEARS OF EXCELLENCE&quot;</h3>
      <p className="text-base leading-relaxed text-gray-700 text-justify mb-4">
        Since 1964, the Hortencia Pardo Mancebo School has been a pillar of education in Chala, Caravelí.
        This beautiful cake celebrates six decades of dedication, academic excellence, and community service.
        Every student, teacher, and family member is part of this incredible legacy.
      </p>
      <div className="bg-gradient-to-r from-purple-500 to-purple-500 p-4 border-l-4 border-orange-500 rounded italic">
        ✨ Celebrating 61 years of transforming lives through education
      </div>
    </div>,

    // Page 2 - School Front
    <div key="2" className="p-6 md:p-8">
      <h2 className="text-3xl md:text-4xl font-bold text-pink-600 mb-6 pb-3 border-b-4 border-rose-400">
        🏫 OUR HOME
      </h2>
      <div className="relative w-full h-64 md:h-96 rounded-xl overflow-hidden shadow-xl mb-4">
        <Image
          src="/images/school1.jpg"
          alt="School Front"
          fill
          className="object-cover"
        />
      </div>
      <p className="text-center italic text-gray-600 text-sm mb-4">
        Hortencia Pardo Mancebo School - Main Entrance
      </p>
      <h3 className="text-2xl font-bold text-gray-800 my-4">&quot;WHERE DREAMS BEGIN&quot;</h3>
      <p className="text-base leading-relaxed text-gray-700 text-justify mb-4">
        The iconic entrance of our beloved school stands proud in Chala, Caravelí. Behind these walls,
        thousands of students have discovered their potential, formed lasting friendships, and prepared
        for successful futures. Our red and yellow colors represent passion for learning and the bright
        futures we help create.
      </p>
      <div className="bg-gradient-to-r from-purple-500 to-purple-500 p-4 border-l-4 border-orange-500 rounded italic">
        🏛️ A landmark of educational excellence in Caravelí since 1964
      </div>
    </div>,

    // Page 3 - School Building Complete
    <div key="3" className="p-6 md:p-8">
      <h2 className="text-3xl md:text-4xl font-bold text-pink-600 mb-6 pb-3 border-b-4 border-rose-400">
        🏢 OUR INSTITUTION
      </h2>
      <div className="relative w-full h-64 md:h-96 rounded-xl overflow-hidden shadow-xl mb-4">
        <Image
          src="/images/school2.jpg"
          alt="School Building"
          fill
          className="object-cover"
        />
      </div>
      <p className="text-center italic text-gray-600 text-sm mb-4">
        Complete view of Hortencia Pardo Mancebo School
      </p>
      <h3 className="text-2xl font-bold text-gray-800 my-4">&quot;BUILDING FUTURES&quot;</h3>
      <p className="text-base leading-relaxed text-gray-700 text-justify mb-4">
        Our modern facilities provide students with the best environment for learning and growth.
        From well-equipped classrooms to sports areas, every space is designed to foster academic
        excellence and personal development. This is where generations of Chalinos have built their
        foundations for success.
      </p>
      <div className="bg-gradient-to-r from-purple-500 to-purple-500 p-4 border-l-4 border-orange-500 rounded italic">
        📚 Modern infrastructure supporting 21st-century education
      </div>
    </div>,

    // Page 4 - Courtyard
    <div key="4" className="p-6 md:p-8">
      <h2 className="text-3xl md:text-4xl font-bold text-pink-600 mb-6 pb-3 border-b-4 border-rose-400">
        🏛️ SCHOOL COURTYARD
      </h2>
      <div className="relative w-full h-64 md:h-96 rounded-xl overflow-hidden shadow-xl mb-4">
        <Image
          src="/images/courtyard.jpg"
          alt="School Courtyard"
          fill
          className="object-cover"
        />
      </div>
      <p className="text-center italic text-gray-600 text-sm mb-4">
        Central courtyard where students gather and learn together
      </p>
      <h3 className="text-2xl font-bold text-gray-800 my-4">&quot;COMMUNITY SPACE&quot;</h3>
      <p className="text-base leading-relaxed text-gray-700 text-justify mb-4">
        The heart of our school where students come together for assemblies, celebrations, and daily
        activities. This open space has witnessed countless moments of joy, learning, and community
        building throughout our 61-year history.
      </p>
      <div className="bg-gradient-to-r from-purple-500 to-purple-500 p-4 border-l-4 border-orange-500 rounded italic">
        🌟 Where our school community comes alive every day
      </div>
    </div>,

    // Page 5 - Sports
    <div key="5" className="p-6 md:p-8">
      <h2 className="text-3xl md:text-4xl font-bold text-pink-600 mb-6 pb-3 border-b-4 border-rose-400">
        ⚽ ATHLETICS & SPORTS
      </h2>
      <div className="relative w-full h-64 md:h-96 rounded-xl overflow-hidden shadow-xl mb-4">
        <Image
          src="/images/sports.jpg"
          alt="Athletic Activities"
          fill
          className="object-cover"
        />
      </div>
      <p className="text-center italic text-gray-600 text-sm mb-4">
        Students competing in track and field events
      </p>
      <h3 className="text-2xl font-bold text-gray-800 my-4">&quot;CHAMPIONS IN THE MAKING&quot;</h3>
      <p className="text-base leading-relaxed text-gray-700 text-justify mb-4">
        Our sports program develops not only athletic skills but also character, teamwork, and
        perseverance. Whether running on the track or playing on the field, our students learn
        valuable life lessons that extend far beyond competition.
      </p>
      <div className="bg-gradient-to-r from-purple-500 to-purple-500 p-4 border-l-4 border-orange-500 rounded italic">
        🏃 Building strong bodies and stronger character through sports
      </div>
    </div>,

    // Page 6 - Graduates
    <div key="6" className="p-6 md:p-8">
      <h2 className="text-3xl md:text-4xl font-bold text-pink-600 mb-6 pb-3 border-b-4 border-rose-400">
        🎓 OUR GRADUATES
      </h2>
      <div className="relative w-full h-64 md:h-96 rounded-xl overflow-hidden shadow-xl mb-4">
        <Image
          src="/images/graduate.jpg"
          alt="Graduates"
          fill
          className="object-cover"
        />
      </div>
      <p className="text-center italic text-gray-600 text-sm mb-4">
        Proud graduates ready to conquer the world
      </p>
      <h3 className="text-2xl font-bold text-gray-800 my-4">&quot;FUTURE LEADERS&quot;</h3>
      <p className="text-base leading-relaxed text-gray-700 text-justify mb-4">
        Every graduation represents the culmination of years of hard work, dedication, and growth.
        Our graduates leave equipped with knowledge, values, and the confidence to succeed in any
        path they choose. They carry the Hortenciapardino spirit wherever they go.
      </p>
      <div className="bg-gradient-to-r from-purple-500 to-purple-500 p-4 border-l-4 border-orange-500 rounded italic">
        🌟 Preparing students to become leaders and positive change-makers
      </div>
    </div>,

    // Page 7 - Beach Art
    <div key="7" className="p-6 md:p-8">
      <h2 className="text-3xl md:text-4xl font-bold text-pink-600 mb-6 pb-3 border-b-4 border-rose-400">
        🐢 CREATIVE ARTS
      </h2>
      <div className="relative w-full h-64 md:h-96 rounded-xl overflow-hidden shadow-xl mb-4">
        <Image
          src="/images/turtle.jpg"
          alt="Sand Turtle Sculpture"
          fill
          className="object-cover"
        />
      </div>
      <p className="text-center italic text-gray-600 text-sm mb-4">
        Beautiful sand turtle sculpture created by our students
      </p>
      <h3 className="text-2xl font-bold text-gray-800 my-4">&quot;ARTISTIC EXPRESSION&quot;</h3>
      <p className="text-base leading-relaxed text-gray-700 text-justify mb-4">
        Art education allows students to express creativity and connect with their environment.
        This impressive sand sculpture demonstrates the talent and teamwork of our students,
        creating beauty from the natural materials of Chala&apos;s beaches.
      </p>
      <div className="bg-gradient-to-r from-purple-500 to-purple-500 p-4 border-l-4 border-orange-500 rounded italic">
        🎨 Fostering creativity and environmental awareness through art
      </div>
    </div>,

    // Page 8 - Traditional Dance
    <div key="8" className="p-6 md:p-8">
      <h2 className="text-3xl md:text-4xl font-bold text-pink-600 mb-6 pb-3 border-b-4 border-rose-400">
        💃 CULTURAL HERITAGE
      </h2>
      <div className="relative w-full h-64 md:h-96 rounded-xl overflow-hidden shadow-xl mb-4">
        <Image
          src="/images/dance.jpg"
          alt="Traditional Dances"
          fill
          className="object-cover"
        />
      </div>
      <p className="text-center italic text-gray-600 text-sm mb-4">
        Students performing traditional Peruvian dances
      </p>
      <h3 className="text-2xl font-bold text-gray-800 my-4">&quot;PRESERVING OUR ROOTS&quot;</h3>
      <p className="text-base leading-relaxed text-gray-700 text-justify mb-4">
        Traditional dance is an essential part of our cultural identity. Through colorful costumes
        and energetic performances, students learn about and celebrate Peru&apos;s rich cultural heritage,
        keeping ancestral traditions alive for future generations.
      </p>
      <div className="bg-gradient-to-r from-purple-500 to-purple-500 p-4 border-l-4 border-orange-500 rounded italic">
        🎭 Honoring our past while building our future
      </div>
    </div>,

    // Page 9 - Team Photo
    <div key="9" className="p-6 md:p-8">
      <h2 className="text-3xl md:text-4xl font-bold text-pink-600 mb-6 pb-3 border-b-4 border-rose-400">
        🤝 TEAMWORK & UNITY
      </h2>
      <div className="relative w-full h-64 md:h-96 rounded-xl overflow-hidden shadow-xl mb-4">
        <Image
          src="/images/team.jpg"
          alt="School Team"
          fill
          className="object-cover"
        />
      </div>
      <p className="text-center italic text-gray-600 text-sm mb-4">
        Students united in creating something amazing together
      </p>
      <h3 className="text-2xl font-bold text-gray-800 my-4">&quot;TOGETHER WE ACHIEVE&quot;</h3>
      <p className="text-base leading-relaxed text-gray-700 text-justify mb-4">
        This photo exemplifies the spirit of collaboration and unity that defines our school.
        Whether in the classroom, on the beach, or in competitions, our students learn that
        working together creates extraordinary results.
      </p>
      <div className="bg-gradient-to-r from-purple-500 to-purple-500 p-4 border-l-4 border-orange-500 rounded italic">
        👥 Building lifelong friendships and learning the power of teamwork
      </div>
    </div>,

    // Page 10 - Student Athletes
    <div key="10" className="p-6 md:p-8">
      <h2 className="text-3xl md:text-4xl font-bold text-pink-600 mb-6 pb-3 border-b-4 border-rose-400">
        ⚡ SCHOOL SPIRIT
      </h2>
      <div className="relative w-full h-64 md:h-96 rounded-xl overflow-hidden shadow-xl mb-4">
        <Image
          src="/images/students.jpg"
          alt="Students"
          fill
          className="object-cover"
        />
      </div>
      <p className="text-center italic text-gray-600 text-sm mb-4">
        Proud Hortenciapardino students representing our school
      </p>
      <h3 className="text-2xl font-bold text-gray-800 my-4">&quot;HORTENCIAPARDINO PRIDE&quot;</h3>
      <p className="text-base leading-relaxed text-gray-700 text-justify mb-4">
        Wearing our school colors with pride, these students embody the enthusiasm, joy, and
        dedication that characterize the Hortenciapardina family. Every student contributes to
        making our school a special place of learning and growth.
      </p>
      <div className="bg-gradient-to-r from-purple-500 to-purple-500 p-4 border-l-4 border-orange-500 rounded italic">
        💙 United by pride, driven by excellence
      </div>
    </div>,

    // Page 11 - Parents Championship
    <div key="11" className="p-6 md:p-8">
      <h2 className="text-3xl md:text-4xl font-bold text-pink-600 mb-6 pb-3 border-b-4 border-rose-400">
        👨‍👩‍👧‍👦 FAMILY INVOLVEMENT
      </h2>
      <div className="relative w-full h-64 md:h-96 rounded-xl overflow-hidden shadow-xl mb-4">
        <Image
          src="/images/parents.jpg"
          alt="Parents Championship"
          fill
          className="object-cover"
        />
      </div>
      <p className="text-center italic text-gray-600 text-sm mb-4">
        Parents&apos; Championship - Family participation in school activities
      </p>
      <h3 className="text-2xl font-bold text-gray-800 my-4">&quot;COMMUNITY TOGETHER&quot;</h3>
      <p className="text-base leading-relaxed text-gray-700 text-justify mb-4">
        Education is a partnership between school and family. Our Parents&apos; Championship events
        bring the community together, strengthening bonds and showing students that everyone
        supports their success and development.
      </p>
      <div className="bg-gradient-to-r from-purple-500 to-purple-500 p-4 border-l-4 border-orange-500 rounded italic">
        👪 Families and school working hand in hand for student success
      </div>
    </div>,

    // Page 12 - Civic Parade
    <div key="12" className="p-6 md:p-8">
      <h2 className="text-3xl md:text-4xl font-bold text-pink-600 mb-6 pb-3 border-b-4 border-rose-400">
        🇵🇪 CIVIC PRIDE
      </h2>
      <div className="relative w-full h-64 md:h-96 rounded-xl overflow-hidden shadow-xl mb-4">
        <Image
          src="/images/parade.jpg"
          alt="Civic Parade"
          fill
          className="object-cover"
        />
      </div>
      <p className="text-center italic text-gray-600 text-sm mb-4">
        Students marching with pride during civic celebrations
      </p>
      <h3 className="text-2xl font-bold text-gray-800 my-4">&quot;PATRIOTIC VALUES&quot;</h3>
      <p className="text-base leading-relaxed text-gray-700 text-justify mb-4">
        Civic parades teach students about patriotism, discipline, and community responsibility.
        Marching through the streets of Chala, our students demonstrate their commitment to
        Peruvian values and their role as future citizens.
      </p>
      <div className="bg-gradient-to-r from-purple-500 to-purple-500 p-4 border-l-4 border-orange-500 rounded italic">
        🇵🇪 Building proud Peruvian citizens committed to their country
      </div>
    </div>,

    // Page 13 - Back Cover
    <div key="13" className="bg-gray-800 text-white text-center py-16 px-6 min-h-[500px] flex flex-col justify-center rounded-b-2xl">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">Thank You for 61 Amazing Years!</h2>
      <h3 className="text-2xl my-5">Hortencia Pardo Mancebo School</h3>
      <p className="text-lg">Chala, Caravelí - Arequipa, Peru</p>
      <p className="text-lg my-5">Founded: September 1964</p>
      <div className="text-blue-300 text-lg my-4">
        #61YearsHPM<br/>
        #HortenciapardoPride<br/>
        #ChalaEducation<br/>
        #Caravelí<br/>
        #PeruvianEducation
      </div>
      <p className="mt-8 text-sm text-gray-400">
        © 2025 Special Commemorative Edition<br/>
        Celebrating Excellence in Education
      </p>
    </div>
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-purple-900 p-2 md:p-4">
      <div className="max-w-4xl mx-auto">
        {/* Instructions */}
        <div className="bg-white bg-opacity-95 p-4 md:p-6 rounded-xl mb-4 md:mb-6 text-center shadow-2xl">
          <h3 className="text-pink-600 font-bold text-lg md:text-xl mb-2">
            📖 61 Years Anniversary Magazine
          </h3>
          <p className="text-gray-700 text-sm md:text-base">
            Hortencia Pardo Mancebo School - Chala, Caravelí
          </p>
        </div>

        {/* Magazine Pages */}
        <div className="bg-white rounded-2xl shadow-2xl mb-20 overflow-hidden">
          <div className="transition-all duration-500 ease-in-out">
            {pages[currentPage]}
          </div>
        </div>

        {/* Controls */}
        <div className="fixed bottom-0 left-0 right-0 bg-white bg-opacity-98 p-4 flex justify-between items-center shadow-2xl z-50">
          <button
            onClick={previousPage}
            disabled={currentPage === 0}
            className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-6 py-3 rounded-full font-bold shadow-lg disabled:opacity-40 disabled:cursor-not-allowed hover:scale-95 transition-transform flex-1 mx-1 text-sm md:text-base"
          >
            ⬅️ PREV
          </button>
          <div className="bg-gradient-to-r from-pink-600 to-rose-500 text-white px-4 md:px-6 py-3 rounded-full font-bold shadow-lg min-w-[100px] text-center text-sm md:text-base">
            {currentPage + 1}/{totalPages + 1}
          </div>
          <button
            onClick={nextPage}
            disabled={currentPage === totalPages}
            className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-6 py-3 rounded-full font-bold shadow-lg disabled:opacity-40 disabled:cursor-not-allowed hover:scale-95 transition-transform flex-1 mx-1 text-sm md:text-base"
          >
            NEXT ➡️
          </button>
        </div>
      </div>
    </div>
  );
}
