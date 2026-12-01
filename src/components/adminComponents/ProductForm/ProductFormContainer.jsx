import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ProductFormUI } from "./ProductFormUI";
import { Loader } from "../../Loader/Loader";
import { validateProduct } from "../../../utils/validateProduct";
import { uploadImage } from "../../../services/uploadImage";
import {
  createProduct,
  getProductById,
  updateProduct,
} from "../../../services/productsService";
import "./ProductFormContainer.css";

const INITIAL_PRODUCT = {
  title: "",
  price: "",
  discountPercent: "0",
  genres: "",
  platforms: "",
  stock: "10",
  description: "",
  image: "",
};

const parseCommaList = (text) =>
  text
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

export const ProductFormContainer = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [loadingInitial, setLoadingInitial] = useState(isEdit);
  const [errors, setErrors] = useState({});
  const [file, setFile] = useState(null);
  const [product, setProduct] = useState(INITIAL_PRODUCT);

  useEffect(() => {
    if (!isEdit) return;

    let active = true;

    getProductById(id)
      .then((data) => {
        if (!active) return;
        if (!data) {
          setErrors({ general: "No se encontró el juego solicitado." });
          return;
        }
        setProduct({
          title: data.title ?? "",
          price: data.price ?? "",
          discountPercent: String(data.discountPercent ?? 0),
          genres: Array.isArray(data.genres) ? data.genres.join(", ") : "",
          platforms: Array.isArray(data.platforms)
            ? data.platforms.join(", ")
            : "",
          stock: String(data.stock ?? 0),
          description: data.description ?? "",
          image: data.image ?? "",
        });
      })
      .catch((err) => {
        if (active) setErrors({ general: err.message });
      })
      .finally(() => {
        if (active) setLoadingInitial(false);
      });

    return () => {
      active = false;
    };
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0] || null;
    setFile(selectedFile);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    const newErrors = validateProduct({ ...product, file }, { isEdit });
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setLoading(false);
      return;
    }

    try {
      const imageUrl = file ? await uploadImage(file) : product.image;

      const productData = {
        title: product.title.trim(),
        price: Number(product.price),
        discountPercent: Number(product.discountPercent || 0),
        genres: parseCommaList(product.genres),
        platforms: parseCommaList(product.platforms),
        stock: Number(product.stock || 0),
        description: product.description.trim(),
        image: imageUrl,
      };

      if (isEdit) {
        await updateProduct(id, productData);
        navigate("/admin/products", { replace: true });
      } else {
        const createdId = await createProduct(productData);
        setProduct(INITIAL_PRODUCT);
        setFile(null);
        navigate(`/admin/products/success/${createdId}`, { replace: true });
      }
    } catch (error) {
      setErrors({ general: error.message });
    } finally {
      setLoading(false);
    }
  };

  if (loadingInitial) {
    return <Loader label="Cargando datos del juego..." />;
  }

  return (
    <ProductFormUI
      product={product}
      errors={errors}
      loading={loading}
      isEdit={isEdit}
      onChange={handleChange}
      onFileChange={handleFileChange}
      onSubmit={handleSubmit}
    />
  );
};
