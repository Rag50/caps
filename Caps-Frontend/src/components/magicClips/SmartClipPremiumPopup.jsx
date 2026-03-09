"use client";
import React, { useContext, useState, useEffect } from "react";
import axios from "axios";
import Image from "next/image";
import { useAppContext } from "@/context/AppContext";
import useUserData from "@/hooks/useUserData";
import { app } from "../../utils/firebaseConfig";
import { DodoPayments } from "dodopayments-checkout";
import { load } from "@cashfreepayments/cashfree-js";
import {
    addDoc,
    collection,
    doc,
    getFirestore,
    orderBy,
    updateDoc,
} from "firebase/firestore";
import { useTheme } from "../../context/ThemeContext";
import { useRouter, usePathname } from "next/navigation";
import { Suspense } from "react";
import { Check, X, Zap } from "lucide-react";

const customPlanData = [
    {
        price: 49,
        usdprize: 0.99,
        validity: 30,
        features: [
            { feature: "YouTube upload: 1 hr", mins: 60 },
            "Auto subtitles for clips: 20 min included",
            "Upload via YouTube link",
            "Up to 1080p export",
            "03-day storage",
            "Bulk Export",
            { feature: "Processing: Standard queue", type: "standard" },
        ],
    },
    {
        price: 99,
        usdprize: 1.99,
        validity: 30,
        features: [
            { feature: "YouTube upload: 2.5 hr", mins: 150 },
            "Auto subtitles for clips: 60 min included",
            "Upload via YouTube link",
            "Up to 1440p export",
            "03-day storage",
            "Bulk Export",
            { feature: "Processing: Standard queue", type: "standard" },
        ],
    },
    {
        price: 299,
        usdprize: 4.99,
        validity: 30,
        features: [
            { feature: "YouTube upload: 6.5 hr", mins: 390 },
            "Auto subtitles for clips: 180 min included",
            "Upload via YouTube link",
            "Up to 4k export",
            "03-day storage",
            "Bulk Export",
            { feature: "Processing: Turbo queue", type: "turbo" },
        ],
    },
    {
        price: 599,
        usdprize: 7.99,
        validity: 30,
        features: [
            { feature: "YouTube upload: 15 hr", mins: 900 },
            "Auto subtitles for clips: 450 min included",
            "Upload via YouTube link",
            "Up to 4k export",
            "03-day storage",
            "Bulk Export",
            { feature: "Processing: Turbo queue", type: "turbo" },
        ],
    },
    {
        price: 1299,
        usdprize: 15.99,
        validity: 30,
        features: [
            { feature: "YouTube upload: 33 hr", mins: 1980 },
            "Auto subtitles for clips: 1000 min included",
            "Upload via YouTube link",
            "Up to 4k export",
            "03-day storage",
            "Bulk Export",
            { feature: "Processing: Turbo queue", type: "turbo" },
        ],
    },
];

const usdPrices = customPlanData.map(p => p.usdprize);

