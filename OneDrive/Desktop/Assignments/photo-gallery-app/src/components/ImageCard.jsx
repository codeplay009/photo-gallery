function ImageCard({ photo, isFavorite, onToggleFavorite }) {
  return (
    <div className='w-80 overflow-hidden rounded-xl bg-white shadow-lg'>
      <img
        className='h-52 w-full object-cover'
        src={photo.download_url}
        alt={photo.author}
      />

      <div className='flex items-center justify-between gap-3 p-4'>
        <h2 className='text-lg font-semibold text-gray-900'>{photo.author}</h2>
        <button
          type='button'
          onClick={() => onToggleFavorite(photo)}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          className={`text-2xl leading-none transition ${
            isFavorite
              ? 'text-red-600'
              : 'text-gray-400 hover:text-red-500'
          }`}
        >
          {isFavorite ? <span>&#9829;</span> : <span>&#9825;</span>}
        </button>
      </div>
    </div>
  )
}

export default ImageCard
