import React, { Component } from "react";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Person: {
        Name: "AHMED ABOUD",
        bio: "22 years old, aspiring full-stack developer with a passion for creating dynamic web applications.",
        imgSrc: "IMG_0927.jpeg",
        profession: "web developer",
      },
      shows: false,
    };
  }

  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  render() {
    const { Person, shows, interval } = this.state;

    return (
      <div className="app" >
        <h1>MY Profile</h1>
        <button onClick={this.toggleShow} >
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div className="main1">
            <img src={Person.imgSrc} alt="profile"/>
            <h2>{Person.Name}</h2>
            <p>{Person.bio}</p>
            <h3>Profession : {Person.profession}</h3>
          </div>
        )}
      </div>
    );
  }
}

export default App;

