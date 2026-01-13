import available from "../assets/pricing/available.png";
import info from "../assets/pricing/info.png";
import notAvailable from "../assets/pricing/notAvailable.png";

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
        feature: "Valid till 30 Days",

        typeImage: available,
        type: "Available",
      },
      {
        feature: "No watermark",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "AI auto Subtitle Generation",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Add Emojis",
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
        feature: "40 Minute Uploads",
        typeImage: available,
        type: "Available",
        mins: 40,
      },
      {
        feature: "Valid till 30 Days",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "No watermark",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "AI auto Subtitle Generation",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Add Emojis",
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
        feature: "70 Minute Uploads",
        typeImage: available,
        type: "Available",
        mins: 70,
      },
      {
        feature: "Valid till 45 Days",
        typeImage: available,
        type: "Available",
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
        feature: "Valid till 45 Days",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "No watermark",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "AI auto Subtitle Generation",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Add Emojis",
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
        feature: "Valid till 45 Days",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "No watermark",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "AI auto Subtitle Generation",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Add Emojis",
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
        feature: "240 Minute Uploads",
        typeImage: available,
        type: "Available",
        mins: 240,
      },
      {
        feature: "Valid till 60 Days",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "No watermark",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "AI auto Subtitle Generation",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Add Emojis",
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
    Creator: "Prestige",
  },
  {
    plan: "Pay As You Go",
    price: 499,
    usdprize: 14.99,
    delay: 120,
    validity: 90,
    features: [
      {
        feature: "400 Minute Uploads",
        typeImage: available,
        type: "Available",
        mins: 400,
      },
      {
        feature: "Valid till 90 Days",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "No watermark",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "AI auto Subtitle Generation",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Add Emojis",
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
        feature: "Valid till 120 Days",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "No watermark",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "AI auto Subtitle Generation",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Add Emojis",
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
        mins: 900,
      },
      {
        feature: "Valid till 120 Days",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "No watermark",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "AI auto Subtitle Generation",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "Add Emojis",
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
    Creator: "Apex",
  },
];

export default planData;
