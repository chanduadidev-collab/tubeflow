export default function TubeFlowApp() {
  const videos = [
    {
      id: 1,
      title: 'PUBG Mobile 4 Finger Claw Highlights',
      channel: 'Chandu Gaming',
      views: '1.2M views',
      time: '2 days ago',
      thumbnail: 'https://images.unsplash.com/photo-1542751110-97427bbecf20?q=80&w=1200&auto=format&fit=crop'
    },
    {
      id: 2,
      title: 'GT650 Chrome Edition Cinematic Ride',
      channel: 'Moto Rider',
      views: '890K views',
      time: '5 days ago',
      thumbnail: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1200&auto=format&fit=crop'
    },
    {
      id: 3,
      title: 'Best Streaming Setup for Mobile Gamers',
      channel: 'Tech Zone',
      views: '540K views',
      time: '1 week ago',
      thumbnail: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop'
    },
    {
      id: 4,
      title: 'How Pro Players Control Recoil',
      channel: 'Esports Master',
      views: '2.4M views',
      time: '3 weeks ago',
      thumbnail: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?q=80&w=1200&auto=format&fit=crop'
    }
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navbar */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 sticky top-0 bg-black z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-red-600 flex items-center justify-center font-bold text-xl">
            ▶
          </div>
          <h1 className="text-2xl font-bold tracking-wide">TubeFlow</h1>
        </div>

        <div className="flex-1 max-w-2xl mx-8">
          <div className="flex items-center bg-zinc-900 rounded-full overflow-hidden border border-zinc-700">
            <input
              type="text"
              placeholder="Search videos..."
              className="w-full bg-transparent px-5 py-3 outline-none text-white"
            />
            <button className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 transition">
              🔍
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="bg-zinc-900 hover:bg-zinc-800 px-4 py-2 rounded-xl transition">
            Upload
          </button>
          <div className="w-11 h-11 rounded-full bg-gradient-to-r from-red-500 to-orange-500 flex items-center justify-center font-bold">
            C
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 border-r border-zinc-800 hidden md:block min-h-screen p-4">
          <nav className="space-y-2">
            {[
              'Home',
              'Trending',
              'Gaming',
              'Music',
              'Live',
              'Subscriptions',
              'Library',
              'History'
            ].map((item) => (
              <button
                key={item}
                className="w-full text-left px-4 py-3 rounded-xl hover:bg-zinc-900 transition"
              >
                {item}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {/* Hero Banner */}
          <div className="rounded-3xl overflow-hidden relative h-72 mb-8">
            <img
              src="https://images.unsplash.com/photo-1511882150382-421056c89033?q=80&w=1400&auto=format&fit=crop"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/20 flex flex-col justify-center px-10">
              <h2 className="text-5xl font-extrabold mb-4 max-w-2xl">
                Watch Unlimited Videos Without Ads
              </h2>
              <p className="text-zinc-300 text-lg max-w-xl mb-6">
                Smooth streaming, gaming videos, music, tutorials and live content.
              </p>
              <button className="bg-red-600 hover:bg-red-500 px-6 py-3 rounded-2xl w-fit font-semibold transition">
                Start Watching
              </button>
            </div>
          </div>

          {/* Categories */}
          <div className="flex gap-3 overflow-x-auto mb-8 pb-2">
            {[
              'All',
              'Gaming',
              'PUBG',
              'Streaming',
              'Motorcycles',
              'Music',
              'Coding',
              'Esports',
              'Technology'
            ].map((tag) => (
              <button
                key={tag}
                className="px-5 py-2 rounded-full bg-zinc-900 hover:bg-zinc-800 whitespace-nowrap"
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Video Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
            {videos.map((video) => (
              <div
                key={video.id}
                className="group cursor-pointer"
              >
                <div className="overflow-hidden rounded-3xl bg-zinc-900">
                  <img
                    src={video.thumbnail}
                    className="w-full h-56 object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>

                <div className="flex gap-3 mt-4">
                  <div className="w-12 h-12 rounded-full bg-zinc-700 flex items-center justify-center font-bold">
                    {video.channel.charAt(0)}
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg leading-snug group-hover:text-red-400 transition">
                      {video.title}
                    </h3>
                    <p className="text-zinc-400 text-sm mt-1">{video.channel}</p>
                    <p className="text-zinc-500 text-sm">
                      {video.views} • {video.time}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}
