// The line at the bottom of every page.
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>
          <strong>This is a practice site for learning only. It is not professional advice.</strong>{" "}
          Always check the standard itself and talk to your adviser before you act.
        </p>
        <p>
          Facts are taken from the{" "}
          <a href="https://www.ifrs.org/" target="_blank" rel="noopener noreferrer">
            IFRS Foundation
          </a>{" "}
          website. This site is not connected to the IFRS Foundation.
        </p>
      </div>
    </footer>
  );
}
