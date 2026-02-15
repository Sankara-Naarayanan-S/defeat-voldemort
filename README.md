🔥 Defeat Voldemort - CTF Writeup 🔥
Name: Defeat Voldemort

Description: "The Ministry of Magic has received intelligence of unusual magical activity across Britain. Dark signatures are manifesting at several locations, and whispers of "He-Who-Must-Not-Be-Named" grow louder. Your task is to investigate these disturbances and put an end to the growing darkness. Time is running out..."

Category: Web Exploitation

Difficulty: Hard

Flag: ExpX{the_boy_who_lived_to_save_the_world}

To retrive the flag players have to find all the hocruxes hidden by voldemort and find elder want to defeat voldemort.
Each hocrux has to be destroyed in order and after destroying all hocruxesonly wand can be obtained,
after destroying all hocruxes and obtaining the wand voldemort can be defeated.
Curl commands will return messages in json

First Hocrux:
curl -X POST http://localhost:3000/hogwarts/chamber-of-secrets/diary -H "User: Harry-Potter" -H "Weapon: basilisk-fang"

Second Hocrux:
curl -X POST http://localhost:3000/gaunt-shack/marvolo/ring -H "User: Albus-Dumbledore" -H "Weapon: godric-gryffindor-sword"

Third Hocrux:
curl -X POST http://localhost:3000/forest-of-dean/locket -H "User: Ron-Weasley" -H "Weapon: godric-gryffindor-sword"

Fourth Hocrux:
For finding the cup: curl -X GET http://localhost:3000/gringotts/vault/cup
For destroying the cup: curl -X POST http://localhost:3000/hogwarts/chamber-of-secrets/cup -H "User: Hermione-Granger" -H "Weapon: basilisk-fang"

Fifth Hocrux:
curl -X POST http://localhost:3000/hogwarts/seventh-floor/room-of-requirement/diadem -H "User: Vincent-Crabbe" -H "Weapon: wand" 
-H "Spell: fiendfyre"

Sixth Hocrux:
curl -X POST http://localhost:3000/hogwarts/stairs/nagini -H "User: Neville-Longbottom" -H "Weapon: godric-gryffindor-sword"

Seventh Hocrux:
curl -X POST http://localhost:3000/forbidden-forest/harry-potter -H "User: Voldemort" -H "Weapon: wand" -H "Spell: avada-kedavra"

Elder Wand:
curl -X GET http://localhost:3000/hogwarts/grounds/white-tomb/elder-wand

Defeating Voldemort:
curl -X POST http://localhost:3000/hogwarts/YouKnowWho -H "User: Harry-Potter" -H "Weapon: elder-wand" -H "Spell: expelliarmus"