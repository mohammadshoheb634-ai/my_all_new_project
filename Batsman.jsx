import { useState } from "react";

export default function Batsman() {
    const [rans, setRans] = useState(0);
    const [sixes, setSixes] = useState(0);

    const handleSingles = () => {
        const updateRans = rans + 1;
        setRans(updateRans);
    }

    const handleSix = () => {
        const updateRans = rans + 6;
        const updateSixes = sixes + 1;
        setSixes(updateSixes)
        setRans(updateRans);
    }

    return (
        <div>
            <h3>Player: Bangla Batsman</h3>
            <p><small>Six: {sixes}</small></p>
            {
                rans > 50 && <p>You score: 50</p>
            }
            <h1>Score: {rans}</h1>
            <button onClick={handleSingles}>singles</button>
            <button>four</button>
            <button onClick={handleSix}>six</button>
        </div>
    );
}