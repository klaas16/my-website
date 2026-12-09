import {Link} from "react-router-dom";

function Navbar(){
    return (
        <nav className="w-full text-sm text-snow/70">
            <div className="flex items-center justify-between max-w-7xl mx-auto px-6 py-6">
                <div className="font-heading text-xl text-snow">
                    <Link className="text-snow/70 hover:text-green transition-colors font-body hover:underline" to="/">Home</Link>
                </div>

                <div className="flex gap-4">
                    <Link className="text-snow/70 hover:text-green transition-colors font-body hover:underline" to="/about">About</Link>
                    <Link className="text-snow/70 hover:text-green transition-colors font-body hover:underline" to="/posts">Posts</Link>
                    <Link className="text-snow/70 hover:text-green transition-colors font-body hover:underline" to="/projects">Projects</Link>
                </div>
            </div>
        </nav>
    )
}

export default Navbar