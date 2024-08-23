import available from "../assets/pricing/available.png";
import info from "../assets/pricing/info.png";
import notAvailable from "../assets/pricing/notAvailable.png";

const planData = [
  {
    plan: "Trial",
    price: 0,
    delay: 60,
    features: [
      { feature: "3 Min only", typeImage: available, type: "Available" },
      {
        feature: "1080p Export",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Watermark included",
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
      { feature: "20 Minute Uploads", typeImage: available, type: "Available" , mins: 20 },
      {
        feature: "No watermark",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Subtitle Animation",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Track Usage with a Dedicated Dashboard",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "1080p / 4K Import & Export",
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
      { feature: "40 Minute Uploads", typeImage: available, type: "Available", mins: 40 },
      {
        feature: "No watermark",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Subtitle Animation",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Track Usage with a Dedicated Dashboard",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "1080p / 4K Import & Export",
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
      { feature: "60 Minute Uploads", typeImage: available, type: "Available" , mins: 60 },
      {
        feature: "No watermark",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Subtitle Animation",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Track Usage with a Dedicated Dashboard",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "1080p / 4K Import & Export",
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
      { feature: "90 Minute Uploads", typeImage: available, type: "Available" , mins: 90 },
      {
        feature: "No watermark",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Subtitle Animation",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Track Usage with a Dedicated Dashboard",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "1080p / 4K Import & Export",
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
      { feature: "120 Minute Uploads", typeImage: available, type: "Available" , mins: 120 },
      {
        feature: "No watermark",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Subtitle Animation",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Track Usage with a Dedicated Dashboard",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "1080p / 4K Import & Export",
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
      { feature: "180 Minute Uploads", typeImage: available, type: "Available" , mins: 180 },
      {
        feature: "No watermark",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Subtitle Animation",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Track Usage with a Dedicated Dashboard",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "1080p / 4K Import & Export",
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
      { feature: "300 Minute Uploads", typeImage: available, type: "Available" , mins: 300 },
      {
        feature: "No watermark",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Subtitle Animation",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Track Usage with a Dedicated Dashboard",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "1080p / 4K Import & Export",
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
      { feature: "600 Minute Uploads", typeImage: available, type: "Available" , mins: 600  },
      {
        feature: "No watermark",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Subtitle Animation",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Track Usage with a Dedicated Dashboard",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "1080p / 4K Import & Export",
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
      { feature: "900 Minute Uploads", typeImage: available, type: "Available", mins: 900  },
      {
        feature: "No watermark",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Subtitle Animation",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Track Usage with a Dedicated Dashboard",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "1080p / 4K Import & Export",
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
