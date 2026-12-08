import { Component } from "react";

class LegacyBadge extends Component {
  constructor(props) {
    super(props);
    this.state = { campus: "Magallanes, Makati City" };
  }

  render() {
    return (
      <span className="label" title="Official student status">
        {this.props.text} | {this.state.campus}
      </span>
    );
  }
}

export default LegacyBadge;
