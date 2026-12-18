# V1 "Shop by pet" photos (ChatGPT), split with scripts/split-pets-v1.mjs

A (dogs, cats, birds, fish): "Generate a new image (no reference image needed). Wide landscape 16:9. Professional studio photo of FOUR separate pets standing in one straight row, evenly spaced with wide empty white gaps between them, none touching or overlapping ... 1) a fluffy Siberian husky puppy sitting, 2) a grey British shorthair cat sitting, 3) two colourful lovebirds perched together on a short natural wooden branch stand, 4) a round glass fishbowl with water and two orange goldfish. Completely isolated on a pure, flat, solid white background (#FFFFFF) ... No text, no logos, no watermark."
-> node scripts/split-pets-v1.mjs petshop-v1-aisles-a.png dogs,cats,birds,fish

B (turtles, rabbits): same wording with a red-eared slider turtle, a white fluffy rabbit (and a calf, which is NOT used)
-> node scripts/split-pets-v1.mjs <cleaned png> turtles,rabbits,cattle 590,910  (then the calf files were deleted; a stray speck on the rabbit tile was painted out)

Cattle feed (square): beige woven feed sack with a green band, open at the top with pellets, a pile of pellets and a steel bowl, no text, on pure white.
-> node scripts/split-pets-v1.mjs petshop-v1-cattle-feed.png cattle 1250
