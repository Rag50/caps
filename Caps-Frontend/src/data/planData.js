import available from "../assets/pricing/available.png";

const planData = [
  {
    plan: "Trial",
    price: 0,
    delay: 60,
    features: [
      {
        feature: "3 Minutes Uploads",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "With Watermark",
        typeImage: available,
        type: "Available",
      },
      // {
      //   feature: "No watermark",
      //   typeImage: available,
      //   type: "Information",
      // },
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
    plan: "Pay As You Go",
    price: 29,
    usdprize: 1.99,
    delay: 120,
    validity: 30,
    features: [
      {
        feature: "20 Minute Uploads",
        typeImage: available,
        type: "Available",
        mins: 20,
      },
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
        feature: "Add Ai emojis",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Access to premium fonts",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "1080p / 4K Import & Export",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Unlimited video import size",
        typeImage: available,
        type: "Available",
      },
    ],
    isMonthly: true,
    isCreator: true,
    Creator: "Launch",
  },
  {
    plan: "Pay As You Go",
    price: 49,
    usdprize: 3.99,
    delay: 120,
    validity: 30,
    features: [
      {
        feature: "20 Minute Uploads",
        typeImage: available,
        type: "Available",
        mins: 20,
      },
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
        feature: "Ai emojis + premium fonts",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Up to 1080p Export",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "03-day storage",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "AI emoji sync",
        typeImage: available,
        type: "Available",
      },
    ],
    isMonthly: true,
    isCreator: true,
    Creator: "Edit",
  },
  {
    plan: "Pay As You Go",
    price: 99,
    usdprize: 5.99,
    delay: 120,
    validity: 45,
    features: [
      {
        feature: "60 Minute Uploads",
        typeImage: available,
        type: "Available",
        mins: 60,
      },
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
        feature: "Ai emojis + premium fonts",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Up to 1440p Export",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "03-day storage",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "AI emoji sync",
        typeImage: available,
        type: "Available",
      },
    ],
    isMonthly: true,
    isCreator: true,
    Creator: "Focuse",
  },
  {
    plan: "Pay As You Go",
    price: 149,
    usdprize: 7.99,
    delay: 120,
    validity: 45,
    features: [
      {
        feature: "110 Minute Uploads",
        typeImage: available,
        type: "Available",
        mins: 110,
      },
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
        feature: "Add Ai emojis",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Access to premium fonts",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "1080p / 4K Import & Export",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Unlimited video import size",
        typeImage: available,
        type: "Available",
      },
    ],
    isMonthly: true,
    isCreator: true,
    Creator: "Scale",
  },
  {
    plan: "Pay As You Go",
    price: 199,
    usdprize: 9.99,
    delay: 120,
    validity: 45,
    features: [
      {
        feature: "150 Minute Uploads",
        typeImage: available,
        type: "Available",
        mins: 150,
      },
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
        feature: "Add Ai emojis",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Access to premium fonts",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "1080p / 4K Import & Export",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Unlimited video import size",
        typeImage: available,
        type: "Available",
      },
    ],
    isMonthly: true,
    isCreator: true,
    Creator: "Amplify",
  },
  {
    plan: "Pay As You Go",
    price: 299,
    usdprize: 11.99,
    delay: 120,
    validity: 60,
    features: [
      {
        feature: "180 Minute Uploads",
        typeImage: available,
        type: "Available",
        mins: 180,
      },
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
        feature: "Ai emojis + premium fonts",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Up to 4k Export",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "03-day storage",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "AI emoji sync",
        typeImage: available,
        type: "Available",
      },
    ],
    isMonthly: true,
    isCreator: true,
    Creator: "Prestige",
  },
  {
    plan: "Pay As You Go",
    price: 599,
    usdprize: 14.99,
    delay: 120,
    validity: 90,
    features: [
      {
        feature: "450 Minute Uploads",
        typeImage: available,
        type: "Available",
        mins: 450,
      },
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
        feature: "Ai emojis + premium fonts",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Up to 4k Export",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "03-day storage",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "AI emoji sync",
        typeImage: available,
        type: "Available",
      },
    ],
    isMonthly: true,
    isCreator: true,
    Creator: "Vanguard",
  },
  {
    plan: "Pay As You Go",
    price: 999,
    usdprize: 17.99,
    delay: 120,
    validity: 120,
    features: [
      {
        feature: "800 Minute Uploads",
        typeImage: available,
        type: "Available",
        mins: 800,
      },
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
        feature: "Add Ai emojis",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Access to premium fonts",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "1080p / 4K Import & Export",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Unlimited video import size",
        typeImage: available,
        type: "Available",
      },
    ],
    isMonthly: true,
    isCreator: true,
    Creator: "Pinnacle",
  },
  {
    plan: "Pay As You Go",
    price: 1299,
    usdprize: 20.0,

    delay: 120,
    validity: 120,
    features: [
      {
        feature: "1000 Minute Uploads",
        typeImage: available,
        type: "Available",
        mins: 1000,
      },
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
        feature: "Ai emojis + premium fonts",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Up to 4k Export",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "03-day storage",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "AI emoji sync",
        typeImage: available,
        type: "Available",
      },
    ],
    isMonthly: true,
    isCreator: true,
    Creator: "Apex",
  },
];

export default planData;
