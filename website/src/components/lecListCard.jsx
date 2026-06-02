import React, { Component } from 'react';
import groupIcon from '../images/schedule.png'
import Button from '@material-ui/core/Button';
import "../css/lecListCard.css"

class LecListCard extends Component {
    state = {  }

    handleClick = () => {
        if (this.props.lectID) {
            localStorage.setItem("lid", this.props.lectID);
        }
        window.location.href = "/admintimetable";
    };

    render() {
        return (
            <button type="button" className="llc-outer llc-card" onClick={this.handleClick} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, font: 'inherit' }}>
                <div className="llc-avatar">
                    <img className="llc-image" alt="" src={groupIcon} />
                </div>
                <Button className="llc-para" disableFocusRipple={true} style={{ backgroundColor: 'transparent', width: 200 }}>{this.props.groupName}</Button>
                <span className="llc-password-note" title="Stored encrypted; set when creating lecturer">Password: —</span>
            </button>
        );
    }
}
 
export default LecListCard;