const PricingPlan = ({ onClose }) => {
    const { theme } = useTheme();
    const inrPrices = [49, 99, 299, 599, 1299];
    const [selectedCountry, setSelectedCountry] = useState("INR");
    const [selectedIndex, setSelectedIndex] = useState(2); // Default to Rs 99 (index 2)
    const [selectedPrice, setSelectedPrice] = useState(99);
    const [paymentSuccess, setPaymentSuccess] = useState(false);
    const [paymentFailure, setPaymentFailure] = useState(false);
    const [currentPaymentId, setCurrentPaymentId] = useState();

    const router = useRouter();
    const [success, setsuccess] = useState(false);
    const { loggedIn, user } = useAppContext();

    const { userData } = useUserData(user?.uid);

    useEffect(() => {
        setSelectedPrice(inrPrices[selectedIndex]);
    }, [selectedIndex]);

    const handleChange = (option) => {
        setSelectedCountry(option.value);
        setSelectedIndex(0);
    };
    // Cashfree SDK state
    const [cashfree, setCashfree] = useState(null);

    // Initialize Cashfree
    useEffect(() => {
        const init = async () => {
            const sdk = await load({ mode: "production" });
            setCashfree(sdk);
        };
        init();
    }, []);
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
            router.push('/login');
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
                const currentPlanObj = customPlanData.find(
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
                `Dodo payment failed: ${error.response?.data?.message ||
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
            router.push('/login');
            return;
        }
        await handleCashfreePayment();
    };

    const calculateExpiryDate = (days) => {
        const currentDate = new Date();
        currentDate.setUTCDate(currentDate.getUTCDate() + days);
        return currentDate.toUTCString();
    };

    const currentPlan = customPlanData.find(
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

    const priceOptions = inrPrices;

    const pathname = usePathname();
    const isSmartClips = pathname?.includes("smart-clips");

    return (
        <div
            onClick={(e) => e.stopPropagation()}
            className={`${isSmartClips
                ? `w-full max-h-[80vh] bg-white rounded-t-[20px] border-2 border-[#F0F0F0] p-3 sm:px-6
          z-[500] fixed bottom-0 left-0 right-0 sm:static sm:w-[420px] sm:rounded-[20px] sm:max-h-none`
                : "w-[375px] sm:w-[420px] mx-auto p-3 mt-12 sm:mt-0 bg-white border-2 border-[#F0F0F0] rounded-[20px]"
                }`}
        >
            {/* Close Button */}
            <div className="flex items-center justify-between">
                {/* Header - Conditional */}
                <div className="flex items-center justify-center gap-2 mt-4">
                    <h2 className="text-[1.2rem] font-bold text-black">
                        Generate more YT
                    </h2>
                    <div className="w-8 h-8">
                        <img src="/assets/long-video-to-short-image/hero/youtube.avif" alt="YT" className="..." />
                    </div>
                    <h2 className="text-[1.2rem] font-bold text-black">Clips</h2>
                </div>
                {isSmartClips && (
                    <div
                        className="cursor-pointer border border-[#F4F4F4] mb-12 sm:mb-10"
                        onClick={onClose}
                    >
                        <span className="text-black">
                            <X size={28} />
                        </span>
                    </div>
                )}
            </div>

            {isSmartClips ? (
                // EXISTING CARD UI
                <>
                    <div className="flex gap-3 mb-4 overflow-x-auto pb-1 pt-2 pr-3 ">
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
                                    {idx === 0 && isActive && (
                                        <div className="absolute -top-2 left-1 bg-black text-white text-[10px] px-2 py-px rounded-full">
                                            Try once
                                        </div>
                                    )}
                                    {idx === 1 && isActive && (
                                        <div className="absolute -top-2 left-1 bg-black text-white text-[10px] px-2 py-px rounded-full">
                                            Most used
                                        </div>
                                    )}
                                    {idx === 2 && isActive && (
                                        <div className="absolute -top-2 left-1 bg-black text-white text-[10px] px-2 py-px rounded-full">
                                            Best value
                                        </div>
                                    )}
                                    {/* Radio Ring */}
                                    <div
                                        className={`absolute top-1 right-2 w-4 h-4 rounded-full
            ${isActive
                                                ? "border-[3px] border-black bg-white"
                                                : "border border-[#B0B0B0] bg-white"
                                            }`}
                                    />

                                    {/* Price */}
                                    <div className="leading-tight mt-2">
                                        <div className="flex items-baseline">
                                            <span className="text-[14px] text-gray-500 font-medium mr-2">
                                                {selectedCountry === "INR" ? "Rs" : "$"}
                                            </span>
                                            <span className="text-2xl font-extrabold text-black">
                                                {price}
                                            </span>
                                            <span className="text-sm font-medium text-black">/</span>
                                        </div>

                                        <div className="text-[13px] text-gray-500 font-medium text-center">
                                            one time
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    <div class="flex items-center w-full my-2">
                        <div class="flex-grow h-[1px] bg-gradient-to-l from-gray-300 to-transparent"></div>

                        {/* Plan Highlights Divider */}
                        <div className="flex items-center justify-center gap-2">
                            <div className="h-[1px] bg-gray-200 flex-1"></div>
                            <span className="text-black font-bold flex items-center gap-2 bg-white px-2">
                                <span className="text-yellow-400">✨</span> Plan Highlights
                            </span>
                            <div className="h-[1px] bg-gray-200 flex-1"></div>
                        </div>

                        <div class="flex-grow h-[1px] bg-gradient-to-r from-gray-300 to-transparent"></div>
                    </div>
                    {/* Highlighted Feature */}
                    <div className=" bg-gradient-to-l to-[#FFF6E7] from-[#FFEBFF] rounded-lg p-1.5 mb-4 flex items-center gap-2">
                        <div className="w-4 h-4 bg-[#22C55E] rounded-full flex items-center justify-center shrink-0">
                            <span>
                                <Check size={15} className={`${"text-white"}`} />
                            </span>
                        </div>
                        <span className="font-semibold text-black text-[16px]">
                            {currentPlan?.features?.[0]?.feature || "20 min Uploads"}
                        </span>
                    </div>

                    {/* Feature List */}
                    <div className="flex flex-col gap-2 mb-6 pl-1.5">
                        {currentPlan?.features?.slice(1)?.map(
                            (
                                featureItem,
                                idx // Skip the first one as it is highlighted above
                            ) => {
                                const isObj = typeof featureItem === 'object' && featureItem.type;
                                const text = isObj ? featureItem.feature : featureItem?.feature || featureItem;
                                const isTurbo = isObj && featureItem.type === "turbo";
                                const isStandard = isObj && featureItem.type === "standard";

                                return (
                                    <div key={idx} className="flex items-center gap-3">
                                        {(isTurbo || isStandard) ? (
                                            <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${isTurbo ? 'bg-[#FFF4E5]' : 'bg-[#F3E8FF]'}`}>
                                                <Zap size={10} className={`${isTurbo ? 'text-yellow-500' : 'text-purple-500'} fill-current`} />
                                            </div>
                                        ) : (
                                            <div className="w-4 h-4 bg-[#22C55E] rounded-full flex items-center justify-center shrink-0">
                                                <span>
                                                    <Check size={13} className="text-white" />
                                                </span>
                                            </div>
                                        )}
                                        <span className="text-gray-600 text-sm font-medium">
                                            {text}
                                        </span>
                                    </div>
                                )
                            }
                        )}
                    </div>

                    {/* Unlock Button */}
                    <div className="absolute border border-[#F0F0F0] w-full left-0 right-0 -translate-y-2 sm:hidden"></div>
                    <button
                        onClick={handleClick}
                        className="w-full bg-[#22C55E] hover:bg-[#16A34A] text-white font-medium py-2 mt-2 rounded-lg text-lg transition-colors"
                    >
                        Unlock Premium
                    </button>
                </>
            ) : (
                // SLIDER UI for /pricing
                <div className="flex flex-col gap-4 max-w-2xl w-full p-5">
                    {/* Price Display */}
                    <div className="flex items-center gap-1 translate-y-3">
                        <span className="text-xl font-medium text-gray-500">
                            {selectedCountry === "INR" ? "Rs" : "$"}
                        </span>

                        <span className="text-4xl font-extrabold text-black">
                            {priceOptions[selectedIndex]}
                        </span>

                        <span className="text-gray-400 text-sm">
                            / Month
                        </span>
                    </div>

                    {/* Slider */}
                    <div className="w-full py-4 border-b border-gray-200">
                        <div className="relative w-full">
                            {/* Visual Track */}
                            <div className="h-4 w-full rounded-full bg-gray-200 overflow-hidden">
                                <div
                                    className="h-full bg-black transition-all"
                                    style={{
                                        width: `${(selectedIndex / (priceOptions.length - 1)) * 100
                                            }%`,
                                    }}
                                />
                            </div>

                            {/* Custom Thumb */}
                            <div
                                className="absolute top-1/2 -translate-y-1/2 pointer-events-none"
                                style={{
                                    left: `calc(${(selectedIndex / (priceOptions.length - 1)) * 100
                                        }% - 10px)`,
                                }}
                            >
                                <div className="w-6 h-6 rounded-full border-4 border-white bg-black flex items-center justify-center shadow">
                                    <div className="w-2 h-2 bg-black rounded-full" />
                                </div>
                            </div>

                            {/* Invisible Native Slider */}
                            <input
                                type="range"
                                min="0"
                                max={priceOptions.length - 1}
                                step="1"
                                value={selectedIndex}
                                onChange={(e) => setSelectedIndex(Number(e.target.value))}
                                className="absolute inset-0 w-full h-6 opacity-0 cursor-pointer"
                            />
                        </div>

                        <div className="flex justify-between text-[13px] text-gray-400 mt-1">
                            <span>min Rs {priceOptions[0]}</span>
                            <span>max Rs {priceOptions[priceOptions.length - 1]}</span>
                        </div>
                    </div>
                    {/* Action Button */}
                    <button
                        onClick={handleClick}
                        className="w-full bg-[#2CC46D] hover:bg-[#16A34A] text-white font-bold py-2 rounded-lg text-lg transition-colors shadow-sm"
                    >
                        Get credits
                    </button>

                    {/* Plan Highlights Divider */}
                    <div className="flex items-center justify-center gap-2 my-1">
                        <div className="h-[1px] bg-gray-200 flex-1"></div>

                        <span
                            className="text-black font-bold italic flex items-center gap-2
    bg-white px-2"
                        >
                            <span className="text-yellow-400">✨</span> Plan Highlights
                        </span>
                        <div className="h-[1px] bg-gray-200 flex-1"></div>
                    </div>

                    {/* Main Feature Highlight */}
                    <div
                        className="rounded-lg p-2 flex items-center gap-3 border
  bg-gradient-to-l from-[#FFEBFF] to-[#FFF6E7]
  border-[#FFF0F4]"
                    >
                        <div className="w-4 h-4 bg-[#22C55E] rounded-full flex items-center justify-center shrink-0 text-white">
                            <Check size={12} className="stroke-[3]" />
                        </div>
                        <span className="font-bold text-black text-[16px]">
                            {currentPlan?.features?.[0]?.feature || "20 min Uploads"}
                        </span>
                    </div>

                    {/* Other Features */}
                    <div className="flex flex-col gap-1 pl-2 mb-2">
                        {currentPlan?.features?.slice(1)?.map(
                            (
                                featureItem,
                                idx // Skip the first one as it is highlighted above
                            ) => {
                                const isObj = typeof featureItem === 'object' && featureItem.type;
                                const text = isObj ? featureItem.feature : featureItem?.feature || featureItem;
                                const isTurbo = isObj && featureItem.type === "turbo";
                                const isStandard = isObj && featureItem.type === "standard";

                                return (
                                    <div key={idx} className="flex items-center gap-3 mb-1">
                                        {(isTurbo || isStandard) ? (
                                            <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${isTurbo ? 'bg-[#FFF4E5]' : 'bg-[#F3E8FF]'}`}>
                                                <Zap size={10} className={`${isTurbo ? 'text-yellow-500' : 'text-purple-500'} fill-current`} />
                                            </div>
                                        ) : (
                                            <div className="w-4 h-4 bg-[#22C55E] rounded-full flex items-center justify-center shrink-0 text-white">
                                                <Check size={12} className="stroke-[3]" />
                                            </div>
                                        )}
                                        <span className="text-gray-600 font-medium">
                                            {text}
                                        </span>
                                    </div>
                                )
                            }
                        )}
                    </div>
                </div>
            )}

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
