import React from 'react';
import './ThemeSwitch.css';

const ThemeSwitch = ({ checked, onChange }) => {
    return (
        <div className="theme-switch-wrapper">
            <label className="switch">
                <input
                    type="checkbox"
                    className="chk"
                    checked={checked}
                    onChange={onChange}
                />
                <span className="slider" />
            </label>
        </div>
    );
}

export default ThemeSwitch;
