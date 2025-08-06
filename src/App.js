import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import { AddThoughtForm } from './components/AddThoughtForm';
import { Thought } from './components/Thought';
import { generateId, getNewExpirationTime } from './components/utilities';

export default function App() {
    const [thoughts, setThoughts] = useState([
        {
            id: generateId(),
            text: 'This is a place for your passing thoughts.',
            expiresAt: getNewExpirationTime(),
        },
        {
            id: generateId(),
            text: "They'll be removed after 15 seconds.",
            expiresAt: getNewExpirationTime(),
        },
    ]);

    function addThought(thought) {
        setThoughts((prev) => {
            const updatedThought = [...prev];

            if (updatedThought.length >= 5) {
                updatedThought.shift(); //remove the first (oldest) thought
            }
            //Add the new thought
            return [...updatedThought, thought]
        });
    }

    function removeThought(thoughtIdToRemove) {
        setThoughts(prevThoughts => prevThoughts.filter(
            (thought) => thought.id !== thoughtIdToRemove
        ));
    }

    useEffect(() => {
        if (thoughts.length === 0) return;
        const timeoutId = setTimeout(() => {
            removeThought(thoughts[0].id);
        }, 15000);
        return () => clearTimeout(timeoutId);
    }, [thoughts]);

    return (
        <div className="App">
            <header>
                <h1>Passing Thoughts</h1>
            </header>
            <main>
                <AddThoughtForm addThought={addThought} />
                <ul className="thoughts">
                    {[...thoughts].reverse().map((thought) => (
                        <Thought
                            key={thought.id}
                            thought={thought}
                            removeThought={removeThought} /> //pass the function as a prop
                    ))}
                </ul>
            </main>
        </div>
    );
}
