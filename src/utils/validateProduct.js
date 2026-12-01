export const validateProduct = (product, { isEdit = false } = {}) => {
  const errors = {};

  if (!product.title?.trim()) {
    errors.title = "El título del juego es obligatorio";
  }

  const numericPrice = Number(product.price);
  if (!product.price || Number.isNaN(numericPrice) || numericPrice <= 0) {
    errors.price = "El precio debe ser mayor que 0";
  }

  const discount = Number(product.discountPercent || 0);
  if (Number.isNaN(discount) || discount < 0 || discount > 99) {
    errors.discountPercent = "El descuento debe estar entre 0 y 99";
  }

  if (!product.genres?.trim()) {
    errors.genres = "Ingresá al menos un género";
  }

  if (!product.platforms?.trim()) {
    errors.platforms = "Ingresá al menos una plataforma";
  }

  if (!product.description?.trim()) {
    errors.description = "La descripción es obligatoria";
  }

  if (!isEdit && !product.file) {
    errors.file = "Debes seleccionar una imagen";
  }

  return errors;
};
