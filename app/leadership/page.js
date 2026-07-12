import Image from "next/image";
import WinWindow from "../../components/WinWindow";

export const metadata = {
  title: "Leadership — $Dog Capital Inc.",
};

const STAFF = [
  {
    name: "Billy",
    role: "Chief Executive Officer",
    photo: "/staff/billy.jpg",
    bio: "Founder and CEO. Billy has watched every episode of a financial news program at least twice and considers himself self-taught. Sets company strategy from a sunbeam near the window. Holds an honorary degree from the University of Fetch.",
  },
  {
    name: "Daquon",
    role: "Vice President",
    photo: "/staff/daquon.png",
    bio: "Daquon handles whatever Billy doesn't feel like doing, wears a very small suit with great confidence, and has never once been seen without it. Widely regarded as the most professionally dressed dog in the building.",
  },
  {
    name: "Davis",
    role: "Executive of Checking & Savings Accounts",
    photo: "/staff/davis.jpg",
    bio: "Davis oversees checking and low yield savings accounts with the calm patience of a dog who has genuinely made peace with 0.01% APY. Keeps the vault key on his collar. Usually.",
  },
  {
    name: "Lenny",
    role: "Executive of Gambling Accounts",
    photo: "/staff/lenny.jpg",
    bio: "Lenny personally underwrites every leveraged gambling account, mostly by vibes. He has never lost a bet he can remember losing. Also frequently misplaces the vault key.",
  },
  {
    name: "Bob",
    role: "Executive of Credit Cards",
    photo: "/staff/bob.jpg",
    bio: "Bob sets APRs the old-fashioned way: by picking a number that feels right. Deeply proud of the rewards program, which currently consists of one (1) reward.",
  },
];

export default function LeadershipPage() {
  return (
    <WinWindow
      icon="🐕"
      title="Leadership.exe — Team Explorer"
      menu={["File", "View", "Org Chart", "Help"]}
      status={[`${STAFF.length} objects`, "5 good boys", "0 bad boys"]}
    >
      <h1 className="page-title">Meet Our Leadership</h1>
      <p className="subtitle">
        The dogs (and one hamster, not pictured) steering $Dog Capital Inc.
      </p>

      <div className="staff-grid">
        {STAFF.map((person) => (
          <div className="staff-card" key={person.name}>
            <div className="photo-frame">
              <Image
                src={person.photo}
                alt={`${person.name}, ${person.role}`}
                width={320}
                height={320}
                style={{ width: "100%", height: "160px", objectFit: "cover", objectPosition: "top center" }}
              />
            </div>
            <div className="staff-name">{person.name}</div>
            <div className="staff-role">{person.role}</div>
            <div className="staff-bio">{person.bio}</div>
          </div>
        ))}
      </div>

      <h2 className="section-title">Compliance Department</h2>
      <div className="paper">
        <p className="lead">
          Our entire compliance department is a single hamster named Gary,
          who is doing his absolute best. Gary is not pictured above because
          he is very fast and photographs poorly. All regulatory filings are
          reviewed by Gary before being run around a wheel for luck.
        </p>
      </div>

      <div className="callout">
        Want to speak with one of our associates directly?
        <br />
        <span className="phone-number">📞 1-800-676-7676</span>
      </div>
    </WinWindow>
  );
}
