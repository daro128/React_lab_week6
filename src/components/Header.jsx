
import pnLogo from "../assets/pn-Logo.png";

const Header = () => {
  return (
    <div>
      <header id="header">
        <img src={pnLogo} alt="PN Logo" />
        <h1>Students results for (fake batch name)</h1>
      </header>
    </div>
  )
}

export default Header
