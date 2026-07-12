import "./globals.css";
import DesktopIcons from "../components/DesktopIcons";
import Taskbar from "../components/Taskbar";

export const metadata = {
  title: "$Dog Capital Inc. — Financial Services You Can Trust(ish)",
  description:
    "$Dog Capital Inc: checking accounts, low yield savings, leveraged gambling accounts, and high interest credit cards. Powered by dogs and the $DOG Coin.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <DesktopIcons />
        {children}
        <p className="footer-note">
          $Dog Capital Inc. is not a real bank, is not FDIC insured, and is
          run entirely by dogs. Please do not send us your real money. Or do.
          We are not your financial advisor. Best viewed at 800×600.
        </p>
        <Taskbar />
      </body>
    </html>
  );
}
