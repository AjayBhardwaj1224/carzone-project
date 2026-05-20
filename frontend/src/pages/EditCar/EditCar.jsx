import React, {
    useEffect,
    useState
} from "react";

import {
    useNavigate,
    useParams
} from "react-router-dom";

import API from "../../services/api";

import Navbar from "../../components/Navbar/Navbar";

import styles from "./EditCar.module.css";

export default function EditCar() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");

    const [imagePreview,
        setImagePreview] =
        useState("");

    const [imageFile,
        setImageFile] =
        useState(null);

    const [formData, setFormData] =
        useState({

            title: "",

            price: "",

            brand: "",

            fuelType: "",

            transmission: "",

            year: "",

            description: "",

            image: ""
        });



    /*
    ===========================
    FETCH CAR
    ===========================
    */

    const fetchCar = async () => {

        try {

            const res =
                await API.get(`/cars/${id}`);

            setFormData({

                title:
                    res.data.title || "",

                price:
                    res.data.price || "",

                brand:
                    res.data.brand || "",

                fuelType:
                    res.data.fuelType || "",

                transmission:
                    res.data.transmission || "",

                year:
                    res.data.year || "",

                description:
                    res.data.description || "",

                image:
                    res.data.image || ""
            });

            setImagePreview(
                res.data.image
            );

        } catch (error) {

            console.log(error);

            setError(
                "Failed to load car data"
            );

        } finally {

            setLoading(false);
        }
    };



    useEffect(() => {


    }, [id]);

    fetchCar();


    /*
    ===========================
    HANDLE CHANGE
    ===========================
    */

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]:
                e.target.value
        });
    };



    /*
    ===========================
    HANDLE IMAGE
    ===========================
    */

    const imageHandler = (e) => {

        const file = e.target.files[0];

        if (!file) return;

        setImageFile(file);

        setImagePreview(
            URL.createObjectURL(file)
        );
    };



    /*
    ===========================
    UPLOAD IMAGE
    ===========================
    */

    const uploadImageToCloudinary =
        async () => {

            if (!imageFile) {

                return formData.image;
            }

            const data = new FormData();

            data.append(
                "file",
                imageFile
            );

            data.append(
                "upload_preset",
                "carzone"
            );

            data.append(
                "cloud_name",
                "YOUR_CLOUD_NAME"
            );

            const res = await fetch(

                "https://api.cloudinary.com/v1_1/YOUR_CLOUD_NAME/image/upload",

                {
                    method: "POST",
                    body: data
                }
            );

            const uploadedImage =
                await res.json();

            return uploadedImage.url;
        };



    /*
    ===========================
    UPDATE CAR
    ===========================
    */

    const submitHandler =
        async (e) => {

            e.preventDefault();

            try {

                setLoading(true);

                const imageUrl =
                    await uploadImageToCloudinary();

                const updatedData = {

                    ...formData,

                    image: imageUrl
                };

                await API.put(

                    `/cars/update/${id}`,

                    updatedData
                );

                alert(
                    "Car Updated Successfully"
                );

                navigate("/my-listings");

            } catch (error) {

                console.log(error);

                setError(

                    error.response?.data?.message ||

                    "Update Failed"
                );

            } finally {

                setLoading(false);
            }
        };



    if (loading) {

        return (
            <h1 className={styles.loading}>
                Loading...
            </h1>
        );
    }



    return (

        <>

            <Navbar />

            <div className={styles.container}>

                <form
                    className={styles.form}
                    onSubmit={submitHandler}
                >

                    <h1>
                        Edit Car
                    </h1>



                    {
                        error && (

                            <p className={styles.error}>
                                {error}
                            </p>
                        )
                    }



                    <input

                        type="text"

                        name="title"

                        placeholder="Car Title"

                        value={formData.title}

                        onChange={handleChange}

                        required
                    />



                    <input

                        type="number"

                        name="price"

                        placeholder="Price"

                        value={formData.price}

                        onChange={handleChange}

                        required
                    />



                    <input

                        type="text"

                        name="brand"

                        placeholder="Brand"

                        value={formData.brand}

                        onChange={handleChange}

                        required
                    />



                    <select

                        name="fuelType"

                        value={formData.fuelType}

                        onChange={handleChange}
                    >

                        <option value="">
                            Select Fuel Type
                        </option>

                        <option value="Petrol">
                            Petrol
                        </option>

                        <option value="Diesel">
                            Diesel
                        </option>

                        <option value="Electric">
                            Electric
                        </option>

                    </select>



                    <select

                        name="transmission"

                        value={formData.transmission}

                        onChange={handleChange}
                    >

                        <option value="">
                            Select Transmission
                        </option>

                        <option value="Manual">
                            Manual
                        </option>

                        <option value="Automatic">
                            Automatic
                        </option>

                    </select>



                    <input

                        type="number"

                        name="year"

                        placeholder="Year"

                        value={formData.year}

                        onChange={handleChange}
                    />



                    <textarea

                        name="description"

                        placeholder="Description"

                        value={formData.description}

                        onChange={handleChange}

                    />



                    {/* IMAGE UPLOAD */}

                    <input

                        type="file"

                        accept="image/*"

                        onChange={imageHandler}

                        className={styles.fileInput}
                    />



                    {
                        imagePreview && (

                            <img
                                src={imagePreview}
                                alt="Preview"
                                className={styles.preview}
                            />
                        )
                    }



                    <button type="submit">

                        Update Car

                    </button>

                </form>

            </div>

        </>
    );
}