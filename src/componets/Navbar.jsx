export default function Navbar() {

    const navLinks = [
        
        { title: "Overview", path: "/" },
        { title: "Jobs", path: "/jobs" },
        { title: "Applications", path: "/applications" },
        { title: "Settings", path: "/settings" },
      
    ];
    const navbar = navLinks.map((n) => {
        return (<a  key ={n.title}
        href={n.path} >
            {n.title}
        </a>
        );
    });

    return (
        <nav className="w-full bg-white">
            <div className="max-w-7xl mx-auto px-10">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <span className="text-2xl font-extrabold tracking-tight text-slate-900">
                        wellfound<span className="text-rose-500">:</span>
                    </span>

                    {/* links */}
                    <div className="flex items-center gap-10">
                        {navbar}
                    </div>


                    {/* /* Links
                    <div className="flex items-center gap-10">
                        <a href="#overview" className="text-[15px] text-slate-800">Overview</a>
                        <a href="#jobs" className="text-[15px] text-slate-800">Jobs</a>
                        <a href="#featured" className="text-[15px] text-slate-800">Featured</a>
                        <a href="#remote" className="text-[15px] text-slate-800">Remote</a>
                        <a href="#companies" className="text-[15px] text-slate-800">For companies</a>

                    </div> }*/ }

                    {/* Actions */}
                    <div className="flex items-center gap-3">
                        <a
                            href="#login"
                            className="text-[15px] font-medium text-slate-900 border border-slate-300 rounded-full px-5 py-2"
                        >
                            Log In
                        </a>
                        <a
                            href="#signup"
                            className="text-[15px] font-medium bg-slate-900 text-white rounded-full px-5 py-2"
                        >
                            Sign Up
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
}