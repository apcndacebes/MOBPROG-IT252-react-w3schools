import React, { Component } from "react";

class LegacyBadge extends Component {
  render() {
    return <span className="legacy-badge">{this.props.label}</span>;
  }
}

export default LegacyBadge;
