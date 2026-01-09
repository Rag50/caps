"use client";
import React, { useContext, useState, useEffect } from "react";
import CustomizedSlider from "../common/sliderComp";
import { load } from "@cashfreepayments/cashfree-js";
import axios from "axios";
import Image from "next/image";
import { useAppContext } from "@/context/AppContext";
import useUserData from "@/hooks/useUserData";
import { app } from "../../utils/firebaseConfig";
import tick from "../../assets/tick.png";
import { getUserCountry } from "../../utils/getUserCountry";
import { DodoPayments } from "dodopayments-checkout";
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
import { Check, X } from "lucide-react";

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

const PricingPlan = ({ plandata, onClose }) => {
  const { theme } = useTheme();
  const inrPrices = [29, 49, 99, 199];
  const usdPrices = [1.99, 3.99, 5.99, 9.99];
  const [selectedCountry, setSelectedCountry] = useState(options[0].value);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [selectedPrice, setSelectedPrice] = useState(29);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [paymentFailure, setPaymentFailure] = useState(false);
  const [currentPaymentId, setCurrentPaymentId] = useState();

  const router = useRouter();
  const [success, setsuccess] = useState(false);
  const { loggedIn, user } = useAppContext();

  const { userData } = useUserData(user?.uid);

  useEffect(() => {
    async function fetchCountry() {
      const currency = await getUserCountry();
      if (currency === "INR") {
        setSelectedCountry("INR");
      } else {
        setSelectedCountry("USD");
      }
      setSelectedIndex(0); // default to first plan (29)
    }
    fetchCountry();
  }, []);

  useEffect(() => {
    if (selectedCountry === "USD") {
      setSelectedPrice(usdPrices[selectedIndex]);
    } else {
      setSelectedPrice(inrPrices[selectedIndex]);
    }
  }, [selectedCountry, selectedIndex]);

  const handleChange = (option) => {
    setSelectedCountry(option.value);
    setSelectedIndex(0);
  };
  /////////////
  // Comment this block because its causing auto logs on console
  /////////////
  
  // let cashfree;
  // let initializeSDK = async function () {
  //   cashfree = await load({
  //     mode: "production",
  //   });
  // };

  // initializeSDK();
  const db = getFirestore(app);

  const redirect = () => {
    window.location.reload();
    router.push("/projects");
  };

  const verifyPayment = async (orderId) => {
    try {
      let res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/verify`,
        {
          orderId: orderId,
        }
      );

      if (res && res.data) {
        return res;
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getSessionId = async () => {
    try {
      let res = await axios.get(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/payment`,
        {
          params: {
            order_amount: selectedPrice,
            customer_name: userData?.name,
            customer_email: userData.email,
            customer_id: user?.uid,
          },
        }
      );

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
          zipcode: "000000",
        },
        amount: parseFloat(usdAmount),
        description: `${usdAmount} USD One-time Payment`,
        is_subscription: false,
        currency: "USD",
        return_url: `https://capsai.co/dodo/payment`,
      };

      const response = await axios.post(
        "https://capsaicoop.shop/api/dodo-payment",
        requestData
      );

      if (response.data?.payment_url) {
        setCurrentPaymentId(response.data.payment_id);
        const transactionsRef = collection(
          doc(db, "users", user?.uid),
          "transactions"
        );

        // Find current plan object based on selected price logic (mirrored from currentPlan calculation)
        const currentPlanObj = plandata.find(
          (planload) => planload.usdprize === usdPrices[selectedIndex]
        ) || { features: [] };
        // Approximate expiry calculation (or fetch strictly if needed)
        const expiry = calculateExpiryDate(currentPlanObj.validity || 30);

        await addDoc(transactionsRef, {
          amountpaid: usdAmount,
          currency: "USD",
          plan: currentPlanObj,
          orderId: response.data.payment_id,
          packvalidtill: expiry,
          paymentProvider: "dodo",
          paymentStatus: "pending",
          paymentId: response.data.payment_id,
          createdAt: new Date().toISOString(),
        });

        DodoPayments.Initialize({
          mode: "live",
          onEvent: (event) => {
            console.log("Checkout event:", event);
          },
          theme: "light",
          linkType: "dynamic",
          displayType: "overlay",
        });

        DodoPayments.Checkout.open({
          paymentLink: response.data.payment_url,
          redirectUrl: `${window.location.origin}/pricing`,
        });
      } else {
        throw new Error("Invalid payment response");
      }
    } catch (error) {
      console.error("Dodo payment error:", error);
      alert(
        `Dodo payment failed: ${
          error.response?.data?.message ||
          error.response?.data?.error ||
          "Payment processing failed"
        }`
      );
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
            const transactionsRef = collection(db, "transactions");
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

    if (selectedCountry === "USD") {
      await handleDodoPayment();
    } else if (selectedCountry === "INR") {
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
      ? plandata.find(
          (planload) => planload.usdprize === usdPrices[selectedIndex]
        ) || { features: [] }
      : plandata.find(
          (planload) => planload.price === inrPrices[selectedIndex]
        ) || { features: [] };

  useEffect(() => {
    const verifyPaymentStatus = async () => {
      const queryParams = new URLSearchParams(window.location.search);
      const paymentId = queryParams.get("payment_id") || currentPaymentId;
      const status = queryParams.get("status");

      if (status === "success" && paymentId) {
        try {
          const verification = await axios.post(
            "http://localhost:3000/api/verify-dodo-payment",
            { paymentId }
          );

          if (verification.data.status === "success") {
            const transactionsRef = collection(
              doc(db, "users", user?.uid),
              "transactions"
            );
            const querySnapshot = await getDocs(
              query(transactionsRef, where("paymentId", "==", paymentId))
            );

            if (!querySnapshot.empty) {
              const docRef = doc(
                db,
                "users",
                user?.uid,
                "transactions",
                querySnapshot.docs[0].id
              );
              await updateDoc(docRef, { paymentStatus: "success" });
            }

            const userRef = doc(db, "users", user?.uid);
            await updateDoc(userRef, {
              usertype: "premium",
              videomins: currentPlan.features[0].mins,
            });

            setPaymentSuccess(true);
          } else {
            setPaymentFailure(true);
          }
        } catch (err) {
          console.error("Verification error", err);
          setPaymentFailure(true);
        }
      } else if (status === "cancelled") {
        setPaymentFailure(true);
      }

      // Clean URL
      window.history.replaceState({}, document.title, window.location.pathname);
    };

    verifyPaymentStatus();
  }, []);

  const priceOptions = selectedCountry === "INR" ? inrPrices : usdPrices;

  return (
    <div className="w-full h-[90vh] sm:h-[80vh] sm:mt-2 bg-white rounded-[20px] shadow-xl mt-64 p-3 sm:px-6 z-50">
      {/* Close Button */}
      <div className="flex items-center justify-between">
        {/* Header */}
        <h2 className="text-[1.2rem] font-bold text-center text-black">
          Export videos without watermark
        </h2>
        <div
          className="cursor-pointer border border-[#F4F4F4] mb-10"
          onClick={onClose}
        >
          <span className="text-black">
            <X size={28} />
          </span>
        </div>
      </div>
      {/* Plan Cards */}
      <div className="flex gap-4 mb-6 overflow-x-auto pb-1 pl-3 pr-3 no-scrollbar">
        {priceOptions.map((price, idx) => {
          const isActive = selectedIndex === idx;
          return (
            <div
              key={idx}
              onClick={() => setSelectedIndex(idx)}
              className={`relative flex-shrink-0 w-[96px] h-[85px] rounded-2xl cursor-pointer transition-all
          ${isActive ? "border-[3px] border-black" : "border border-[#B0B0B0]"}
          bg-white flex flex-col items-start justify-center px-3`}
            >
              {/* Try once badge */}
              {idx === 0 && (
                <div className="absolute top-1 left-1 bg-black text-white text-[10px] px-2 py-px rounded-full">
                  Try once
                </div>
              )}
              {idx === 1 && (
                <div className="absolute top-1 left-1 bg-black text-white text-[10px] px-2 py-px rounded-full">
                  Most used
                </div>
              )}
              {idx === 2 && (
                <div className="absolute top-1 left-1 bg-black text-white text-[10px] px-2 py-px rounded-full">
                  Best value
                </div>
              )}
              {/* Radio Ring */}
              <div
                className={`absolute top-1 right-2 w-4 h-4 rounded-full
            ${
              isActive
                ? "border-[3px] border-black bg-white"
                : "border border-[#B0B0B0] bg-white"
            }`}
              />

              {/* Price */}
              <div className="leading-tight mt-3">
                <div className="flex items-baseline">
                  <span className="text-xs text-gray-500 font-medium mr-2">
                    {selectedCountry === "INR" ? "Rs" : "$"}
                  </span>
                  <span className="text-2xl font-extrabold text-black">
                    {price}
                  </span>
                  <span className="text-xs font-medium text-[#B0B0B0]">/</span>
                </div>

                <div className="text-[11px] text-gray-500 font-medium text-center">
                  one time
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Highlighted Feature */}
      <div className=" bg-gradient-to-l to-[#FFF6E7] from-[#FFEBFF] rounded-lg p-3 mb-4 flex items-center gap-2">
        <div className="w-5 h-5 bg-[#22C55E] rounded-full flex items-center justify-center shrink-0">
          <span>
            <Check size={15} />
          </span>
        </div>
        <span className="font-bold text-black text-lg">
          {currentPlan?.features?.[0]?.mins || "20"} min Uploads
        </span>
      </div>

      {/* Feature List */}
      <div className="flex flex-col gap-3 mb-6 pl-1">
        {currentPlan?.features?.slice(1)?.map(
          (
            feature,
            idx // Skip the first one as it is highlighted above
          ) => (
            <div key={idx} className="flex items-center gap-3">
              <div className="w-5 h-5 bg-[#22C55E] rounded-full flex items-center justify-center shrink-0">
                <span>
                  <Check size={15} />
                </span>
              </div>
              <span className="text-gray-600 text-sm font-medium">
                {feature.feature || feature}
              </span>
            </div>
          )
        )}
      </div>
      <div className="mb-4 -mt-2">
        <Select
          options={options}
          value={options.find((o) => o.value === selectedCountry)}
          components={{
            Option: CustomOption,
            SingleValue: CustomSingleValue,
            IndicatorSeparator: () => null,
          }}
          isSearchable={false}
          onChange={handleChange}
          styles={{
            control: (base) => ({
              ...base,
              border: "1px solid #E5E7EB",
              boxShadow: "none",
              "&:hover": { border: "1px solid #D1D5DB" },
            }),
          }}
          menuPlacement="top"
        />
      </div>

      {/* Unlock Button */}
      <button
        onClick={handleClick}
        className="w-full bg-[#22C55E] hover:bg-[#16A34A] text-white font-bold py-3 rounded-lg text-lg transition-colors"
      >
        Unlock Premium
      </button>

      {/* Payment Success/Failure Modals (Inline or Portal) */}
      {paymentSuccess && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-white rounded-[20px]">
          <div className="text-center p-6">
            <h2 className="text-2xl font-bold text-green-600 mb-2">Success!</h2>
            <p className="text-gray-600 mb-4">Minutes added successfully.</p>
            <button
              onClick={redirect}
              className="bg-black text-white px-6 py-2 rounded-full"
            >
              Continue
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default function Page(props) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PricingPlan {...props} />
    </Suspense>
  );
}
