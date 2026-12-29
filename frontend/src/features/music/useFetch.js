import { useEffect, useState } from 'react'

// key badalne par dobara load hota hai
export default function useFetch(load, key) {
  const [result, setResult] = useState({ key: null, data: null, error: null })

  useEffect(() => {
    let active = true
    load()
      .then((data) => active && setResult({ key, data, error: null }))
      .catch((error) => active && setResult({ key, data: null, error: error.message }))
    return () => {
      active = false
    }
    // load har render par naya function hota hai, is liye sirf key dependency hai
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  const loading = result.key !== key
  return {
    data: loading ? null : result.data,
    error: loading ? null : result.error,
    loading,
  }
}
