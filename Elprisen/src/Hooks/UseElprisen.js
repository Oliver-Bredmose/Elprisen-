import { useState, useEffect } from "react";


export function useElpriser(dato) {
  const [priser, setPriser] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const nu = dato? new Date(dato) : new Date();
    const år = nu.getFullYear();
    const måned = String(nu.getMonth() + 1).padStart(2, "0");
    const dag = String(nu.getDate()).padStart(2, "0");


    const url = `https://www.elprisenligenu.dk/api/v1/prices/${år}/${måned}-${dag}_${"DK1"}.json`;

    fetch(url)
      .then(res => res.json())
      .then(data => {
        setPriser(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Kunne ikke hente elpriser");
        setLoading(false);
      });
  }, [dato]);

  return { priser, loading, error };
}