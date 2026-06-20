import Image from "next/image";

/* ================= TYPES ================= */
type TeamMember = {
  id: number;
  name: string;
  role: string;
  image: string;
  badge: string;
};

export default function TeamPage() {
  const teamMembers: TeamMember[] = [
    {
      id: 1,
       name: "Bisheshwar Prasad Srivastava",
      role: "Managing Director",
      image: "/images/team/Bisheshwar prasad Srivastava.jpeg",
      badge: "Board",
     
    },
    {
      id: 2,
       name: "Babita Srivastava",
      role: "Chairman",
      image: "/images/team/Babita Srivastava.jpeg",
      badge: "Board",
      
    },
    {
      id: 3,
       name: "Riteshwar Srivastava",
      role: "Chief Executive Officer",
      image: "/images/team/Riteshwar Srivastava.jpeg",
      badge: "Leadership",
    },
    {
      id: 4,
      name: "Sambhu singh",
      role: "Chief Security Officer",
      image: "/images/team/Sambhu Singh.jpeg",
      badge: "Leadership",
    },
    {
      id: 5,
      name: "Swatantra Kumar Singh",
      role: "Security Officer",
      image: "/images/team/Swatantra Kumar Singh.jpeg",
      badge: "Operations",
    },
  ];

  return (
    <main className="bg-white overflow-x-hidden">
      {/* ================= HERO ================= */}
      <section className="bg-gradient-to-br from-[#020617] to-[#0b1d3a] text-white py-16 sm:py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="uppercase tracking-widest text-blue-400 text-xs sm:text-sm">
            Leadership & Security Experts
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-5">
            Our Professional Team
          </h1>

          <p className="text-gray-300 max-w-3xl mx-auto text-sm sm:text-base leading-relaxed">
            Meet the experienced professionals behind Pran Security. Our team
            combines strong leadership, disciplined operations, and a
            client-first approach.
          </p>
        </div>
      </section>

      {/* ================= TEAM ================= */}
      <section className="py-16 sm:py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          {/* TOP ROW */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 justify-items-center">
            {teamMembers.slice(0, 3).map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>

          {/* BOTTOM ROW */}
          <div className="mt-12 sm:mt-16 flex flex-wrap justify-center gap-8 sm:gap-10 lg:gap-12">
            {teamMembers.slice(3).map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}


function TeamCard({ member }: { member: TeamMember }) {
  return (
    <div
      className="
        w-full
        max-w-[280px] sm:max-w-[300px] lg:max-w-[320px]
        bg-white
        border border-gray-200
        rounded-3xl
        p-6 sm:p-7 lg:p-8
        text-center
        transition-all duration-300
        hover:-translate-y-1 hover:shadow-xl
      "
    >
      
      <div className="w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36 mx-auto mb-5 rounded-full bg-gray-100 overflow-hidden">
        <Image
          src={member.image}
          alt={member.name}
          width={240}
          height={240}
          className="object-cover w-full h-full"
        />
      </div>

      {/* BADGE */}
      <span className="inline-block text-xs sm:text-sm font-semibold px-3 sm:px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 mb-4">
        {member.badge}
      </span>

      {/* NAME */}
      <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-gray-900">
        {member.name}
      </h3>

      {/* ROLE */}
      <p className="text-sm sm:text-base text-blue-700 font-medium mt-1">
        {member.role}
      </p>
    </div>
  );
}
