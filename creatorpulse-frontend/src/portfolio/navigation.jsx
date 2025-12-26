function Navigation({ currentPage = 'portfolio', onNavigate = () => {} }) {
  const navItemClass = (page) =>
    `text-md font-medium cursor-pointer hover:text-black ${currentPage === page ? 'text-black' : 'text-gray-700'}`

  return (
    <nav className=" py-1 px-1">
      <div className="w-700px mx-auto bg-[#F9FF9F] flex items-center justify-between px-8 py-3 rounded-full border border-gray-200 shadow-sm">
        <div className="font-bold text-xl tracking-tight">
          CreatorPulse
        </div>

        <div className="flex items-center gap-8">
          <button type="button" className={navItemClass('portfolio')} onClick={() => onNavigate('portfolio')}>
            Portfolio
          </button>

          <div className="h-6 w-[2px] bg-black" />

          <button type="button" className={navItemClass('posts')} onClick={() => onNavigate('posts')}>
            Posts
          </button>

          <div className="h-6 w-[2px] bg-black" />

          <button type="button" className={navItemClass('work')} onClick={() => onNavigate('work')}>
            Work
          </button>
        </div>
        <div className="font-bold text-xl tracking-tight">
          UserName
        </div>
      </div>
    </nav>
  )
}
export default Navigation
