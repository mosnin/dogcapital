import WinWindow from "../components/WinWindow";

export default function HomePage() {
  return (
    <WinWindow
      icon="🐕"
      title="$Dog Capital Inc. — home.exe"
      menu={["File", "Edit", "Accounts", "Bones", "Help"]}
      status={["Ready", "Zoom: 100%", "Fleas: 0"]}
    >
      <h1 className="page-title">Welcome to $Dog Capital Inc.</h1>
      <p className="subtitle">
        &ldquo;Fetching Your Financial Future Since An Unverified Date&rdquo;
      </p>

      <div className="ticker-bar" aria-label="stock ticker">
        <span className="ticker-track">
          $DOG +420.69% &nbsp;|&nbsp; LEVERAGED GAMBLING ACCOUNTS NOW WITH 2X
          THE TREATS &nbsp;|&nbsp; ASK ABOUT OUR HIGH INTEREST CREDIT CARDS
          (INTEREST RATE: YES) &nbsp;|&nbsp; $DOG COIN DIVIDENDS PAID DAILY
          VIA FLAP.SH &nbsp;|&nbsp; THIS SITE BEST VIEWED IN 800×600
          &nbsp;|&nbsp; BILLY APPROVES THIS MESSAGE &nbsp;|&nbsp;
        </span>
      </div>

      <p className="lead">
        <b>$Dog Capital Inc.</b> is a full-service financial institution
        operated by a small, deeply committed team of dogs. We provide a wide
        array of financial services, none of which have been reviewed by a
        human regulator. Whether you&rsquo;re looking to stash some kibble,
        gamble against squirrels, or finance a truly unreasonable amount of
        rawhide, we&rsquo;ve got an account for that.{" "}
        <span className="blink-text">CLICK TO LEARN MORE!</span>
      </p>

      <h2 className="section-title">Our Services</h2>
      <div className="table-scroll">
      <table className="win-table">
        <thead>
          <tr>
            <th>Service</th>
            <th>What It Actually Does</th>
            <th>Good Boy Rating</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Checking Accounts</td>
            <td>
              Put money in, take money out, assuming Lenny hasn&rsquo;t
              buried the vault key in the yard again.
            </td>
            <td>🐾🐾🐾🐾</td>
          </tr>
          <tr>
            <td>Low Yield Savings Accounts</td>
            <td>
              Grows slower than a puppy learning long division. Technically
              still interest.
            </td>
            <td>🐾🐾</td>
          </tr>
          <tr>
            <td>Leveraged Gambling Accounts</td>
            <td>
              Borrow against your own savings to bet it all on the squirrel
              races. Lenny&rsquo;s personal favorite.
            </td>
            <td>🐾🐾🐾🐾🐾🐾</td>
          </tr>
          <tr>
            <td>High Interest Credit Cards</td>
            <td>
              Buy now, howl about it later. APR is a real number we will
              disclose eventually.
            </td>
            <td>🐾🐾🐾</td>
          </tr>
        </tbody>
      </table>
      </div>

      <div className="paper">
        <div className="paper-title">🪙 coin_prospectus.txt</div>
        <h2 className="section-title" style={{ marginTop: 0 }}>
          Powered by $DOG Coin
        </h2>
        <p className="lead">
          Every account at $Dog Capital Inc. runs on the{" "}
          <b>$Dog Capital Inc coin</b>, our proprietary institutional token.
          Unlike other dog coins that just sit there wagging their tails,
          ours pays <b>real dividends</b>, distributed automatically through{" "}
          <a href="https://flap.sh" target="_blank" rel="noreferrer">
            flap.sh
          </a>
          . Every deposit, gamble, and impulsive credit card swipe feeds the
          treasury, and the treasury feeds you. Probably. Terms, conditions,
          and squirrels apply.
        </p>
        <span className="badge-90s">NEW! Now With Blockchain!</span>
      </div>

      <div className="callout">
        Ready to open an account? Our associates are standing by, sitting by,
        or asleep in a sunbeam nearby.
        <br />
        <span className="phone-number">📞 1-800-676-7676</span>
        <br />
        <span style={{ fontSize: 11 }}>
          Hours: Monday–Friday, 9am until someone needs a walk.
        </span>
      </div>

      <hr className="win-hr" />
      <p style={{ fontSize: 11, textAlign: "center" }}>
        Use the Start menu or the desktop icons to explore About Us,
        Leadership, and Get Started.
      </p>
    </WinWindow>
  );
}
