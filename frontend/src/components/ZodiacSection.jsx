const zodiacSigns = [
  {
    id: 1,
    emoji: "♈",
    name: "Aries",
    date: "Mar 21 - Apr 19",
    description: "Today is a great day to take bold decisions and start something new."
  },
  {
    id: 2,
    emoji: "♉",
    name: "Taurus",
    date: "Apr 20 - May 20",
    description: "Focus on stability, finances, and strengthening relationships."
  },
  {
    id: 3,
    emoji: "♊",
    name: "Gemini",
    date: "May 21 - Jun 20",
    description: "Communication and networking will bring new opportunities."
  },
  {
    id: 4,
    emoji: "♋",
    name: "Cancer",
    date: "Jun 21 - Jul 22",
    description: "Trust your intuition and spend quality time with loved ones."
  },
  {
    id: 5,
    emoji: "♌",
    name: "Leo",
    date: "Jul 23 - Aug 22",
    description: "Your confidence will inspire others today."
  },
  {
    id: 6,
    emoji: "♍",
    name: "Virgo",
    date: "Aug 23 - Sep 22",
    description: "Stay organized and focus on your long-term goals."
  },
  {
    id: 7,
    emoji: "♎",
    name: "Libra",
    date: "Sep 23 - Oct 22",
    description: "Maintain balance in your personal and professional life."
  },
  {
    id: 8,
    emoji: "♏",
    name: "Scorpio",
    date: "Oct 23 - Nov 21",
    description: "Your determination will help you overcome challenges."
  },
  {
    id: 9,
    emoji: "♐",
    name: "Sagittarius",
    date: "Nov 22 - Dec 21",
    description: "Adventure and learning will open new possibilities."
  },
  {
    id: 10,
    emoji: "♑",
    name: "Capricorn",
    date: "Dec 22 - Jan 19",
    description: "Hard work and discipline will bring success."
  },
  {
    id: 11,
    emoji: "♒",
    name: "Aquarius",
    date: "Jan 20 - Feb 18",
    description: "Creative ideas will help you move ahead."
  },
  {
    id: 12,
    emoji: "♓",
    name: "Pisces",
    date: "Feb 19 - Mar 20",
    description: "Listen to your heart and trust your instincts."
  }
];

function ZodiacSection() {
  return (
    <section className="zodiac">
      <div className="container">
        <h2>♈ Explore Your Zodiac Sign</h2>

        <div className="zodiac-grid">
          {zodiacSigns.map((sign) => (
            <div className="zodiac-card" key={sign.id}>
              <span className="zodiac-icon">{sign.emoji}</span>

              <h3>{sign.name}</h3>

              <h5>{sign.date}</h5>

              <p>{sign.description}</p>

              <button>Read Horoscope</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ZodiacSection;