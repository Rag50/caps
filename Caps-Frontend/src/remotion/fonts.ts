import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

export const loadFonts = async () => {
  await loadFont({
    family: "Inter",
    url: staticFile("fonts/Inter/Inter-VariableFont_opsz,wght.ttf"),
    weight: "100 900",
  });

  await loadFont({
    family: "Montserrat",
    url: staticFile("fonts/Montserrat/Montserrat-VariableFont_wght.ttf"),
    weight: "100 900",
  });

  await loadFont({
    family: "Oswald",
    url: staticFile("fonts/Oswald/Oswald-VariableFont_wght.ttf"),
    weight: "200 700",
  });

  await loadFont({
    family: "Playfair Display",
    url: staticFile(
      "fonts/Playfair_Display/PlayfairDisplay-VariableFont_wght.ttf"
    ),
    weight: "400 900",
  });

  await loadFont({
    family: "Jost",
    url: staticFile("fonts/Jost/Jost-VariableFont_wght.ttf"),
    weight: "100 900",
  });

  await loadFont({
    family: "Anton",
    url: staticFile("fonts/Anton/Anton-Regular.ttf"),
    weight: "400",
  });

  await loadFont({
    family: "Rubik Wet Paint",
    url: staticFile("fonts/Rubik_Wet_Paint/RubikWetPaint-Regular.ttf"),
    weight: "400",
  });

  await loadFont({
    family: "Black Han Sans",
    url: staticFile("fonts/Black_Han_Sans/BlackHanSans-Regular.ttf"),
    weight: "400",
  });

  await loadFont({
    family: "Bangers",
    url: staticFile("fonts/Bangers/Bangers-Regular.ttf"),
    weight: "400",
  });

  await loadFont({
    family: "Luckiest Guy",
    url: staticFile("fonts/Luckiest_Guy/LuckiestGuy-Regular.ttf"),
    weight: "400",
  });
};
