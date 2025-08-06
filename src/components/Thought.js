import React, { useEffect } from 'react';

export function Thought(props) {
    const { thought, removeThought } = props;

    return (
        <li className="Thought">
            <button
                aria-label="Remove thought"
                className="remove-button"
                onClick={() => removeThought(thought.id)}
            >
                &times;
            </button>
            <div className="text">{thought.text}</div>
        </li>
    );
}
