import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      person: {
        fullName: "John Doe",
        bio: "Développeur React",
        imgSrc: "https://via.placeholder.com/150",
        profession: "Software Engineer",
      },
      show: false,
      time: 0,
    };

    this.interval = null;
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prev) => ({
        time: prev.time + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow = () => {
    this.setState((prev) => ({
      show: !prev.show,
    }));
  };

  render() {
    const { person, show, time } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>Profil utilisateur</h1>

        <button onClick={this.toggleShow}>
          {show ? "Cacher" : "Afficher"}
        </button>

        {show && (
          <div>
            <img src={person.imgSrc} alt="profile" />
            <h2>{person.fullName}</h2>
            <p>{person.bio}</p>
            <h4>{person.profession}</h4>
          </div>
        )}

        <p>Temps depuis montage : {time} secondes</p>
      </div>
    );
  }
}

export default App;