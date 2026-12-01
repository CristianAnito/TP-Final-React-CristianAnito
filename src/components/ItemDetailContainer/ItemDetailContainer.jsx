import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import { ItemDetail } from "../ItemDetail/ItemDetail";
import { Loader } from "../Loader/Loader";
import { subscribeProductById } from "../../services/productsService";

export const ItemDetailContainer = () => {
  const { id } = useParams();
  const [itemDetail, setItemDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const unsubscribe = subscribeProductById(
      id,
      (item) => {
        setItemDetail(item);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [id]);

  if (loading) {
    return <Loader label="Cargando detalles del juego..." />;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  if (!itemDetail) {
    return <p>Juego no encontrado.</p>;
  }

  return (
    <section>
      <Helmet>
        <title>GameReact | {itemDetail.title}</title>
        <meta
          name="description"
          content={`Detalles y precio del juego ${itemDetail.title}.`}
        />
      </Helmet>

      <h1>Detalles del Juego</h1>
      <ItemDetail item={itemDetail} />
    </section>
  );
};
