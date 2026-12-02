
function Footer() {
  return (
    <footer className="footer">

      <div className="container">

        <h2>GrowBiz.</h2>

        <p>
          Helping businesses grow through smart digital solutions.
        </p>

        <p className="copyright">
          © {new Date().getFullYear()} GrowBiz.
          All rights reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;
