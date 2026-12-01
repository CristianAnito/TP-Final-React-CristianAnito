import { Link } from "react-router-dom";

export const ProductFormUI = ({
  product,
  errors,
  loading,
  isEdit,
  onChange,
  onFileChange,
  onSubmit,
}) => {
  return (
    <section>
      <form className="product-form" onSubmit={onSubmit}>
        <div className="product-form-header">
          <h2>{isEdit ? "Editar videojuego" : "Agregar nuevo videojuego"}</h2>
          <Link className="btn btn-secondary" to="/admin/dashboard">
            Volver al panel
          </Link>
        </div>

        <div>
          <label htmlFor="title">Título:</label>
          <input
            id="title"
            type="text"
            name="title"
            placeholder="Ej: Elden Ring Nightreign"
            value={product.title}
            onChange={onChange}
          />
          {errors.title && <p className="error">{errors.title}</p>}
        </div>

        <div className="form-row">
          <div>
            <label htmlFor="price">Precio (USD):</label>
            <input
              id="price"
              type="number"
              name="price"
              step="0.01"
              min="0"
              value={product.price}
              onChange={onChange}
            />
            {errors.price && <p className="error">{errors.price}</p>}
          </div>

          <div>
            <label htmlFor="discountPercent">Descuento (%):</label>
            <input
              id="discountPercent"
              type="number"
              name="discountPercent"
              min="0"
              max="99"
              value={product.discountPercent}
              onChange={onChange}
            />
            {errors.discountPercent && (
              <p className="error">{errors.discountPercent}</p>
            )}
          </div>

          <div>
            <label htmlFor="stock">Stock:</label>
            <input
              id="stock"
              type="number"
              name="stock"
              min="0"
              value={product.stock}
              onChange={onChange}
            />
          </div>
        </div>

        <div>
          <label htmlFor="genres">Géneros (separados por coma):</label>
          <input
            id="genres"
            type="text"
            name="genres"
            placeholder="Ej: Acción, RPG, Cooperativo"
            value={product.genres}
            onChange={onChange}
          />
          {errors.genres && <p className="error">{errors.genres}</p>}
        </div>

        <div>
          <label htmlFor="platforms">Plataformas (separadas por coma):</label>
          <input
            id="platforms"
            type="text"
            name="platforms"
            placeholder="Ej: PC, PS5, Xbox Series X|S"
            value={product.platforms}
            onChange={onChange}
          />
          {errors.platforms && <p className="error">{errors.platforms}</p>}
        </div>

        <div>
          <label htmlFor="description">Descripción:</label>
          <textarea
            id="description"
            name="description"
            value={product.description}
            onChange={onChange}
          />
          {errors.description && <p className="error">{errors.description}</p>}
        </div>

        <div>
          <label htmlFor="image">
            {isEdit ? "Nueva imagen (opcional):" : "Imagen:"}
          </label>
          <input
            id="image"
            type="file"
            accept="image/*"
            onChange={onFileChange}
          />
          {isEdit && product.image && (
            <img src={product.image} alt={product.title} />
          )}
          {errors.file && <p className="error">{errors.file}</p>}
        </div>

        <div className="product-form-actions">
          <button className="btn bg-primary" type="submit" disabled={loading}>
            {loading
              ? "Guardando..."
              : isEdit
                ? "Guardar cambios"
                : "Guardar juego"}
          </button>

          {isEdit && (
            <Link className="btn btn-secondary" to="/admin/products">
              Cancelar
            </Link>
          )}
        </div>

        {errors.general && <p className="error">{errors.general}</p>}
      </form>
    </section>
  );
};
