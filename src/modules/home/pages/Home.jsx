const Home = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        React + Vite Template
      </h1>
      <p className="text-gray-600 text-lg mb-8">
        Start building your app by editing{' '}
        <code className="bg-gray-100 px-2 py-1 rounded text-sm">
          src/modules/home/pages/Home.jsx
        </code>
      </p>
      <div className="flex gap-4">
        <a
          href="https://react.dev"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          React Docs
        </a>
        <a
          href="https://vitejs.dev"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
        >
          Vite Docs
        </a>
      </div>
    </main>
  )
}

export default Home
