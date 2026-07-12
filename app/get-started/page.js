import WinWindow from "../../components/WinWindow";

export const metadata = {
  title: "Get Started — $Dog Capital Inc.",
};

export default function GetStartedPage() {
  return (
    <WinWindow
      icon="🚀"
      title="New Account Wizard — GetStarted.wiz"
      status={["Step 1 of 1", "Estimated time: 1 belly rub"]}
    >
      <h1 className="page-title">Get Started With $Dog Capital Inc.</h1>
      <p className="subtitle">
        Opening an account takes three steps: pick a service, call an
        associate, and hope for the best.
      </p>

      <div className="wizard">
        <div className="wizard-side">
          <div className="paw">🐾</div>
          New Account
          <br />
          Setup Wizard
          <hr className="win-hr" style={{ borderColor: "rgba(255,255,255,0.4)" }} />
          Welcome to $Dog Capital Inc. This wizard will help you select the
          right account. Please have a treat ready as a show of good faith.
        </div>
        <div className="wizard-main">
          <h2 className="section-title" style={{ marginTop: 0 }}>
            Step 1: Choose Your Account Type
          </h2>
          <div className="wizard-options">
            <label>
              <input type="radio" name="account" defaultChecked />
              <span>
                <b>Checking Account</b> — everyday spending, minimal drama.
              </span>
            </label>
            <label>
              <input type="radio" name="account" />
              <span>
                <b>Low Yield Savings Account</b> — grow your money at a rate
                best described as &ldquo;theoretical.&rdquo;
              </span>
            </label>
            <label>
              <input type="radio" name="account" />
              <span>
                <b>Leveraged Gambling Account</b> — borrow against your
                savings, bet it on the squirrel races. Ask for Lenny.
              </span>
            </label>
            <label>
              <input type="radio" name="account" />
              <span>
                <b>High Interest Credit Card</b> — buy now, howl later. APR
                disclosed on request, eventually.
              </span>
            </label>
            <label>
              <input type="radio" name="account" />
              <span>
                <b>$DOG Coin Dividend Account</b> — hold $Dog Capital Inc
                coin, receive real dividends via{" "}
                <a href="https://flap.sh" target="_blank" rel="noreferrer">
                  flap.sh
                </a>
                .
              </span>
            </label>
          </div>

          <hr className="win-hr" />

          <h2 className="section-title" style={{ marginTop: 0 }}>
            Step 2: Call An Associate
          </h2>
          <p className="lead">
            We do not currently support opening accounts over the internet,
            because Davis does not trust it. Please call the number below and
            ask for Billy, Daquon, Davis, Lenny, or Bob depending on the
            account type you selected above.
          </p>

          <div className="callout">
            <span className="phone-number">📞 1-800-676-7676</span>
            <br />
            <span style={{ fontSize: 11 }}>
              Hours: Monday–Friday, 9am until someone needs a walk. Hold
              music is one dog, barking, indefinitely.
            </span>
          </div>

          <h2 className="section-title" style={{ marginTop: 0 }}>
            Step 3: Bring A Treat
          </h2>
          <p className="lead">
            All new account approvals are finalized in person with a treat of
            your choosing. This is non-negotiable and, per Bob, also how the
            credit limit is calculated.
          </p>
        </div>
      </div>

      <div className="wizard-actions">
        <button type="button" className="win-button" disabled>
          &lt; Back
        </button>
        <a href="tel:18006767676" className="win-button primary">
          Call Now &gt;
        </a>
        <button type="button" className="win-button" disabled>
          Cancel
        </button>
      </div>
    </WinWindow>
  );
}
