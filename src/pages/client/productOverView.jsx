import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "../../components/loader";
import ImageSlider from "../../components/imageSlider";
import { addToCart, getCart } from "../../utils/cart";
import toast from "react-hot-toast";

export default function ProductOverViewPage() {
    const params = useParams();
    const [product, setProduct] = useState(null);
    const navigate = useNavigate();
    const [status, setStatus] = useState("loading"); // loading, success, error

    useEffect(() => {
        if (status === "loading") {
            axios
                .get(import.meta.env.VITE_BACKEND_URL + `/api/products/${params.productId}`)
                .then((res) => {
                    setProduct(res.data);
                    setStatus("success");
                })
                .catch((error) => {
                    setStatus("error");
                    console.error("Error fetching product:", error);
                });
        }
    }, [status]);

    return (
        <div className="w-full h-full">
            {status === "loading" && <Loader />}

            {status === "success" && (
                <div className="w-full h-full flex flex-row">
                    {/* Image Slider */}
                    <div className="w-[49%] h-full flex flex-col justify-center items-center">
                        <ImageSlider images={product.images} />
                    </div>

                    {/* Product Details */}
                    <div className="w-[49%] h-full flex flex-col items-center pt-[50px]">
                        <h1 className="text-2xl font-bold">
                            {product.name}
                            <span className="font-light"> {product.altName}</span>
                        </h1>

                        <p className="text-lg mt-[20px]">{product.description}</p>

                        <div className="w-full flex flex-col items-center mt-[20px]">
                            {/* Price Display */}
                            {product.labelledPrice > product.price ? (
                                <div>
                                    <span className="text-2xl line-through mr-[20px]">
                                        {product.labelledPrice.toLocaleString("en-US", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                        })}
                                    </span>
                                    <span className="text-3xl font-bold">
                                        {product.price.toLocaleString("en-US", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                        })}
                                    </span>
                                </div>
                            ) : (
                                <div>
                                    <span className="text-3xl font-bold">
                                        {product.price.toLocaleString("en-US", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                        })}
                                    </span>
                                </div>
                            )}

                            {/* Action Buttons */}
                            <div className="w-full flex flex-row justify-center items-center mt-[30px] gap-[20px]"> 
                                <button
                                onClick={
                                ()=>{
                                    navigate("/checkout", { state: { items: 
                                        [{
                                            productId: product.productId,
                                            quantity: 1,
                                            name: product.name,
                                            image: product.images[0],
                                            price: product.price
                                        }]
                                     } });
                                }
                            }
                                className="bg-blue-900 w-[200px] h-[50px] cursor-pointer shadow-2xl text-white px-4 py-2 rounded-2xl border-[3px] border-blue-900 hover:bg-white hover:text-blue-900 ">
                                    Buy Now
                                </button>
                                <button className="bg-blue-600 w-[200px] h-[50px] cursor-pointer shadow-2xl text-white px-4 py-2 rounded-2xl border-[3px] border-blue-600 hover:bg-white hover:text-blue-600 "
                                onClick={()=>{
                                    addToCart(product,1);
                                    toast.success("Product added to cart");

                                    console.log(getCart());
                                }}
                                >
                                    Add To Cart
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {status === "error" && (
                <div className="w-full h-full flex justify-center items-center text-red-600 text-xl font-bold">
                    Error loading product. Please try again later.
                </div>
            )}
        </div>
    );
}
