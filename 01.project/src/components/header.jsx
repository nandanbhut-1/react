function Header() {

  return (
    <div className="navbar">
      <div className="navbtn">
     
        <img src="https://www.bmw.in/content/dam/bmw/common/images/logo-icons/BMW/BMW_Grey-Colour_RGB.svg.asset.1756199978277.svg" alt="" />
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
      <div className="navbtn2">
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css" />
        <ul>
          <li><i className="fa-regular fa-circle-user"></i></li>
          <li><i className="fa-solid fa-cart-shopping"></i></li>
          <li><i className="fa-solid fa-heart"></i></li>
          <li><i className="fa-solid fa-location-dot"></i></li>
        </ul>
      </div>
    </div>
  )
}

export default Header;

