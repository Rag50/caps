import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

export const loadFonts = async () => {
  await loadFont({
    family: "Anton",
    url: staticFile("fonts/Anton/Anton-Regular.ttf"),
  });

  await loadFont({
    family: "Bangers",
    url: staticFile("fonts/Bangers/Bangers-Regular.ttf"),
  });

  await loadFont({
    family: "Black Han Sans",
    url: staticFile("fonts/Black_Han_Sans/BlackHanSans-Regular.ttf"),
  });

  await loadFont({
    family: "Inter",
    url: staticFile("fonts/Inter/static/Inter_24pt-Black.ttf"),
  });

  await loadFont({
    family: "Jost",
    url: staticFile("fonts/Jost/Jost-VariableFont_wght.ttf"),
  });

  await loadFont({
    family: "Montserrat",
    url: staticFile("fonts/Montserrat/Montserrat-VariableFont_wght.ttf"),
  });

  await loadFont({
    family: "Oswald",
    url: staticFile("fonts/Oswald/Oswald-VariableFont_wght.ttf"),
  });

  await loadFont({
    family: "Playfair Display",
    url: staticFile(
      "fonts/Playfair_Display/PlayfairDisplay-VariableFont_wght.ttf"
    ),
  });

  // await loadFont({
  //   family: "Rubik One",
  //   url: staticFile("fonts/Rubik_One/RubikOne-Regular.ttf"),
  // });

  await loadFont({
    family: "Rubik Wet Paint",
    url: staticFile("fonts/Rubik_Wet_Paint/RubikWetPaint-Regular.ttf"),
  });

    await loadFont({
    family: "Rubik Glitch",
    url: staticFile("fonts/Rubik_Glitch/RubikGlitch-Regular.ttf"),
    });

  await loadFont({
    family: "Luckiest Guy",
    url: staticFile("fonts/Luckiest_Guy/LuckiestGuy-Regular.ttf"),
  });

  await loadFont({
    family: "Back Wild",
    url: staticFile("fonts/BackWild.woff2"),
  });

  await loadFont({
    family: "Shrikhand",
    url: staticFile("fonts/Shrikhand/Shrikhand-Regular.ttf"),
  });
  
  await loadFont({
    family: "Shrikhand",
    url: staticFile("fonts/Shrikhand/Shrikhand-Regular.ttf"),
  });

  await loadFont({
    family: "Futura LT Pro",
    url: staticFile("fonts/Futura/FuturaLTProXBold.otf"),
  });

  await loadFont({
    family: "Cinzel",
    url: staticFile("fonts/Cinzel/Cinzel-Bold.ttf"),
  });
  
};


