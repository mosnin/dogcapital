import WinWindow from "../../components/WinWindow";

export const metadata = {
  title: "About Us — $Dog Capital Inc.",
};

export default function AboutPage() {
  return (
    <WinWindow
      icon="📄"
      title="AboutUs.txt — Notepad"
      menu={["File", "Edit", "Search", "Help"]}
      status={["Ln 1, Col 1", "100%", "Windows (CRLF)"]}
    >
      <h1 className="page-title">About $Dog Capital Inc.</h1>
      <p className="subtitle">Corporate history, mission, and legally required disclaimers.</p>

      <div className="paper">
        <div className="paper-title">📝 our_story.txt</div>
        <p className="lead">
          $Dog Capital Inc. was founded in a backyard, under a tree, by a
          Golden Retriever named Billy who had just watched a financial news
          program and understood roughly 40% of it. Convinced that banking
          was &ldquo;just burying bones, but with numbers,&rdquo; Billy
          recruited four other dogs and a hamster named Gary, and $Dog
          Capital Inc. was born.
        </p>
        <p className="lead">
          What began as a single water bowl full of loose change has grown
          into a sprawling, multi-species financial institution offering
          checking accounts, low yield savings accounts, leveraged gambling
          accounts, and high interest credit cards. We have not yet been
          audited. We are looking forward to it, mostly out of curiosity.
        </p>
      </div>

      <h2 className="section-title">Our Mission Statement</h2>
      <div className="paper">
        <p className="lead" style={{ fontStyle: "italic" }}>
          &ldquo;To sniff out the best deals in the industry and bury them
          somewhere we will definitely, definitely find again later. To treat
          every customer like family, and every dollar like a tennis ball:
          worth chasing, occasionally lost under the couch, ultimately
          replaceable.&rdquo;
        </p>
      </div>

      <h2 className="section-title">Core Values</h2>
      <div className="table-scroll">
      <table className="win-table">
        <thead>
          <tr>
            <th>Value</th>
            <th>What It Means At $Dog Capital Inc.</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Loyalty</td>
            <td>We will never leave your account. We may, however, forget where we put it.</td>
          </tr>
          <tr>
            <td>Transparency</td>
            <td>All fees are disclosed somewhere. Possibly buried.</td>
          </tr>
          <tr>
            <td>Enthusiasm</td>
            <td>Every transaction is met with genuine, full-body tail wagging.</td>
          </tr>
          <tr>
            <td>Risk Tolerance</td>
            <td>Extremely high. See: Leveraged Gambling Accounts.</td>
          </tr>
        </tbody>
      </table>
      </div>

      <h2 className="section-title">$DOG Coin &amp; The Treasury</h2>
      <div className="paper">
        <p className="lead">
          Our balance sheet is denominated primarily in $Dog Capital Inc
          coin, a real digital asset that pays real dividends through{" "}
          <a href="https://flap.sh" target="_blank" rel="noreferrer">
            flap.sh
          </a>
          . The treasury is managed by a rotating committee of whichever dog
          is awake. Historical performance is not indicative of future
          napping schedules.
        </p>
      </div>

      <div className="callout">
        Have questions about our history, our mission, or why a hamster is on
        the compliance team?
        <br />
        <span className="phone-number">📞 1-800-676-7676</span>
      </div>
    </WinWindow>
  );
}
