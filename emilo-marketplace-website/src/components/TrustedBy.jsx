export const TrustedBy = () => {
  const logos = [
    'eMILO', 'eMILO', 'eMILO', 'eMILO', 'eMILO', 'eMILO', 'eMILO', 'eMILO'
  ];

  return (
    <section className="py-10 bg-white border-y border-gray-100 overflow-hidden">
      <div className="flex relative">
        <div className="flex space-x-16 animate-marquee whitespace-nowrap min-w-full hover:[animation-play-state:paused]">
          {logos.concat(logos).map((logo, idx) => (
            <div key={idx} className="flex items-center justify-center min-w-[150px]">
              <span className="text-2xl font-bold text-gray-300 font-sans tracking-tighter uppercase">{logo}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
