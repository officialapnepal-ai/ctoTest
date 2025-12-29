import { Head, Link } from '@inertiajs/react';
import { useState, useEffect } from 'react';

export default function Welcome({ auth }) {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <Head title="Gumpa - Tibetan Monastery" />
            <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white overflow-x-hidden">
                <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/90 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
                    <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/50">
                                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5zm0 18.5c-4.15-1.26-7-5.42-7-9.5V8.3l7-3.11v15.31z"/>
                                </svg>
                            </div>
                            <span className="text-2xl font-light tracking-wider">གུམ་པ</span>
                        </div>
                        
                        <div className="flex items-center space-x-6">
                            {auth.user ? (
                                <Link
                                    href={route('dashboard')}
                                    className="px-5 py-2 rounded-full border border-amber-400/30 hover:bg-amber-400/10 transition-all duration-300"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href={route('login')}
                                        className="text-gray-300 hover:text-amber-400 transition-colors duration-300"
                                    >
                                        Login
                                    </Link>
                                    <Link
                                        href={route('register')}
                                        className="px-5 py-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-600 hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300"
                                    >
                                        Register
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </nav>

                <section className="relative min-h-screen flex items-center justify-center px-6">
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute top-20 left-10 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
                        <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
                    </div>

                    <div className="relative z-10 max-w-6xl mx-auto text-center">
                        <div className="mb-8 inline-block">
                            <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-amber-400 via-orange-500 to-red-600 flex items-center justify-center shadow-2xl shadow-orange-500/50 animate-float">
                                <svg className="w-20 h-20 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
                                </svg>
                            </div>
                        </div>

                        <h1 className="text-6xl md:text-8xl font-light mb-6 tracking-wider bg-gradient-to-r from-amber-200 via-orange-300 to-amber-200 bg-clip-text text-transparent">
                            GUMPA
                        </h1>
                        
                        <p className="text-3xl md:text-4xl font-light text-gray-300 mb-4 tracking-wide">
                            Tibetan Monastery
                        </p>
                        
                        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed">
                            A sacred space where ancient wisdom meets the future. 
                            Experience tranquility and enlightenment in the digital age.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <button className="px-8 py-4 rounded-full bg-gradient-to-r from-amber-400 to-orange-600 hover:shadow-2xl hover:shadow-orange-500/50 transition-all duration-300 font-medium">
                                Begin Your Journey
                            </button>
                            <button className="px-8 py-4 rounded-full border border-amber-400/30 hover:bg-amber-400/10 transition-all duration-300 font-light">
                                Learn More
                            </button>
                        </div>
                    </div>

                    <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
                        <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
                        </svg>
                    </div>
                </section>

                <section className="relative py-32 px-6">
                    <div className="max-w-7xl mx-auto">
                        <h2 className="text-4xl md:text-5xl font-light text-center mb-20 bg-gradient-to-r from-amber-200 to-orange-300 bg-clip-text text-transparent">
                            Sacred Practices
                        </h2>

                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="group relative p-8 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-amber-400/50 transition-all duration-500 hover:shadow-2xl hover:shadow-amber-500/10">
                                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-amber-400/5 to-orange-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <div className="relative">
                                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400/20 to-orange-600/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                        <svg className="w-8 h-8 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
                                        </svg>
                                    </div>
                                    <h3 className="text-2xl font-light mb-4 text-white">Meditation</h3>
                                    <p className="text-gray-400 leading-relaxed">
                                        Deep contemplation and mindfulness practices to achieve inner peace and clarity of mind.
                                    </p>
                                </div>
                            </div>

                            <div className="group relative p-8 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-amber-400/50 transition-all duration-500 hover:shadow-2xl hover:shadow-amber-500/10">
                                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-amber-400/5 to-orange-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <div className="relative">
                                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400/20 to-orange-600/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                        <svg className="w-8 h-8 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                                        </svg>
                                    </div>
                                    <h3 className="text-2xl font-light mb-4 text-white">Teachings</h3>
                                    <p className="text-gray-400 leading-relaxed">
                                        Ancient wisdom passed down through generations, guiding seekers on the path to enlightenment.
                                    </p>
                                </div>
                            </div>

                            <div className="group relative p-8 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-amber-400/50 transition-all duration-500 hover:shadow-2xl hover:shadow-amber-500/10">
                                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-amber-400/5 to-orange-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <div className="relative">
                                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400/20 to-orange-600/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                        <svg className="w-8 h-8 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                                        </svg>
                                    </div>
                                    <h3 className="text-2xl font-light mb-4 text-white">Community</h3>
                                    <p className="text-gray-400 leading-relaxed">
                                        A harmonious sangha where practitioners support each other on their spiritual journey.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="relative py-32 px-6 bg-gradient-to-b from-slate-950 to-slate-900">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="mb-12">
                            <div className="inline-block p-4 rounded-full bg-gradient-to-br from-amber-400/10 to-orange-600/10 mb-8">
                                <svg className="w-12 h-12 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
                                </svg>
                            </div>
                        </div>
                        
                        <h2 className="text-4xl md:text-5xl font-light mb-8 bg-gradient-to-r from-amber-200 to-orange-300 bg-clip-text text-transparent">
                            "In the stillness of the mind, wisdom awakens"
                        </h2>
                        
                        <p className="text-xl text-gray-400 font-light">
                            - Ancient Tibetan Proverb
                        </p>
                    </div>
                </section>

                <footer className="relative py-16 px-6 border-t border-slate-800">
                    <div className="max-w-7xl mx-auto">
                        <div className="grid md:grid-cols-3 gap-12 mb-12">
                            <div>
                                <h3 className="text-lg font-light mb-4 text-amber-400">About Gumpa</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    A digital sanctuary preserving Tibetan Buddhist traditions while embracing modern technology.
                                </p>
                            </div>
                            <div>
                                <h3 className="text-lg font-light mb-4 text-amber-400">Connect</h3>
                                <ul className="space-y-2 text-gray-400 text-sm">
                                    <li><a href="#" className="hover:text-amber-400 transition-colors">Meditation Sessions</a></li>
                                    <li><a href="#" className="hover:text-amber-400 transition-colors">Online Teachings</a></li>
                                    <li><a href="#" className="hover:text-amber-400 transition-colors">Events Calendar</a></li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="text-lg font-light mb-4 text-amber-400">Visit</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    High Himalayan Region<br />
                                    Where Earth Meets Sky<br />
                                    Open to all seekers
                                </p>
                            </div>
                        </div>
                        
                        <div className="text-center pt-8 border-t border-slate-800">
                            <p className="text-gray-500 text-sm">
                                © 2024 Gumpa. May all beings find peace.
                            </p>
                        </div>
                    </div>
                </footer>

                <style dangerouslySetInnerHTML={{
                    __html: `
                        @keyframes float {
                            0%, 100% { transform: translateY(0px); }
                            50% { transform: translateY(-20px); }
                        }
                        .animate-float {
                            animation: float 3s ease-in-out infinite;
                        }
                    `
                }} />
            </div>
        </>
    );
}
