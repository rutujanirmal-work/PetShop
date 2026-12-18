# V1 "Meet our pets" breed photos (ChatGPT), split with scripts/split-pets-v1.mjs

Each prompt: "Generate a new image (no reference image needed). Wide landscape 16:9. Professional studio photo of FOUR separate <animals> in one straight row, evenly spaced with wide empty white gaps between them, none touching or overlapping, each fully visible, similar size, same ground line ... Completely isolated on a pure, flat, solid white background (#FFFFFF) ... No text, no logos, no watermark."

- Dogs (puppies): yellow Labrador, Golden Retriever, German Shepherd, Shih Tzu
  -> breeds-v1/labrador,breeds-v1/golden-retriever,breeds-v1/german-shepherd,breeds-v1/shih-tzu
- Cats (kittens): white Persian, Himalayan, Siamese, grey British Shorthair
  -> breeds-v1/persian,breeds-v1/himalayan,breeds-v1/siamese,breeds-v1/british-shorthair
- Birds, each on its own small wooden perch stand: pair of budgies, pair of lovebirds, one cockatiel, pair of zebra finches
  -> breeds-v1/budgie,breeds-v1/lovebird,breeds-v1/cockatiel,breeds-v1/finch
- Fish, each in its own small glass cube tank with white gravel: Oranda goldfish, Betta, Angelfish, Kohaku Koi
  -> breeds-v1/goldfish,breeds-v1/betta,breeds-v1/angelfish,breeds-v1/koi
- Small pets: red-eared slider, map turtle, Holland Lop rabbit, Lionhead rabbit
  -> breeds-v1/red-eared-slider,breeds-v1/map-turtle,breeds-v1/holland-lop,breeds-v1/lionhead

Example: node scripts/split-pets-v1.mjs "C:/Users/OMKAR/Downloads/petshop-v1-breeds-dogs.png" breeds-v1/labrador,...
