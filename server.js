// ===================================
// HORCRUX HUNT CTF CHALLENGE
// Complete Server - JSON Only
// ===================================

const express = require('express');
const app = express();
const cors = require('cors');

// Middleware
app.use(cors());
app.use(express.json());

// ===================================
// PROGRESS TRACKING
// ===================================
// In-memory storage (resets on restart)
let destroyedHorcruxes = [];
let hasWand = false;

// Helper function to check if previous destroyed
const checkPrevious = (num) => {
  if (num === 1) return true; // First horcrux always accessible
  return destroyedHorcruxes.includes(num - 1);
};

// ===================================
// HORCRUX 1: Tom Riddle's Diary
// ===================================
app.post('/hogwarts/chamber-of-secrets/diary', (req, res) => {
  const headers = req.headers;
  
  // Check if already destroyed
  if (destroyedHorcruxes.includes(1)) {
    return res.json({ 
      message: "This horcrux has already been destroyed."
    });
  }
  
  // Check correct headers
  if (headers.user === 'Harry-Potter' && headers.weapon === 'basilisk-fang') {
    destroyedHorcruxes.push(1);
    return res.json({
      message: "The diary screams and leaks ink. Tom Riddle's memory fades into nothing."
    });
  }
  
  // Wrong headers
  res.json({ 
    message: "Nothing happens. The diary remains dark and threatening."
  });
});

// ===================================
// HORCRUX 2: Marvolo's Ring
// ===================================
app.post('/gaunt-shack/marvolo/ring', (req, res) => {
  // Check if previous horcrux destroyed
  if (!checkPrevious(2)) {
    return res.status(404).json({
      message: "The Gaunt shack appears abandoned and empty."
    });
  }
  
  if (destroyedHorcruxes.includes(2)) {
    return res.json({
      message: "The ring has already been destroyed."
    });
  }
  
  const headers = req.headers;
  if (headers.user === 'Albus-Dumbledore' && headers.weapon === 'godric-gryffindor-sword') {
    destroyedHorcruxes.push(2);
    return res.json({
      message: "The ring cracks! Your hand blackens and withers, but the horcrux is destroyed."
    });
  }
  
  res.json({
     
    message: "The ring whispers temptingly, promising power..."
  });
});

// ===================================
// HORCRUX 3: Slytherin's Locket (Real one - Forest of Dean)
// ===================================
app.post('/forest-of-dean/locket', (req, res) => {
  // Check if previous horcrux destroyed (Ring)
  if (!checkPrevious(3)) {
    return res.status(404).json({
      message: "The Forest of Dean is shrouded in mist. You cannot find your way."
    });
  }
  
  if (destroyedHorcruxes.includes(3)) {
    return res.json({
       
      message: "The locket has already been destroyed. Its whispers are silenced forever."
    });
  }
  
  const headers = req.headers;
  
  // Check correct headers (Ron with Gryffindor's sword)
  if (headers.user === 'Ron-Weasley' && headers.weapon === 'godric-gryffindor-sword') {
    destroyedHorcruxes.push(3);
    return res.json({
      
      message: "The sword plunges into the locket! It screams and falls silent. Ron has destroyed the locket just as it showed him his worst fear - that he will never be good enough."
    });
  }
  
  // Wrong headers - atmospheric responses
  if (headers.user === 'Harry-Potter') {
    return res.json({
       
      message: "The locket tightens around Harry's neck, choking him. It shows him visions of Voldemort victorious."
    });
  }
  
  if (headers.user === 'Hermione-Granger') {
    return res.json({
       
      message: "The locket whispers cruel words about your parents, about your blood status about your parents being mudbloods. Tears stream down your face."
    });
  }
  
  // Default wrong headers response
  res.json({
    
    message: "The locket hangs heavy around your neck, whispering your deepest fears. You cannot destroy it."
  });
});

// ===================================
// HORCRUX 4: FIND the Cup (Gringotts)
// ===================================
app.get('/gringotts/vault/cup', (req, res) => {
  // Check if previous horcrux destroyed (Locket)
  if (!checkPrevious(4)) {
    return res.status(404).json({
      message: "The Gringotts vault remains sealed. Goblin guards block your path."
    });
  }
  
  if (destroyedHorcruxes.includes(4)) {
    return res.json({
      
      message: "The cup has already been destroyed."
    });
  }
  
  // This is just a GET - they find it but can't destroy here
  res.json({
    
    message: "You find Helga Hufflepuff's cup in Bellatrix's vault! It glows with dark magic. But you remember a place full of Secrets holds the answer..."
  });
});

// ===================================
// HORCRUX 4: DESTROY the Cup (Chamber of Secrets)
// ===================================
app.post('/hogwarts/chamber-of-secrets/cup', (req, res) => {
  // Check if previous horcrux destroyed (Locket)
  if (!checkPrevious(4)) {
    return res.status(404).json({
      message: "The Chamber of Secrets remains sealed. You must find the entrance."
    });
  }
  
  if (destroyedHorcruxes.includes(4)) {
    return res.json({   
      message: "The cup has already been destroyed."
    });
  }
  
  const headers = req.headers;
  
  // Check correct headers (Hermione with basilisk fang)
  if (headers.user === 'Hermione-Granger' && headers.weapon === 'basilisk-fang') {
    destroyedHorcruxes.push(4);
    return res.json({

      message: "In the Chamber of Secrets, Hermione plunges the basilisk fang into Hufflepuff's cup! It screams and melts into gold. Another horcrux destroyed!"
        
    });
  }
  
  res.json({
    
    message: "The cup sits in the Chamber, pulsing with dark magic. The right person with the right weapon must destroy it."
  });
});


