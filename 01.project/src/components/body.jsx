
import React from "react";

function Body() {


  return (
    <div className="main">
      <div className="sidebar">
        <div className="side-h">
          <h3>Categories</h3>
          <span>⌃</span>
        </div>

        <div className="categories">
          <button>🚘<br />SUV</button>
          <button>🚘<br />Sedan</button>
          <button>🚘<br />Coupé</button>
          <button>🚘<br />Convertible</button>
        </div>
        <hr />

        <div className="side-heading">
          <h3>Serie</h3>
          <span>⌃</span>
        </div>

        <div className="series">
          <button>X</button>
          <button>7</button>
          <button>5</button>
          <button>4</button>
          <button>3</button>
          <button>2</button>
        </div>
        <hr />

        <div className="side-h">
          <h3>Drivetrain variants</h3>
          <span>⌃</span>
        </div>

        <div className="fuel">
          <button>
            <span>♧</span>
            100% Electric
          </button>
          <button>
            <span>♧</span>
            Plug-in Hybrid
          </button>
          <button>
            <span>♧</span>
            Petrol
          </button>
          <button>
            <span>♧</span>
            Diesel
          </button>
        </div>
        <hr />
      </div>

      <div className="content">
        <h2>ϟ Full electric (3)</h2>
        <div className="cars">
          <div className="card">
            <span>SUV</span>
            <span className="new">New</span>
            <h1>iX1 LWB</h1>
            <p>Models</p>
            <img src="https://bmw.scene7.com/is/image/BMW/DI23_000189521:16to7?fmt=webp-alpha&wid=2560&fit=constrain%2C1" alt="" />
            <p className="electric">Electric</p>
          </div>

          <div className="card">
            <span>Sedan</span>
            <span className="new">New</span>
            <h1>i7</h1>
            <p>Models</p>
            <img src="https://bmw.scene7.com/is/image/BMW/DI23_000189521:16to7?fmt=webp-alpha&wid=2560&fit=constrain%2C1" alt="" />
            <p className="electric">Electric</p>
          </div>

          <div className="card">
            <span>Sedan</span>
            <h1>i5</h1>
            <p>M Model</p>
            <img src="https://bmw.scene7.com/is/image/BMW/DI23_000189521:16to7?fmt=webp-alpha&wid=2560&fit=constrain%2C1" alt="" />
            <p className="electric">Electric</p>
          </div>

        </div>

      </div>
      
    </div>
  );
}

export default Body;
