import { useEffect, useState } from "react";
import { Alert, Button, Form, InputGroup, Spinner } from "react-bootstrap";
import { Helmet } from "react-helmet";
import { FaSearch } from "react-icons/fa";
import { useSearch } from "../../context/SearchContext";
import {
  getMoreProducts,
  subscribeInitialProducts,
} from "../../services/productsService";
import { ItemList } from "../ItemList/ItemList";
import { Loader } from "../Loader/Loader";
import "./ItemListContainer.css";

const PRODUCTOS_POR_PAGINA = 6;

export const ItemListContainer = () => {
  const [initialGames, setInitialGames] = useState([]);
  const [initialLastVisible, setInitialLastVisible] = useState(null);
  const [extraGames, setExtraGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [lastVisible, setLastVisible] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState(null);
  const { busqueda, setBusqueda } = useSearch();

  useEffect(() => {
    const unsubscribe = subscribeInitialProducts(
      PRODUCTOS_POR_PAGINA,
      ({ products, lastVisible: lastDoc, hasMore: more }) => {
        setInitialGames(products);
        setInitialLastVisible(lastDoc);
        setLastVisible(lastDoc);
        setHasMore(more);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleLoadMore = async () => {
    if (!hasMore || loadingMore || !lastVisible) return;

    setLoadingMore(true);
    try {
      const {
        products,
        lastVisible: nextLastDoc,
        hasMore: more,
      } = await getMoreProducts(lastVisible, PRODUCTOS_POR_PAGINA);

      setExtraGames((prev) => [...prev, ...products]);
      setLastVisible(nextLastDoc);
      setHasMore(more);
    } catch (err) {
      console.error("Error al cargar más juegos:", err);
    } finally {
      setLoadingMore(false);
    }
  };

  const handleShowLess = () => {
    setExtraGames([]);
    setLastVisible(initialLastVisible);
    setHasMore(initialGames.length === PRODUCTOS_POR_PAGINA);
    window.scrollTo(0, 0);
  };

  if (loading) {
    return <Loader label="Cargando juegos..." />;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  const games = [...initialGames, ...extraGames];
  const filteredGames = games.filter((game) =>
    game.title?.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <section>
      <Helmet>
        <title>GameReact | Tienda de Videojuegos</title>
        <meta
          name="description"
          content="Explorá el catálogo de videojuegos disponibles en GameReact."
        />
      </Helmet>

      <h1>Juegos Disponibles</h1>

      <div className="search-bar">
        <InputGroup>
          <InputGroup.Text className="search-icon-box" aria-hidden="true">
            <FaSearch />
          </InputGroup.Text>
          <Form.Control
            type="text"
            className="search-input"
            placeholder="Buscar videojuegos por título..."
            aria-label="Buscar videojuegos por título"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </InputGroup>
      </div>

      <ItemList games={filteredGames} />

      <div className="d-flex justify-content-center align-items-center gap-2 mt-4 flex-wrap">
        {extraGames.length > 0 && (
          <Button variant="secondary" onClick={handleShowLess}>
            Ver menos
          </Button>
        )}

        {hasMore ? (
          <Button
            variant="info"
            onClick={handleLoadMore}
            disabled={loadingMore}
          >
            {loadingMore ? (
              <Spinner as="span" animation="border" size="sm" />
            ) : (
              "Cargar más"
            )}
          </Button>
        ) : (
          games.length > PRODUCTOS_POR_PAGINA && (
            <Alert variant="dark" className="m-0">
              No hay más juegos para mostrar.
            </Alert>
          )
        )}
      </div>
    </section>
  );
};
