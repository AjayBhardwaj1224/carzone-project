import React, {
  useEffect,
  useState
} from "react";

import Navbar from "../../components/Navbar/Navbar";

import Footer from "../../components/Footer/Footer";

import CarCard from "../../components/CarCard/CarCard";

import Loader from "../../components/Loader/Loader";

import API from "../../services/api";

import styles from "./Home.module.css";

export default function Home() {

  const [cars, setCars] = useState([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [brandFilter, setBrandFilter] =
    useState("");

  const [fuelFilter, setFuelFilter] =
    useState("");

  const [sortPrice, setSortPrice] =
    useState("");



  // FETCH CARS

  useEffect(() => {

  }, []);

  const fetchCars = async () => {

    try {

      const res = await API.get(
        "/cars"
      );

      setCars(res.data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }
  };

  fetchCars();

  // FILTER LOGIC

  let filteredCars = cars.filter((car) =>

    car.title
      .toLowerCase()
      .includes(search.toLowerCase())

  );



  // BRAND FILTER

  if (brandFilter) {

    filteredCars = filteredCars.filter(
      (car) =>
        car.brand === brandFilter
    );
  }



  // FUEL FILTER

  if (fuelFilter) {

    filteredCars = filteredCars.filter(
      (car) =>
        car.fuelType === fuelFilter
    );
  }



  // SORT PRICE

  if (sortPrice === "low") {

    filteredCars.sort(
      (a, b) => a.price - b.price
    );
  }

  if (sortPrice === "high") {

    filteredCars.sort(
      (a, b) => b.price - a.price
    );
  }



  return (

    <>

      <Navbar
        search={search}
        setSearch={setSearch}
      />



      {/* HERO */}

      <div className={styles.hero}>

        <h1>
          Find Your Dream Car
        </h1>

        <p>
          Buy & Sell Trusted Cars
        </p>

      </div>



      {/* FILTERS */}

      <div className={styles.filters}>

        <select
          onChange={(e)=>
            setBrandFilter(
              e.target.value
            )
          }
        >

          <option value="">
            All Brands
          </option>

          <option value="BMW">
            BMW
          </option>

          <option value="Audi">
            Audi
          </option>

          <option value="Toyota">
            Toyota
          </option>

          <option value="Hyundai">
            Hyundai
          </option>

          <option value="Mahindra">
            Mahindra
          </option>

          <option value="TATA">
            TATA
          </option>

          <option value="MarutiSuzuki">
            Maruti Suzuki
          </option>

          <option value="KIA">
            KIA
          </option>

        </select>



        <select
          onChange={(e)=>
            setFuelFilter(
              e.target.value
            )
          }
        >

          <option value="">
            Fuel Type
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
          onChange={(e)=>
            setSortPrice(
              e.target.value
            )
          }
        >

          <option value="">
            Sort By Price
          </option>

          <option value="low">
            Low to High
          </option>

          <option value="high">
            High to Low
          </option>

        </select>

      </div>



      {/* LOADING */}

      {
        loading ? (

          <Loader />

        ) : (

          <div className={styles.carsContainer}>

            {
              filteredCars.length > 0 ? (

                filteredCars.map((car) => (

                  <CarCard
                    key={car._id}
                    car={car}
                  />

                ))

              ) : (

                <h2 className={styles.noCars}>
                  No Cars Found
                </h2>

              )
            }

          </div>
        )
      }



      <Footer />

    </>
  );
}