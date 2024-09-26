import React, { useEffect, useRef } from "react";
import Marquee from "react-fast-marquee";
function LazyVideo({ src }) {
  const videoRef = useRef();

  // useEffect(() => {
  //   const observer = new IntersectionObserver(
  //     ([entry]) => {
  //       if (entry.isIntersecting) {
  //         videoRef.current.play();
  //       } else {
  //         videoRef.current.pause();
  //       }
  //     },
  //     { threshold: 0.5 }
  //   );

  //   if (videoRef.current) {
  //     observer.observe(videoRef.current);
  //   }

  //   return () => {
  //     if (videoRef.current) {
  //       observer.unobserve(videoRef.current);
  //     }
  //   };
  // }, []);

  return (
    <video
      ref={videoRef}
      className="md:w-[170px] md:h-[303px] w-[105px] h-[186px] object-cover rounded-lg"
      loop
      muted
      playsInline
    >
      <source src={src} type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  );
}

export default function ImageList() {
  const slides = [
   "https://capsaiassets.s3.ap-south-1.amazonaws.com/testvideos/Cloudinary_uidxcf_1_1_1_yixmuq%20%281%29.mp4?response-content-disposition=inline&X-Amz-Security-Token=IQoJb3JpZ2luX2VjENH%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCmFwLXNvdXRoLTEiRzBFAiEA7QOqzOJPfMhRPPYIa3H7fNqpK%2FPiJm6%2FEV5wMyW1qfgCIH3WpnIyxKKLykraSDoRrwvImxJN0KRnndH1AOToF4sqKuQCCBoQABoMNjU0NjU0NjA4MzczIgzl5IJwAMK65kFETqEqwQK0rX9eGfBDDKfd6MnL1xO2w%2FlX0h0L4Rt4mSZs%2F7ALVl7p2R2JWv3L0xluN7rMJ%2F8J4zUxt6Rzzlt1hm7FgZYLUGZvEjuSotW0nxzp5tHQWS2bJSty8d4de98Sm2D0M7BSU%2B2xu8PB4yftTIQSVi3qhq3w54nczfhdjVGWbB2vRHIZvYc7WV%2FLE2Qi%2Bm2JxblMqZo794pnX6dWlfMVzYgpzeGuNvmR1zMMDrWkt%2FTaPkEKDzoybfIfM4lbJMGrZO8lIEcRFHSUZlg7du2aDaxKrywlTpH1eyehtJQLoaiAH5uvWdcFu1bE%2Ft4ms30gj%2Fa4qplmM%2B5NAd75E%2Ff6OQitd3FD4zxOe5BuULLGEc0wrcgUfKa1Kjij38jP2PRCisHNf4DXZkx%2B23aVqcQLC%2FlCmUDSk1%2FVKtpp90DKnQnnWyswra3WtwY6swLmCSZsqR%2Fx8FM8xugOJ2C7%2B0S%2FcRbT5KF028R4O9%2FhTVoFrsd0%2F4TaSb46HpSUTYa6ajnaF6jQoXesLT7rg7eh56w6kVH7cdPXCaLeQeALc5c4G1hP5ZBlyF0dyNP1n874q9sCtInJIlRZSo7RupGd1c%2Bz6LyETf92iES1FDEJ6lmr%2FXBUbtJusiYC%2FAiveMEDavgbYOfXppTCFXkH%2BKkItfUVQXvbzzEkgDf9F1Cdqhq9bH%2B28T8uqtwxCqW%2Bk7rOSGGguu%2BIyfxXIlkTV28SjOHgXRz0KadERwtlJsRDsGRsGmZ8%2F4V7nqRx4Trui2vbINijS0Bmz0T27hUCFxagxJC4Ia0norY64dfBcaFzGRZy6baOvFiccdFcokrTLdKhS%2BHkdfQdYoWh%2F6PZ8KTVFNuU&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Date=20240926T180929Z&X-Amz-SignedHeaders=host&X-Amz-Expires=300&X-Amz-Credential=ASIAZQ3DUSP2SSU6OSY5%2F20240926%2Fap-south-1%2Fs3%2Faws4_request&X-Amz-Signature=0062b62435e7f4b53834c5217fad1e14103969245c166362eb0af43637d0c0ab",
   "https://capsaiassets.s3.ap-south-1.amazonaws.com/testvideos/Haramkor%20%282%29%20%281%29%20%281%29%20%281%29.mp4?response-content-disposition=inline&X-Amz-Security-Token=IQoJb3JpZ2luX2VjENH%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCmFwLXNvdXRoLTEiRzBFAiEA7QOqzOJPfMhRPPYIa3H7fNqpK%2FPiJm6%2FEV5wMyW1qfgCIH3WpnIyxKKLykraSDoRrwvImxJN0KRnndH1AOToF4sqKuQCCBoQABoMNjU0NjU0NjA4MzczIgzl5IJwAMK65kFETqEqwQK0rX9eGfBDDKfd6MnL1xO2w%2FlX0h0L4Rt4mSZs%2F7ALVl7p2R2JWv3L0xluN7rMJ%2F8J4zUxt6Rzzlt1hm7FgZYLUGZvEjuSotW0nxzp5tHQWS2bJSty8d4de98Sm2D0M7BSU%2B2xu8PB4yftTIQSVi3qhq3w54nczfhdjVGWbB2vRHIZvYc7WV%2FLE2Qi%2Bm2JxblMqZo794pnX6dWlfMVzYgpzeGuNvmR1zMMDrWkt%2FTaPkEKDzoybfIfM4lbJMGrZO8lIEcRFHSUZlg7du2aDaxKrywlTpH1eyehtJQLoaiAH5uvWdcFu1bE%2Ft4ms30gj%2Fa4qplmM%2B5NAd75E%2Ff6OQitd3FD4zxOe5BuULLGEc0wrcgUfKa1Kjij38jP2PRCisHNf4DXZkx%2B23aVqcQLC%2FlCmUDSk1%2FVKtpp90DKnQnnWyswra3WtwY6swLmCSZsqR%2Fx8FM8xugOJ2C7%2B0S%2FcRbT5KF028R4O9%2FhTVoFrsd0%2F4TaSb46HpSUTYa6ajnaF6jQoXesLT7rg7eh56w6kVH7cdPXCaLeQeALc5c4G1hP5ZBlyF0dyNP1n874q9sCtInJIlRZSo7RupGd1c%2Bz6LyETf92iES1FDEJ6lmr%2FXBUbtJusiYC%2FAiveMEDavgbYOfXppTCFXkH%2BKkItfUVQXvbzzEkgDf9F1Cdqhq9bH%2B28T8uqtwxCqW%2Bk7rOSGGguu%2BIyfxXIlkTV28SjOHgXRz0KadERwtlJsRDsGRsGmZ8%2F4V7nqRx4Trui2vbINijS0Bmz0T27hUCFxagxJC4Ia0norY64dfBcaFzGRZy6baOvFiccdFcokrTLdKhS%2BHkdfQdYoWh%2F6PZ8KTVFNuU&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Date=20240926T180946Z&X-Amz-SignedHeaders=host&X-Amz-Expires=300&X-Amz-Credential=ASIAZQ3DUSP2SSU6OSY5%2F20240926%2Fap-south-1%2Fs3%2Faws4_request&X-Amz-Signature=26db99710a12630a9304a3145189e99930b3bdd8ad9398887729d79d0380ebba",
   "https://capsaiassets.s3.ap-south-1.amazonaws.com/testvideos/MAin_mp4_2_lavexk_jitmhz_1_1_1_b6qh1e.mp4?response-content-disposition=inline&X-Amz-Security-Token=IQoJb3JpZ2luX2VjENH%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCmFwLXNvdXRoLTEiRzBFAiEA7QOqzOJPfMhRPPYIa3H7fNqpK%2FPiJm6%2FEV5wMyW1qfgCIH3WpnIyxKKLykraSDoRrwvImxJN0KRnndH1AOToF4sqKuQCCBoQABoMNjU0NjU0NjA4MzczIgzl5IJwAMK65kFETqEqwQK0rX9eGfBDDKfd6MnL1xO2w%2FlX0h0L4Rt4mSZs%2F7ALVl7p2R2JWv3L0xluN7rMJ%2F8J4zUxt6Rzzlt1hm7FgZYLUGZvEjuSotW0nxzp5tHQWS2bJSty8d4de98Sm2D0M7BSU%2B2xu8PB4yftTIQSVi3qhq3w54nczfhdjVGWbB2vRHIZvYc7WV%2FLE2Qi%2Bm2JxblMqZo794pnX6dWlfMVzYgpzeGuNvmR1zMMDrWkt%2FTaPkEKDzoybfIfM4lbJMGrZO8lIEcRFHSUZlg7du2aDaxKrywlTpH1eyehtJQLoaiAH5uvWdcFu1bE%2Ft4ms30gj%2Fa4qplmM%2B5NAd75E%2Ff6OQitd3FD4zxOe5BuULLGEc0wrcgUfKa1Kjij38jP2PRCisHNf4DXZkx%2B23aVqcQLC%2FlCmUDSk1%2FVKtpp90DKnQnnWyswra3WtwY6swLmCSZsqR%2Fx8FM8xugOJ2C7%2B0S%2FcRbT5KF028R4O9%2FhTVoFrsd0%2F4TaSb46HpSUTYa6ajnaF6jQoXesLT7rg7eh56w6kVH7cdPXCaLeQeALc5c4G1hP5ZBlyF0dyNP1n874q9sCtInJIlRZSo7RupGd1c%2Bz6LyETf92iES1FDEJ6lmr%2FXBUbtJusiYC%2FAiveMEDavgbYOfXppTCFXkH%2BKkItfUVQXvbzzEkgDf9F1Cdqhq9bH%2B28T8uqtwxCqW%2Bk7rOSGGguu%2BIyfxXIlkTV28SjOHgXRz0KadERwtlJsRDsGRsGmZ8%2F4V7nqRx4Trui2vbINijS0Bmz0T27hUCFxagxJC4Ia0norY64dfBcaFzGRZy6baOvFiccdFcokrTLdKhS%2BHkdfQdYoWh%2F6PZ8KTVFNuU&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Date=20240926T181038Z&X-Amz-SignedHeaders=host&X-Amz-Expires=300&X-Amz-Credential=ASIAZQ3DUSP2SSU6OSY5%2F20240926%2Fap-south-1%2Fs3%2Faws4_request&X-Amz-Signature=6ef68a935b88e2e1fe60074262da689d83cf8a08ed5c5f85c119c106056006b5",
   "https://capsaiassets.s3.ap-south-1.amazonaws.com/testvideos/MAin_mp4_3_lgho4a_xnldoa_1_1_ltkro7.mp4?response-content-disposition=inline&X-Amz-Security-Token=IQoJb3JpZ2luX2VjENH%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCmFwLXNvdXRoLTEiRzBFAiEA7QOqzOJPfMhRPPYIa3H7fNqpK%2FPiJm6%2FEV5wMyW1qfgCIH3WpnIyxKKLykraSDoRrwvImxJN0KRnndH1AOToF4sqKuQCCBoQABoMNjU0NjU0NjA4MzczIgzl5IJwAMK65kFETqEqwQK0rX9eGfBDDKfd6MnL1xO2w%2FlX0h0L4Rt4mSZs%2F7ALVl7p2R2JWv3L0xluN7rMJ%2F8J4zUxt6Rzzlt1hm7FgZYLUGZvEjuSotW0nxzp5tHQWS2bJSty8d4de98Sm2D0M7BSU%2B2xu8PB4yftTIQSVi3qhq3w54nczfhdjVGWbB2vRHIZvYc7WV%2FLE2Qi%2Bm2JxblMqZo794pnX6dWlfMVzYgpzeGuNvmR1zMMDrWkt%2FTaPkEKDzoybfIfM4lbJMGrZO8lIEcRFHSUZlg7du2aDaxKrywlTpH1eyehtJQLoaiAH5uvWdcFu1bE%2Ft4ms30gj%2Fa4qplmM%2B5NAd75E%2Ff6OQitd3FD4zxOe5BuULLGEc0wrcgUfKa1Kjij38jP2PRCisHNf4DXZkx%2B23aVqcQLC%2FlCmUDSk1%2FVKtpp90DKnQnnWyswra3WtwY6swLmCSZsqR%2Fx8FM8xugOJ2C7%2B0S%2FcRbT5KF028R4O9%2FhTVoFrsd0%2F4TaSb46HpSUTYa6ajnaF6jQoXesLT7rg7eh56w6kVH7cdPXCaLeQeALc5c4G1hP5ZBlyF0dyNP1n874q9sCtInJIlRZSo7RupGd1c%2Bz6LyETf92iES1FDEJ6lmr%2FXBUbtJusiYC%2FAiveMEDavgbYOfXppTCFXkH%2BKkItfUVQXvbzzEkgDf9F1Cdqhq9bH%2B28T8uqtwxCqW%2Bk7rOSGGguu%2BIyfxXIlkTV28SjOHgXRz0KadERwtlJsRDsGRsGmZ8%2F4V7nqRx4Trui2vbINijS0Bmz0T27hUCFxagxJC4Ia0norY64dfBcaFzGRZy6baOvFiccdFcokrTLdKhS%2BHkdfQdYoWh%2F6PZ8KTVFNuU&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Date=20240926T181052Z&X-Amz-SignedHeaders=host&X-Amz-Expires=300&X-Amz-Credential=ASIAZQ3DUSP2SSU6OSY5%2F20240926%2Fap-south-1%2Fs3%2Faws4_request&X-Amz-Signature=b233227cb3bb51b634228da6f0f23c85ee36a31dd2499e766f818fa0dadc37c9",
   "https://capsaiassets.s3.ap-south-1.amazonaws.com/testvideos/MAin_mp4_cca52o_vjctn2_1_1_asuwav.mp4?response-content-disposition=inline&X-Amz-Security-Token=IQoJb3JpZ2luX2VjENH%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCmFwLXNvdXRoLTEiRzBFAiEA7QOqzOJPfMhRPPYIa3H7fNqpK%2FPiJm6%2FEV5wMyW1qfgCIH3WpnIyxKKLykraSDoRrwvImxJN0KRnndH1AOToF4sqKuQCCBoQABoMNjU0NjU0NjA4MzczIgzl5IJwAMK65kFETqEqwQK0rX9eGfBDDKfd6MnL1xO2w%2FlX0h0L4Rt4mSZs%2F7ALVl7p2R2JWv3L0xluN7rMJ%2F8J4zUxt6Rzzlt1hm7FgZYLUGZvEjuSotW0nxzp5tHQWS2bJSty8d4de98Sm2D0M7BSU%2B2xu8PB4yftTIQSVi3qhq3w54nczfhdjVGWbB2vRHIZvYc7WV%2FLE2Qi%2Bm2JxblMqZo794pnX6dWlfMVzYgpzeGuNvmR1zMMDrWkt%2FTaPkEKDzoybfIfM4lbJMGrZO8lIEcRFHSUZlg7du2aDaxKrywlTpH1eyehtJQLoaiAH5uvWdcFu1bE%2Ft4ms30gj%2Fa4qplmM%2B5NAd75E%2Ff6OQitd3FD4zxOe5BuULLGEc0wrcgUfKa1Kjij38jP2PRCisHNf4DXZkx%2B23aVqcQLC%2FlCmUDSk1%2FVKtpp90DKnQnnWyswra3WtwY6swLmCSZsqR%2Fx8FM8xugOJ2C7%2B0S%2FcRbT5KF028R4O9%2FhTVoFrsd0%2F4TaSb46HpSUTYa6ajnaF6jQoXesLT7rg7eh56w6kVH7cdPXCaLeQeALc5c4G1hP5ZBlyF0dyNP1n874q9sCtInJIlRZSo7RupGd1c%2Bz6LyETf92iES1FDEJ6lmr%2FXBUbtJusiYC%2FAiveMEDavgbYOfXppTCFXkH%2BKkItfUVQXvbzzEkgDf9F1Cdqhq9bH%2B28T8uqtwxCqW%2Bk7rOSGGguu%2BIyfxXIlkTV28SjOHgXRz0KadERwtlJsRDsGRsGmZ8%2F4V7nqRx4Trui2vbINijS0Bmz0T27hUCFxagxJC4Ia0norY64dfBcaFzGRZy6baOvFiccdFcokrTLdKhS%2BHkdfQdYoWh%2F6PZ8KTVFNuU&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Date=20240926T181109Z&X-Amz-SignedHeaders=host&X-Amz-Expires=300&X-Amz-Credential=ASIAZQ3DUSP2SSU6OSY5%2F20240926%2Fap-south-1%2Fs3%2Faws4_request&X-Amz-Signature=26a672d6500cd945143ec22d60383039c85715329df5a0357a26a8fb37166d9a"
  ];

  return (
    <div className="flex justify-center gap-1 sm:gap-3 sm:w-[100%] md:w-[130%] lg:w-[80%] px-1 md:px-0">
      <div className="md:mt-20 mt-5">
        <div className="relative overflow-hidden w-full">
          <Marquee>
            {slides.map((slide, index) => (
              <div
                key={index}
                style={{
                  margin: "0 10px",
                  marginTop: index % 2 === 1 ? "90px" : "0",
                }}
              >
                <LazyVideo src={slide} />
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </div>
  );
}
