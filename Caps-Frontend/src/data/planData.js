import available from "../assets/pricing/available.png";
import info from "../assets/pricing/info.png";
import notAvailable from "../assets/pricing/notAvailable.png";

const planData = [
  {
    plan: "Trial",
    price: 0,
    delay: 60,
    features: [
      { feature: "4 videos/month", typeImage: available, type: "Available" },
      {
        feature: "No water mark included",
        typeImage: info,
        type: "Information",
      },
      {
        feature: "No credit card require",
        typeImage: info,
        type: "Information",
      },
      {},
    ],
    isMonthly: true,
    isCreator: false,
  },

  {
    plan: "Bussiness",
    price: 0,
    delay: 180,
    features: [
      { feature: "300 videos/month", typeImage: available, type: "Available" },
      {
        feature: "Storage size upto 1gb",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "1 month of storage",
        typeImage: available,
        type: "Available",
      },
      { feature: "3 min/video", typeImage: available, type: "Available" },
    ],
    isMonthly: true,
    isCreator: false,
  },
  {
    plan: "Pay as you Go",
    price: 29,
    delay: 120,
    features: [
      { feature: "30 videos/month", typeImage: available, type: "Available" },
      {
        feature: "Storage size upto 200 mb",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "1 month of storage",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "3 min/video",
        typeImage: notAvailable,
        type: "Not Available",
      },
    ],
    isMonthly: true,
    isCreator: true,
    Creator: "Good to Start",
  },
  {
    plan: "Pay as you Go",
    price: 49,
    delay: 120,
    features: [
      { feature: "30 videos/month", typeImage: available, type: "Available" },
      {
        feature: "Storage size upto 200 mb",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "1 month of storage",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "3 min/video",
        typeImage: notAvailable,
        type: "Not Available",
      },
    ],
    isMonthly: true,
    isCreator: true,
    Creator: "Emerging Creators",
  },
  {
    plan: "Pay as you Go",
    price: 99,
    delay: 120,
    features: [
      { feature: "30 videos/month", typeImage: available, type: "Available" },
      {
        feature: "Storage size upto 200 mb",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "1 month of storage",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "3 min/video",
        typeImage: notAvailable,
        type: "Not Available",
      },
    ],
    isMonthly: true,
    isCreator: true,
    Creator: "Emerging Creators",
  },
  {
    plan: "Pay as you Go",
    price: 149,
    delay: 120,
    features: [
      { feature: "30 videos/month", typeImage: available, type: "Available" },
      {
        feature: "Storage size upto 200 mb",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "1 month of storage",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "3 min/video",
        typeImage: notAvailable,
        type: "Not Available",
      },
    ],
    isMonthly: true,
    isCreator: true,
    Creator: "Emerging Creators",
  },
  {
    plan: "Pay as you Go",
    price: 199,
    delay: 120,
    features: [
      { feature: "30 videos/month", typeImage: available, type: "Available" },
      {
        feature: "Storage size upto 200 mb",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "1 month of storage",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "3 min/video",
        typeImage: notAvailable,
        type: "Not Available",
      },
    ],
    isMonthly: true,
    isCreator: true,
    Creator: "Emerging Creators",
  },
  {
    plan: "Pay as you Go",
    price: 299,
    delay: 120,
    features: [
      { feature: "30 videos/month", typeImage: available, type: "Available" },
      {
        feature: "Storage size upto 200 mb",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "1 month of storage",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "3 min/video",
        typeImage: notAvailable,
        type: "Not Available",
      },
    ],
    isMonthly: true,
    isCreator: true,
    Creator: "Pro Creators",
  },
  {
    plan: "Pay as you Go",
    price: 499,
    delay: 120,
    features: [
      { feature: "30 videos/month", typeImage: available, type: "Available" },
      {
        feature: "Storage size upto 200 mb",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "1 month of storage",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "3 min/video",
        typeImage: notAvailable,
        type: "Not Available",
      },
    ],
    isMonthly: true,
    isCreator: true,
    Creator: "Top Creators",
  },
  {
    plan: "Pay as you Go",
    price: 999,
    delay: 120,
    features: [
      { feature: "30 videos/month", typeImage: available, type: "Available" },
      {
        feature: "Storage size upto 200 mb",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "1 month of storage",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "3 min/video",
        typeImage: notAvailable,
        type: "Not Available",
      },
    ],
    isMonthly: true,
    isCreator: true,
    Creator: "Top Creators",
  },
  {
    plan: "Pay as you Go",
    price: 1299,
    delay: 120,
    features: [
      { feature: "30 videos/month", typeImage: available, type: "Available" },
      {
        feature: "Storage size upto 200 mb",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "1 month of storage",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "3 min/video",
        typeImage: notAvailable,
        type: "Not Available",
      },
    ],
    isMonthly: true,
    isCreator: true,
    Creator: "Top Creators",
  },
];

export default planData;
