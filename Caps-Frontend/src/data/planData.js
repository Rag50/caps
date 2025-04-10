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
        feature: "20 Minutes Uploads",
        typeImage: available,
        type: "Available",
      },
      {
        feature: "First 10 mins – no watermark*",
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
  // {
  //   plan: "Pay As You Go",
  //   price: 29,
  //   delay: 120,
  //   validity: 30,
  //   features: [
  //     {
  //       feature: "20 Minute Uploads",
  //       typeImage: available,
  //       type: "Available",
  //       mins: 20,
  //     },
  //     {
  //       feature: "Valid till 30 Days",

  //       typeImage: available,
  //       type: "Available",
  //     },
  //     {
  //       feature: "No watermark",
  //       typeImage: available,
  //       type: "Available",
  //     },
  //     {
  //       feature: "AI auto Subtitle Generation",
  //       typeImage: available,
  //       type: "Available",
  //     },
  //     {
  //       feature: "Add Emojis",
  //       typeImage: available,
  //       type: "Available",
  //     },
  //     {
  //       feature: "1080p / 4K Import & Export",
  //       typeImage: available,
  //       type: "Available",
  //     },
  //   ],
  //   isMonthly: true,
  //   isCreator: true,
  //   Creator: "Good to Start",
  // },
  {
    plan: "Pay As You Go",
    price: 49,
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
    ],
    isMonthly: true,
    isCreator: true,
    Creator: "Emerging Creators",
  },
  {
    plan: "Pay As You Go",
    price: 99,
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
    ],
    isMonthly: true,
    isCreator: true,
    Creator: "Emerging Creators",
  },
  {
    plan: "Pay As You Go",
    price: 149,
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
    ],
    isMonthly: true,
    isCreator: true,
    Creator: "Emerging Creators",
  },
  {
    plan: "Pay As You Go",
    price: 199,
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
    ],
    isMonthly: true,
    isCreator: true,
    Creator: "Emerging Creators",
  },
  {
    plan: "Pay As You Go",
    price: 299,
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
    ],
    isMonthly: true,
    isCreator: true,
    Creator: "Pro Creators",
  },
  {
    plan: "Pay As You Go",
    price: 499,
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
    ],
    isMonthly: true,
    isCreator: true,
    Creator: "Top Creators",
  },
  {
    plan: "Pay As You Go",
    price: 999,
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
    ],
    isMonthly: true,
    isCreator: true,
    Creator: "Top Creators",
  },
  {
    plan: "Pay As You Go",
    price: 1299,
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
    ],
    isMonthly: true,
    isCreator: true,
    Creator: "Top Creators",
  },
];

export default planData;
