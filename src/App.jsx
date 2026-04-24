function App() {
	return (
		<main className="min-h-screen bg-slate-100 px-6 py-10 text-slate-900">
			<div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-5xl items-center justify-center">
				<section className="w-full max-w-2xl overflow-hidden rounded-[28px] border border-sky-100 bg-white/90 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur sm:p-10">
					<div className="mb-6 inline-flex rounded-full border border-sky-200 bg-sky-50 px-4 py-1 text-xs font-bold uppercase tracking-[0.24em] text-sky-700">
						Cronjob Dashboard
					</div>
					<h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
						Project is ready to run
					</h1>
					<p className="mt-5 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
						The temporary bootstrap now uses only Tailwind CSS utilities and keeps the
						project running without the missing local store or i18n wiring.
					</p>
				</section>
			</div>
		</main>
	)
}

export default App
