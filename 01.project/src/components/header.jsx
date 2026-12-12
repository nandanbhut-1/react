function Header() {

  return (
    <div className="navbar">
      <div className="navimg">
        <img src="https://www.bmw.in/content/dam/bmw/common/images/logo-icons/BMW/BMW_Grey-Colour_RGB.svg.asset.1756199978277.svg" alt="" />
      </div>
      <div className="navbtn">
         <ul>
        <li>all models</li>
        <li>electric</li>
        <li>
          <select>
            <option value="">a</option>
            <option value="">b</option>
            <option value="">c</option>
            <option value="">d</option>
          </select>
        </li>
        <li>
          <select>
          <option value="">a</option>
          <option value="">b</option>
          <option value="">c</option>
          <option value="">d</option>
        </select>
        </li>
      </ul>
      </div>
    </div>
  )
}

export default Header;

