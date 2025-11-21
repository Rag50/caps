"use client";
import React, { useContext, useState, useEffect } from "react";
import CustomizedSlider from "../common/sliderComp";
import { load } from "@cashfreepayments/cashfree-js";
import axios from "axios";
import Image from "next/image";
import { useAppContext } from '@/context/AppContext';
import useUserData from "@/hooks/useUserData";
import { app } from "../../utils/firebaseConfig";
import tick from "../../assets/tick.png";
import { getUserCountry } from "../../utils/getUserCountry";
import { DodoPayments } from 'dodopayments-checkout';
import {
  addDoc,
  collection,
  doc,
  getFirestore,
  orderBy,
  updateDoc,
} from "firebase/firestore";
import { useTheme } from "../../context/ThemeContext";
import { useRouter } from "next/navigation";
import Select from "react-select";
import { components } from "react-select";
import { Suspense } from "react";

const options = [
  {
    value: "INR",
    label: "INR",
    image: "https://flagcdn.com/in.svg",
  },
  {
    value: "USD",
    label: "USD",
    image: "https://flagcdn.com/us.svg",
  },
];

const CustomOption = ({ data, innerRef, innerProps }) => (
  <div
    ref={innerRef}
    {...innerProps}
    className="flex items-center px-3 py-2 cursor-pointer hover:bg-gray-100 dark:text-black"
  >
    <img
      src={data.image}
      alt={data.label}
      className="w-6 h-4 mr-2 rounded-sm"
    />
    <span className="text-sm">{data.label}</span>
  </div>
);

// Custom selected value renderer 
const CustomSingleValue = (props) => (
  <components.SingleValue {...props}>
    <div className="flex items-center">
      <img
        src={props.data.image}
        alt={props.data.label}
        className="w-6 h-4 mr-2 rounded-sm"
      />
      <span className="text-sm">{props.data.label}</span>
    </div>
  </components.SingleValue>
);

