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
      { feature: "20 min", typeImage: available, type: "Available" , mins: 20 },
      {
        feature: "No watermark",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Premium fonts",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Track Usage",
        typeImage: available,
        type: "Available",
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
      { feature: "40 min", typeImage: available, type: "Available", mins: 40 },
      {
        feature: "No watermark",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Premium fonts",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Track Usage",
        typeImage: available,
        type: "Available",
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
      { feature: "60 min", typeImage: available, type: "Available" , mins: 60 },
      {
        feature: "No watermark",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Premium fonts",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Track Usage",
        typeImage: available,
        type: "Available",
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
      { feature: "90 min", typeImage: available, type: "Available" , mins: 90 },
      {
        feature: "No watermark",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Premium fonts",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Track Usage",
        typeImage: available,
        type: "Available",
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
      { feature: "120 min", typeImage: available, type: "Available" , mins: 120 },
      {
        feature: "No watermark",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Premium fonts",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Track Usage",
        typeImage: available,
        type: "Available",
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
      { feature: "180 min", typeImage: available, type: "Available" , mins: 180 },
      {
        feature: "No watermark",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Premium fonts",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Track Usage",
        typeImage: available,
        type: "Available",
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
      { feature: "300 min", typeImage: available, type: "Available" , mins: 300 },
      {
        feature: "No watermark",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Premium fonts",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Track Usage",
        typeImage: available,
        type: "Available",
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
      { feature: "600 min", typeImage: available, type: "Available" , mins: 600  },
      {
        feature: "No watermark",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Premium fonts",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Track Usage",
        typeImage: available,
        type: "Available",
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
      { feature: "900 min", typeImage: available, type: "Available", mins: 900  },
      {
        feature: "No watermark",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Premium fonts",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Track Usage",
        typeImage: available,
        type: "Available",
      },
    ],
    isMonthly: true,
    isCreator: true,
    Creator: "Top Creators",
  },
];

export default planData;
