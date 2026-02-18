'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
    BarChart,
    BookOpen,
    CheckCircle2,
    Clock,
    TrendingUp,
    Award,
    ChevronRight,
    Trophy
} from 'lucide-react';

import Link from 'next/link';

const stats = [
    { label: 'Lessons Done', value: '12', icon: BookOpen, color: 'text-orange-500', bg: 'bg-orange-50' },
    { label: 'Quiz Score', value: '88%', icon: Award, color: 'text-amber-500', bg: 'bg-amber-50' },
    { label: 'Study Time', value: '4.5h', icon: Clock, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Streak', value: '5 Days', icon: TrendingUp, color: 'text-green-500', bg: 'bg-green-50' },
];

const recentLessons = [
    { id: 1, title: 'Greetings in Jakarta', progress: 100, category: 'Basic', href: '/lessons/1' },
    { id: 2, title: 'Ordering Nasi Goreng', progress: 65, category: 'Practical', href: '/lessons/2' },
    { id: 3, title: 'Transport & Gojek', progress: 20, category: 'Essentials', href: '/lessons/3' },
];

const intermediateTrack = [
    { id: 4, title: 'Grammar: Sentence Structure', progress: 0, category: 'Academic', href: '/lessons/4' },
    { id: 5, title: 'Affix Mastery: Prefix "Me-"', progress: 0, category: 'Technical', href: '/lessons/5' },
    { id: 6, title: 'Social Nuance: Formal vs Gaul', progress: 0, category: 'Social', href: '/lessons/6' },
];

export default function Dashboard() {
    return (
        <div className="min-h-screen bg-white/50 bg-batik pt-28 pb-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto backdrop-blur-[1px]">
                <header className="mb-10 bg-white p-10 rounded-[3rem] border border-red-50 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
                        <Trophy className="h-32 w-32 text-red-600" />
                    </div>
                    <div className="relative z-10">
                        <h1 className="text-4xl font-black text-gray-900 tracking-tight">Selamat Datang Kembali, Kevin!👋</h1>
                        <p className="text-xl text-gray-600 mt-2 font-medium">Teruslah semangat, perjalananmu tinggal sedikit lagi!</p>
                    </div>
                </header>

                {/* Stats Grid with Cultural Colors */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white/90 backdrop-blur-sm p-6 rounded-[2rem] shadow-sm border border-red-50 flex items-center gap-4 group hover:border-red-200 transition-all"
                        >
                            <div className={`${stat.bg} p-4 rounded-2xl group-hover:scale-110 transition-transform`}>
                                <stat.icon className={`h-6 w-6 ${stat.color}`} />
                            </div>
                            <div>
                                <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">{stat.label}</p>
                                <p className="text-2xl font-black text-gray-900">{stat.value}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content Area */}
                    <div className="lg:col-span-2 space-y-8">
                        <section className="bg-white/95 rounded-[3rem] p-10 shadow-sm border border-red-50 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-8 opacity-5">
                                <BookOpen className="h-24 w-24 text-red-600" />
                            </div>
                            <div className="flex justify-between items-center mb-8 relative z-10">
                                <div>
                                    <h2 className="text-2xl font-black text-gray-900">Rekomendasi Pelajaran</h2>
                                    <p className="text-gray-500 font-medium mt-1">Lanjutkan belajarmu hari ini.</p>
                                </div>
                                <Link href="/lessons" className="text-red-600 text-sm font-black flex items-center hover:gap-2 transition-all">
                                    Lihat Semua <ChevronRight className="h-4 w-4" />
                                </Link>
                            </div>

                            <div className="space-y-4 relative z-10">
                                {recentLessons.map((lesson) => (
                                    <Link
                                        key={lesson.id}
                                        href={lesson.href}
                                        className="group block p-6 border-2 border-gray-50 rounded-3xl hover:border-red-100 hover:bg-red-50/20 transition-all cursor-pointer"
                                    >
                                        <div className="flex justify-between items-center mb-4">
                                            <div className="flex items-center gap-4">
                                                <div className="h-12 w-12 rounded-2xl bg-gray-100 flex items-center justify-center text-2xl group-hover:bg-red-100 transition-colors">
                                                    {lesson.category === 'Basic' ? '🌸' : lesson.category === 'Practical' ? '🍛' : '🏍️'}
                                                </div>
                                                <div>
                                                    <span className="text-[9px] font-black uppercase tracking-widest text-red-600 bg-red-50 px-3 py-1 rounded-full mb-2 inline-block">
                                                        {lesson.category}
                                                    </span>
                                                    <h3 className="font-bold text-gray-900 text-lg group-hover:text-red-700 transition-colors">{lesson.title}</h3>
                                                </div>
                                            </div>
                                            {lesson.progress === 100 ? (
                                                <CheckCircle2 className="h-6 w-6 text-green-500" />
                                            ) : (
                                                <span className="text-sm font-black text-red-600">{lesson.progress}%</span>
                                            )}
                                        </div>
                                        <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden shadow-inner">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${lesson.progress}%` }}
                                                className="bg-gradient-to-r from-red-600 to-red-400 h-full rounded-full"
                                            />
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </section>

                        {/* Intermediate Track Section with Batik Accent */}
                        <section className="bg-white/95 rounded-[3rem] p-10 shadow-sm border border-red-50 relative overflow-hidden">
                            <div className="absolute inset-0 bg-batik opacity-[0.03] pointer-events-none" />
                            <div className="flex justify-between items-center mb-8 relative z-10">
                                <div>
                                    <h2 className="text-2xl font-black text-gray-900">Jalur Belajar Intensif</h2>
                                    <p className="text-gray-500 font-medium mt-1">Kuasai dasar linguistik Indonesia.</p>
                                </div>
                                <div className="bg-red-600 text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter shadow-lg shadow-red-200">
                                    Modul Baru
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10">
                                {intermediateTrack.map((lesson) => (
                                    <Link
                                        key={lesson.id}
                                        href={lesson.href}
                                        className="group block p-8 border-2 border-gray-50 rounded-[2.5rem] hover:border-red-200 hover:bg-white hover:shadow-xl hover:shadow-red-50 transition-all cursor-pointer relative overflow-hidden"
                                    >
                                        <div className="relative z-10">
                                            <span className="text-[9px] font-black uppercase tracking-widest text-red-400 mb-3 block">
                                                Modul {lesson.id} • {lesson.category}
                                            </span>
                                            <h3 className="text-xl font-black text-gray-900 group-hover:text-red-600 transition-colors leading-tight">{lesson.title}</h3>
                                        </div>
                                        <div className="absolute -bottom-4 -right-4 opacity-10 group-hover:scale-125 group-hover:opacity-20 transition-all">
                                            <TrendingUp className="h-24 w-24 text-red-600" />
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Sidebar / Extra Info */}
                    <div className="space-y-8">
                        <section className="bg-gradient-to-br from-red-700 to-red-600 rounded-[3rem] p-10 text-white shadow-2xl shadow-red-100 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-batik opacity-10 group-hover:scale-110 transition-transform duration-700" />
                            <Award className="h-12 w-12 mb-6 opacity-40 text-white relative z-10" />
                            <h2 className="text-2xl font-black mb-3 relative z-10 leading-tight">Tantangan Akhir Pekan</h2>
                            <p className="text-red-50 text-base mb-8 relative z-10 font-medium leading-relaxed">Selesaikan modulu "Transport & Gojek" dan dapatkan lencana eksklusif.</p>
                            <Link href="/quiz" className="block text-center w-full bg-white text-red-600 py-4 rounded-2xl font-black hover:bg-red-50 transition-all relative z-10 shadow-xl shadow-black/10">
                                Mulai Sekarang
                            </Link>
                        </section>

                        <section className="bg-amber-50 rounded-[3rem] p-10 border border-amber-100 relative overflow-hidden">
                            <div className="text-4xl mb-4">🍯</div>
                            <h4 className="text-xl font-black text-amber-900 mb-2">Tip Hari Ini</h4>
                            <p className="text-amber-800/80 font-medium">Jangan lupa gunakan kata <b>"Sama-sama"</b> setelah seseorang mengucapkan <b>"Terima kasih"</b>. Ini adalah kunci keramahan Indonesia.</p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}