const PricingPlan = ({ plandata }) => {
  const { theme } = useTheme();
  const inrPrices = [29, 49, 99, 149, 199, 299, 499, 999, 1299];
  const usdPrices = [1.99, 3.99, 5.99, 7.99, 9.99, 11.99, 14.99, 17.99, 20.00];
  const [selectedCountry, setSelectedCountry] = useState(options[0].value);
  const [selectedIndex, setSelectedIndex] = useState(1); // default to 49 INR or 3.99 USD
  const [selectedPrice, setSelectedPrice] = useState(49);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [paymentFailure, setPaymentFailure] = useState(false);
  const [currentPaymentId, setCurrentPaymentId] = useState();

  const router = useRouter();
  const [success, setsuccess] = useState(false);
  const { loggedIn, user } = useAppContext();

  const { userData } = useUserData(user?.uid);

  const [customer, setcustomer] = useState({
    email: userData?.email,
    name: userData?.name,
    id: user?.id,
  });

  useEffect(() => {
    async function fetchCountry() {
      const currency = await getUserCountry();
      if (currency === "INR") {
        setSelectedCountry("INR");
      } else {
        setSelectedCountry("USD");
      }
      setSelectedIndex(1); // default to second plan
    }
    fetchCountry();
  }, []);

  // Update selectedPrice whenever currency or index changes
  useEffect(() => {
    if (selectedCountry === "USD") {
      setSelectedPrice(usdPrices[selectedIndex]);
    } else {
      setSelectedPrice(inrPrices[selectedIndex]);
    }
  }, [selectedCountry, selectedIndex]);

  const handleChange = (option) => {
    setSelectedCountry(option.value);
    setSelectedIndex(1); // reset to default index when currency changes
  };

  let cashfree;
  let initializeSDK = async function () {
    cashfree = await load({
      mode: "production",
    });
  };

  initializeSDK();
  const db = getFirestore(app);
  const marks = selectedCountry === "USD"
    ? usdPrices.map((price, idx) => ({ value: idx, label: `$${price}` }))
    : inrPrices.map((price, idx) => ({ value: idx, label: `₹${price}` }));

  const onslideChange = (newIndex) => {
    if (newIndex >= 0 && newIndex < marks.length) {
      setSelectedIndex(newIndex);
    } else {
      console.error("Invalid index");
    }
  };

  const phoneNumber = "8468933178"; // Replace with the desired WhatsApp number

  const handleWhatsAppClick = () => {
    const whatsappUrl = `https://wa.me/${phoneNumber}`;
    window.open(whatsappUrl, "_blank");
  };

  const redirect = () => {
    window.location.reload();
    router.push("/projects");
  };

  const verifyPayment = async (orderId) => {
    try {
      let res = await axios.post(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/verify`, {
        orderId: orderId,
      });

      if (res && res.data) {
        return res;
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getSessionId = async () => {
    try {
      console.log(selectedPrice);

      let res = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/payment`, {
        params: {
          order_amount: selectedPrice,
          customer_name: userData?.name,
          customer_email: userData.email,
          customer_id: user?.uid,
        },
        
      });

      if (res.data && res.data.payment_session_id) {
        return [res.data.payment_session_id, res.data.order_id];
      }
    } catch (error) {
      console.log(error);
    }
  };

  const updateUserDocument = async (userId, plan) => {
    try {
      const userDocRef = doc(db, "users", userId);
      await updateDoc(userDocRef, {
        usertype: "premium",
        videomins: plan.features[0].mins,
      });
    } catch (error) {
      console.error("Error updating user document:", error);
    }
  };

  const handleDodoPayment = async () => {
    if (!loggedIn) {
      window.location.href = "/login";
      return;
    }

    try {
      const usdAmount = usdPrices[selectedIndex];
      const requestData = {
        customer: { email: userData?.email, name: userData?.name },
        billing: {
          city: "City",
          country: "US",
          state: "State",
          street: "Street",
          zipcode: "000000"
        },
        amount: parseFloat(usdAmount),
        description: `${usdAmount} USD One-time Payment`,
        is_subscription: false,
        currency: "USD",
        return_url: `https://capsai.co/dodo/payment`
      };

      const response = await axios.post("https://capsaicoop.shop/api/dodo-payment", requestData);

      if (response.data?.payment_url) {
        setCurrentPaymentId(response.data.payment_id);
        const transactionsRef = collection(doc(db, "users", user?.uid), "transactions");
        const expiry = calculateExpiryDate(currentPlan.validity);

        await addDoc(transactionsRef, {
          amountpaid: usdAmount,
          currency: "USD",
          plan: currentPlan,
          orderId: response.data.payment_id,
          packvalidtill: expiry,
          paymentProvider: "dodo",
          paymentStatus: "pending",
          paymentId: response.data.payment_id,
          createdAt: new Date().toISOString()
        });

        // Initialize Dodo Payments Checkout
        DodoPayments.Initialize({
          mode: 'live', // Changed to live mode for production
          onEvent: (event) => {
            console.log('Checkout event:', event);
          },
          theme: 'light',
          linkType: 'dynamic',
          displayType: 'overlay'
        });

        // Open the checkout overlay
        DodoPayments.Checkout.open({
          paymentLink: response.data.payment_url,
          redirectUrl: `${window.location.origin}/pricing`
        });
      } else {
        throw new Error("Invalid payment response");
      }
    } catch (error) {
      console.error("Dodo payment error:", error);
      alert(`Dodo payment failed: ${error.response?.data?.message || error.response?.data?.error || "Payment processing failed"}`);
      setPaymentFailure(true);
    }
  };

  const handleCashfreePayment = async () => {
    try {
      let [sessionId, orderId] = await getSessionId();
      let checkoutOptions = {
        paymentSessionId: sessionId,
        redirectTarget: "_modal",
      };

      cashfree.checkout(checkoutOptions).then(async (res) => {
        if (res.paymentDetails) {
          const result = await verifyPayment(orderId);
          if (result != null) {
            const transactionsRef = collection(
              db,
              "transactions"
            );
            await addDoc(transactionsRef, {
              userId: user?.uid,
              amount: selectedPrice,
              currency: selectedCountry,
              status: "success",
              createdAt: new Date(),
            });
            await updateUserDocument(user?.uid, currentPlan);
            setsuccess(true);
          }
        }
      });
    } catch (error) {
      console.log(error);
    }
  };

  const handleClick = async (e) => {
    if (!loggedIn) {
      window.location.href = "/login";
      return;
    }

    if (selectedCountry === 'USD') {
      await handleDodoPayment();
    } else if (selectedCountry === 'INR') {
      await handleCashfreePayment();
    }
  };

  const calculateExpiryDate = (days) => {
    const currentDate = new Date();
    currentDate.setUTCDate(currentDate.getUTCDate() + days);
    return currentDate.toUTCString();
  };

  const currentPlan =
    selectedCountry === "USD" 
      ? plandata.find((planload) => planload.usdprize === usdPrices[selectedIndex]) || { features: [] }
      : plandata.find((planload) => planload.price === inrPrices[selectedIndex]) || { features: [] };

  // Get the current price based on selected currency
  const getCurrentPrice = () => {
    if (selectedCountry === "USD") {
      return usdPrices[selectedIndex];
    }
    return inrPrices[selectedIndex];
  };

  // Get min and max prices for the slider based on currency
  const getMinMaxPrices = () => {
    if (selectedCountry === "USD") {
      return {
        min: `$ ${usdPrices[0]}`,
        max: `$ ${usdPrices[usdPrices.length - 1]}`
      };
    }
    return {
      min: "Rs 29",
      max: "Rs 1,299"
    };
  };

  useEffect(() => {
    const verifyPaymentStatus = async () => {
      const queryParams = new URLSearchParams(window.location.search);
      const paymentId = queryParams.get('payment_id') || currentPaymentId;
      const status = queryParams.get('status');

      if (status === 'success' && paymentId) {
        try {
          const verification = await axios.post("http://localhost:3000/api/verify-dodo-payment", { paymentId });

          if (verification.data.status === "success") {
            const transactionsRef = collection(doc(db, "users", user?.uid), "transactions");
            const querySnapshot = await getDocs(
              query(transactionsRef, where("paymentId", "==", paymentId))
            );

            if (!querySnapshot.empty) {
              const docRef = doc(db, "users", user?.uid, "transactions", querySnapshot.docs[0].id);
              await updateDoc(docRef, { paymentStatus: "success" });
            }

            const userRef = doc(db, "users", user?.uid);
            await updateDoc(userRef, {
              usertype: "premium",
              videomins: currentPlan.features[0].mins
            });

            setPaymentSuccess(true);
          } else {
            setPaymentFailure(true);
          }
        } catch (err) {
          console.error("Verification error", err);
          setPaymentFailure(true);
        }
      } else if (status === 'cancelled') {
        setPaymentFailure(true);
      }

      // Clean URL
      window.history.replaceState({}, document.title, window.location.pathname);
    };

    verifyPaymentStatus();
  }, []);

  const minMaxPrices = getMinMaxPrices();

  return (
    <div className="relative w-fit">
      {paymentSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                <div className="relative p-6 text-center bg-[#22C55E] shadow-lg rounded-xl w-96 border-8 m-4 border-white/40">
                  {/* Icon Image */}
                  <div className="flex justify-center">
                    <img src="https://assetssitecaps.s3.ap-south-1.amazonaws.com/capsai-assets/p1.png" className="w-80 h-fit z-60" />
                  </div>
                  {/* Title */}
                  <h1 className="mt-1 text-2xl font-semibold text-white" style={{ fontFamily: 'Anton, sans-serif' }}>
                    Minutes Successfully Added!
                  </h1>
      
                  {/* Description */}
                  <p className="mt-2 text-white text-md">
                    You're all set! Dive into a seamless Capsai
                  </p>
                  <p className="text-white text-md">
                    experience and watch your content shine
                  </p>
                  <p className="text-white text-md">
                    brighter than ever. Happy subtitling!
                  </p>
      
                  {/* Button */}
                  <button
                    onClick={redirect}
                    className="w-full px-6 py-3 mt-6 text-white bg-black rounded-full hover:bg-gray-800 focus:outline-none"
                  >
                    Let's Go!
                  </button>
                </div>
        </div>
      )}
      {paymentFailure && (
        <div className="fixed top-0 left-0 z-50 flex items-center justify-center w-full h-full bg-black bg-opacity-50">
          <div className="p-6 text-center bg-white rounded-lg shadow-lg dark:bg-black dark:border dark:border-gray-600">
            <h2 className="text-2xl font-bold text-red-600">Payment Failed!</h2>
            <p>There was an error processing your payment. Please try again.</p>
            <button
              className="px-4 py-2 mt-4 text-white bg-red-600 rounded"
              onClick={() => setPaymentFailure(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
      <div
        className={`border-2 md:mt-0 mt-6 border-[#F0F0F0] dark:border-gray-700
            rounded-[14px] px-[3px] py-[2px] flex relative `}
      >
        <div className="rounded-[13px] py-6 px-7 bg-white dark:bg-[#1A191D] flex flex-col gap-5">
          <div className="flex flex-col gap-[17px]">
            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between">
                  <div className="text-xl font-extrabold dark:text-[#C1C1D5] ">
                    {currentPlan.plan}
                  </div>
                  <Select options={options}
                    value={options.find((o) => o.value === selectedCountry)}
                    components=
                    {{
                      Option: CustomOption,
                      SingleValue: CustomSingleValue,
                      IndicatorSeparator: () => null,
                    }}
                    isSearchable={false}
                    onChange={handleChange}
                  />
                </div>
                <div className="flex flex-col text-[#6B6B6B] ">
                  <span className="font-semibold text-[16px]">
                    {selectedCountry === "INR" ? "Rs" : "$"} {" "}
                    <span className="text-3xl font-extrabold text-black dark:text-white">
                      {getCurrentPrice()}
                    </span>
                      <span className="text-sm font-extralight">/ One Time</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-[11px] -mt-[13px]">
              <CustomizedSlider
                marks={marks}
                onChange={onslideChange}
                SliderIndex={theme === "dark" ? true : false}
              />
              <div className=" flex gap-5 -mt-[13px]  justify-between text-sm font-medium text-neutral-400 dark:text-[#919191]">
                <div>min {minMaxPrices.min}</div>
                <div className="text-center">
                  max {minMaxPrices.max}
                </div>
              </div>
            </div>
          </div>

          <div className="w-full">
            <button
              onClick={handleClick}
              className={`w-full h-[40px] p-[10px]  text-white bg-[#2CC46D]
             font-semibold  rounded-[10px] py-1`}
              style={{
                fontFamily: "Gilroy",
                fontSize: "16px",
                fontWeight: 600,
              }}
            >
              Get Credits
            </button>
          </div>

          <div className="w-full py-2">
            <Image
              src={
                theme === "dark"
                  ? require("./plan-highlights-dark.svg")
                  : require("./plan-highlights.svg")
              }
            />
          </div>

          <div className="">
            {currentPlan.features.map(({ feature, typeImage, type }, index) => {
              return (
                <div
                  key={index}
                  className="flex items-center gap-[10px] px-2 rounded-md"
                  style={{
                    background:
                      index === 0 && theme === "dark"
                        ? "#27272A"
                        : index === 0
                          ? "linear-gradient(90deg, #FFF6E7 0%, #FFEBFF 100%)"
                          : "",
                  }}
                >
                  <div>
                    {index !== 1 && (
                      <Image
                        src={typeImage}
                        width={14}
                        height={14}
                        alt={type}
                      />
                    )}
                  </div>
                  <div>
                    <span
                      className={`text-base ${type === "Information"
                        ? "text-[#6B6B6B]"
                        : "text-[#6B6B6B]"
                        } ${index === 0 ? "text-black dark:text-white" : ""}`}
                    >
                      {index === 0 ? (
                        <>
                          <span className="text-lg font-semibold">
                            {feature.split(" ")[0]}
                          </span>{" "}
                          {feature.split(" ").slice(1).join(" ")}
                        </>
                      ) : index === 1 ? (
                        <>
                          <div className="dark:text-[#C1C1D5] text-[#6B6B6B]">
                            {/* {feature.split(/(\d+)/).map((part, idx) =>
                              /\d+/.test(part) ? (
                                <span
                                  key={idx}
                                  className="text-lg font-semibold"
                                >
                                  {part}
                                </span>
                              ) : (
                                part
                              )
                            )} */}
                          </div>
                        </>
                      ) : (
                        <div className="dark:text-[#C1C1D5] text-[#6B6B6B]">
                          {feature}
                        </div>
                      )}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="absolute left-0 right-0 items-center justify-center hidden w-full -top-3 md:flex">
        <div className=" rounded-full w-fit text-center px-6 py-1 bg-[#FFEBE8] font-bold text-sm ">
          <div className="bg-gradient-to-r from-[#D100D5] via-[#FF9820] to-[#FF371E]  bg-clip-text text-transparent">
            {currentPlan.Creator}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Page({ plandata }) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PricingPlan plandata={plandata} />
    </Suspense>
  );
}