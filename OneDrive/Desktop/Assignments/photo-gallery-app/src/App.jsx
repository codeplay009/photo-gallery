import { useCallback, useEffect, useMemo, useReducer } from 'react'

import ImageCard from './components/ImageCard'
import useFetchPhotos from "../src/hooks/useFetchPhotos"

const FAVORITES_STORAGE_KEY = 'photo-gallery-favorites'

//filtering logic:
const filterPhotosByAuthor = (photos, searchTerm) => {
  const normalizedSearch = searchTerm.trim().toLowerCase()

  if (!normalizedSearch) {
    return photos
  }

  return photos.filter((photo) =>
    photo.author.toLowerCase().includes(normalizedSearch)
  )
}

//initial state:
const initialState = {
  photos: [],// all the photos data as object storage in list
  favorites: [], //list favourite photo
  searchTerm: '', //searching text
}

//Reading favourites list from local-storage ans intializing the state:
const initializeState = () => {
  try {
    const savedFavorites = localStorage.getItem(FAVORITES_STORAGE_KEY)

    //if no image in local-storage,then :
    if (!savedFavorites) {
      return initialState
    }

    //if there is some favourites,then:
    return {
      ...initialState,
      favorites: JSON.parse(savedFavorites),
    }
  } catch (error) {
    console.error('Could not read favorites from storage', error)
    return initialState
  }
}

//reducing on actions:
function galleryReducer(state, action) { //3
  switch (action.type) {
    //runs on the fetched photo arrive from api:
    case 'SET_PHOTOS': {
      return {
        ...state,
        photos: action.payload,
      }
    } //3
    //runs for search based photos rendering:
    case 'SET_SEARCH_TERM': {
      return {
        ...state,
        searchTerm: action.payload,
      }
    } //5 : on searching event

    case 'TOGGLE_FAVORITE': {
      //search for pre-exiting in favs:
      const alreadyFavorite = state.favorites.some(
        (favorite) => favorite.id === action.payload.id
      )

      return {
        ...state,
        favorites: alreadyFavorite
          ? state.favorites.filter(
              (favorite) => favorite.id !== action.payload.id
            )
          : [...state.favorites, action.payload],
      }
    }

    default:
      return state
  }
}

function App() {
  const [state, dispatch] = useReducer(galleryReducer, initialState, initializeState)
  const { photos, loading, error } = useFetchPhotos() //1

  //it restrict the filetering function logic to states for "photo" and "searchTerm"
  const filteredPhotos = useMemo(() => {
    return filterPhotosByAuthor(state.photos, state.searchTerm)
  }, [state.photos, state.searchTerm])

  // handling change in the search field
  const handleSearchChange = useCallback((event) => {
    dispatch({
      type: 'SET_SEARCH_TERM',
      payload: event.target.value,
    })
  }, []) //4:on searching event

  //effect on change of 'photos' array than is just after fetching the photos..
  useEffect(() => {
    if (photos.length > 0) {
      dispatch({ type: 'SET_PHOTOS', payload: photos })
    }
  }, [photos]) //2

  //effect on change of favourites list 
  useEffect(() => {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(state.favorites))
  }, [state.favorites])

  return (
    <>
      <div className='main min-h-screen bg-gray-700 p-4'>
        <h1 className='mb-2 text-3xl font-bold text-white'>Photo Gallery</h1>
        {loading && (
          <div className='mb-4 flex items-center gap-3 text-white'>
            <div className='h-6 w-6 animate-spin rounded-full border-4 border-white/30 border-t-white' />
            <p>Loading photos...</p>
          </div>
        )}
        {error && <p className='mb-4 text-red-300'>Could not load photos.</p>}
        <div className='mb-4'>
          <input
            type='text'
            value={state.searchTerm}
            onChange={handleSearchChange}
            placeholder='Search by author name'
            className='w-full max-w-md rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 outline-none'
            disabled={loading}
          />
        </div>
        <p className='mb-6 text-white'>
          Favorites: {state.favorites.length > 0
            ? state.favorites.map((photo) => photo.author).join(', ')
            : 'No favorites selected yet'}
        </p>

        <div className='grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4'>
          {filteredPhotos.map((photo) => (
            <ImageCard
              key={photo.id}
              photo={photo}
              isFavorite={state.favorites.some((favorite) => favorite.id === photo.id)}
              onToggleFavorite={(photo) =>
                dispatch({ type: 'TOGGLE_FAVORITE', payload: photo })
              }
            />
          ))}
        </div>
      </div>
    </>
  )
}

export default App
