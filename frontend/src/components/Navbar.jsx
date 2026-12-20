import { Headset } from 'lucide-react';

function Navbar() {
    return (
        <header className="navbar">
            <div className="navbar-brand">
                <div className="brand-icon">
                    <Headset size={26} />
                </div>

                <div>
                    <h1>CloudDesk</h1>
                    <p>IT Support Management</p>
                </div>
            </div>

            <span className="navbar-label">
                Support Dashboard
            </span>
        </header>
    );
}

export default Navbar;