// ===================================
// HORCRUX 5: Ravenclaw's Diadem
// ===================================
app.post('/hogwarts/seventh-floor/room-of-requirement/diadem', (req, res) => {
  if (!checkPrevious(5)) {
    return res.status(404).json({
        
      message: "The Room of Requirement shows only junk."
    });
  }
  
  if (destroyedHorcruxes.includes(5)) {
    return res.json({
      
      message: "The diadem has already been destroyed."
    });
  }
  
  const headers = req.headers;
  if (headers.user === 'Vincent-Crabbe' && headers.weapon === 'wand' && headers.spell === 'fiendfyre') {
    destroyedHorcruxes.push(5);
    return res.json({
      message: "Fiendfyre consumes the diadem... and Crabbe. The Room of Requirement burns."
    });
  }
  
  res.json({
    
    message: "The diadem mocks your ignorance, whispering secrets."
  });
});

// ===================================
// HORCRUX 6: Nagini
// ===================================
app.post('/hogwarts/stairs/nagini', (req, res) => {
  if (!checkPrevious(6)) {
    return res.status(404).json({  
      message: "The castle corridors are empty."
    });
  }
  
  if (destroyedHorcruxes.includes(6)) {
    return res.json({ 
      message: "Nagini has already been slain."
    });
  }
  
  const headers = req.headers;
  if (headers.user === 'Neville-Longbottom' && headers.weapon === 'godric-gryffindor-sword') {
    destroyedHorcruxes.push(6);
    return res.json({
      message: "Nagini's head falls with one stroke! The crowd cheers!"
    });
  }
  
  res.json({
    
    message: "The snake strikes but misses... for now."
  });
});

// ===================================
// HORCRUX 7: Harry Potter
// ===================================
app.post('/forbidden-forest/harry-potter', (req, res) => {
  if (!checkPrevious(7)) {
    return res.status(404).json({
        
      message: "The Forbidden Forest is silent."
    });
  }
  
  if (destroyedHorcruxes.includes(7)) {
    return res.json({
       
      message: "This horcrux has already been destroyed."
    });
  }
  
  const headers = req.headers;
  if (headers.user === 'Voldemort' && headers.weapon === 'wand' && headers.spell === 'avada-kedavra') {
    destroyedHorcruxes.push(7);
    return res.json({
      message: "The Killing Curse strikes Harry. The horcrux inside him dies... but Harry lives."
    });
  }
  
  res.json({
     
    message: "Nothing happens. The boy just stands there."
  });
});

// ===================================
// THE ELDER WAND - Dumbledore's Grave
// ===================================
app.get('/hogwarts/grounds/white-tomb/elder-wand', (req, res) => {
  // Check if all 7 horcruxes destroyed
  if (destroyedHorcruxes.length === 7) {
    hasWand = true;
    return res.json({
      message: "The white tomb opens. The Elder Wand rises and flies to your hand. You are worthy.",
    });
  }
  
  
  res.status(404).json({
      
    message: "The tomb remains sealed. You are not yet worthy.",
  });
});

// ===================================
// FINAL BATTLE - You-Know-Who
// ===================================
app.post('/hogwarts/YouKnowWho', (req, res) => {
  // Check if all 7 destroyed AND have wand
  if (destroyedHorcruxes.length !== 7) {
    return res.status(404).json({
        
      message: "The Dark Lord is hidden from you."
    });
  }
  
  if (!hasWand) {
    return res.json({
       
      message: "You face Voldemort, but you stand no chance. Avada Kedavra! ... You die."
    });
  }
  
  const headers = req.headers;
  
  // Try Avada Kedavra (wrong spell)
  if (headers.spell === 'avada-kedavra') {
    return res.json({
       
      message: "AVADA KEDAVRA! The green light flashes... but it rebounds! Voldemort's curse hits you? No... wait... try again."
    });
  }
  
  // Check correct spell
  if (headers.user === 'Harry-Potter' && 
      headers.weapon === 'elder-wand' && 
      headers.spell === 'expelliarmus') {
    
    return res.json({
      message: "EXPELLIARMUS! Voldemort's Avada Kedavra rebounds! The Dark Lord crumbles to dust, his soul shattered forever.Congrats Voldemort has been killed.",
      flag: "ExpX{the_boy_who_lived_to_save_the_world}"
    });
  }
  
  // Wrong headers/spell
  res.json({
     
    message: "Voldemort laughs. 'Fool. You cannot defeat me with that.' Green light fills the air."
  });
});

// ===================================
// PROGRESS CHECK (for debugging - remove in production?)
// ===================================
app.get('/debug/progress', (req, res) => {
  res.json({
    destroyedHorcruxes: destroyedHorcruxes.sort((a,b) => a-b),
    count: destroyedHorcruxes.length,
    hasWand: hasWand,
    nextHorcrux: destroyedHorcruxes.length < 7 ? destroyedHorcruxes.length + 1 : "All destroyed"
  });
});

// ===================================
// RESET (for testing - remove in production!)
// ===================================
app.post('/debug/reset', (req, res) => {
  destroyedHorcruxes = [];
  hasWand = false;
  res.json({
    message: "Progress reset. All horcruxes restored."
  });
});

// ===================================
// 404 - ALL OTHER ENDPOINTS
// ===================================
app.use('*', (req, res) => {
  res.status(404).json({
    message: "The page you seek does not exist.",
  });
});

// ===================================
// START SERVER
// ===================================
const PORT = 3000;
app.listen(PORT, () => {
  console.log('⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡');
  console.log('    CTF CHALLENGE');
  console.log('⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡');
  console.log('📍 Server: http://localhost:3000');
  console.log('📡 All responses: JSON only');
  console.log('🔒 HTML pages: NONE');
  console.log('📚 Knowledge required: Harry Potter canon');
  console.log('⚔️  Find all 7 horcruxes to win');
  console.log('⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡');
});