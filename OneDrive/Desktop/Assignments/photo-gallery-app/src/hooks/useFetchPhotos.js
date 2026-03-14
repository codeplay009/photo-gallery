import { useEffect, useState } from 'react'

function useFetchPhotos() {
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadPhotos = async () => {
      try {
        const response = await fetch('https://picsum.photos/v2/list?limit=30')

        if (!response.ok) {
          throw new Error('Photos not fetched')
        }

        const data = await response.json()
        setPhotos(data)
      } catch (fetchError) {
        setError(fetchError)
      } finally {
        setLoading(false)
      }
    }

    loadPhotos()
  }, [])

  return { photos, loading, error }
}

export default useFetchPhotos
