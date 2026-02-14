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
app.post('/chamber-of-secrets/diary', (req, res) => {
  const headers = req.headers;
  
  // Check if already destroyed
  if (destroyedHorcruxes.includes(1)) {
    return res.json({
      success: false,
      message: "This horcrux has already been destroyed."
    });
  }
  
  // Check correct headers
  if (headers.user === 'Harry-Potter' && headers.weapon === 'basilisk-fang') {
    destroyedHorcruxes.push(1);
    return res.json({
      success: true,
      message: "The diary screams and leaks ink. Tom Riddle's memory fades into nothing.",
      horcrux: "Tom Riddle's Diary",
      destroyed: true
    });
  }
  
  // Wrong headers
  res.json({
    success: false,
    message: "Nothing happens. The diary remains dark and threatening."
  });
});

// ===================================
// HORCRUX 2: Marvolo's Ring
// ===================================
app.post('/gaunt-shack/ring', (req, res) => {
  // Check if previous horcrux destroyed
  if (!checkPrevious(2)) {
    return res.status(404).json({
      error: "Not Found",
      message: "The Gaunt shack appears abandoned and empty."
    });
  }
  
  if (destroyedHorcruxes.includes(2)) {
    return res.json({
      success: false,
      message: "The ring has already been destroyed."
    });
  }
  
  const headers = req.headers;
  if (headers.user === 'Albus-Dumbledore' && headers.weapon === 'godric-gryffindor-sword') {
    destroyedHorcruxes.push(2);
    return res.json({
      success: true,
      message: "The ring cracks! Your hand blackens and withers, but the horcrux is destroyed.",
      horcrux: "Marvolo's Ring",
      destroyed: true
    });
  }
  
  res.json({
    success: false,
    message: "The ring whispers temptingly, promising power..."
  });
});

// ===================================
// HORCRUX 3: Slytherin's Locket
// ===================================
app.post('/cave/locket', (req, res) => {
  if (!checkPrevious(3)) {
    return res.status(404).json({
      error: "Not Found",
      message: "The cave entrance is sealed."
    });
  }
  
  if (destroyedHorcruxes.includes(3)) {
    return res.json({
      success: false,
      message: "The locket has already been destroyed."
    });
  }
  
  const headers = req.headers;
  if (headers.user === 'Ron-Weasley' && headers.weapon === 'godric-gryffindor-sword') {
    destroyedHorcruxes.push(3);
    return res.json({
      success: true,
      message: "The locket falls silent. The inferi retreat into the dark water.",
      horcrux: "Slytherin's Locket",
      destroyed: true
    });
  }
  
  res.json({
    success: false,
    message: "The locket shows you your deepest fears..."
  });
});

// ===================================
// HORCRUX 4: Hufflepuff's Cup
// ===================================
app.post('/gringotts/cup', (req, res) => {
  if (!checkPrevious(4)) {
    return res.status(404).json({
      error: "Not Found",
      message: "Gringotts guards deny you entry."
    });
  }
  
  if (destroyedHorcruxes.includes(4)) {
    return res.json({
      success: false,
      message: "The cup has already been destroyed."
    });
  }
  
  const headers = req.headers;
  if (headers.user === 'Hermione-Granger' && headers.weapon === 'basilisk-fang') {
    destroyedHorcruxes.push(4);
    return res.json({
      success: true,
      message: "The cup melts into gold. The dragon roars in freedom above.",
      horcrux: "Hufflepuff's Cup",
      destroyed: true
    });
  }
  
  res.json({
    success: false,
    message: "The cup multiplies, confusing you."
  });
});

// ===================================
// HORCRUX 5: Ravenclaw's Diadem
// ===================================
app.post('/room-of-requirement/diadem', (req, res) => {
  if (!checkPrevious(5)) {
    return res.status(404).json({
      error: "Not Found",
      message: "The Room of Requirement shows only junk."
    });
  }
  
  if (destroyedHorcruxes.includes(5)) {
    return res.json({
      success: false,
      message: "The diadem has already been destroyed."
    });
  }
  
  const headers = req.headers;
  if (headers.user === 'Crabbe' && headers.weapon === 'wand' && headers.spell === 'fiendfyre') {
    destroyedHorcruxes.push(5);
    return res.json({
      success: true,
      message: "Fiendfyre consumes the diadem... and Crabbe. The Room of Requirement burns.",
      horcrux: "Ravenclaw's Diadem",
      destroyed: true
    });
  }
  
  res.json({
    success: false,
    message: "The diadem mocks your ignorance, whispering secrets."
  });
});

// ===================================
// HORCRUX 6: Nagini
// ===================================
app.post('/hogwarts/nagini', (req, res) => {
  if (!checkPrevious(6)) {
    return res.status(404).json({
      error: "Not Found",
      message: "The castle corridors are empty."
    });
  }
  
  if (destroyedHorcruxes.includes(6)) {
    return res.json({
      success: false,
      message: "Nagini has already been slain."
    });
  }
  
  const headers = req.headers;
  if (headers.user === 'Neville-Longbottom' && headers.weapon === 'godric-gryffindor-sword') {
    destroyedHorcruxes.push(6);
    return res.json({
      success: true,
      message: "Nagini's head falls with one stroke! The crowd cheers!",
      horcrux: "Nagini",
      destroyed: true
    });
  }
  
  res.json({
    success: false,
    message: "The snake strikes but misses... for now."
  });
});

// ===================================
// HORCRUX 7: Harry Potter
// ===================================
app.post('/forbidden-forest/harry', (req, res) => {
  if (!checkPrevious(7)) {
    return res.status(404).json({
      error: "Not Found",
      message: "The Forbidden Forest is silent."
    });
  }
  
  if (destroyedHorcruxes.includes(7)) {
    return res.json({
      success: false,
      message: "This horcrux has already been destroyed."
    });
  }
  
  const headers = req.headers;
  if (headers.user === 'Voldemort' && headers.weapon === 'wand' && headers.spell === 'avada-kedavra') {
    destroyedHorcruxes.push(7);
    return res.json({
      success: true,
      message: "The Killing Curse strikes Harry. The horcrux inside him dies... but Harry lives.",
      horcrux: "Harry Potter",
      destroyed: true
    });
  }
  
  res.json({
    success: false,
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
      success: true,
      message: "The white tomb opens. The Elder Wand rises and flies to your hand. You are worthy.",
      wand: "Elder Wand acquired",
      hint: "Now face You-Know-Who at /hogwarts/YouKnowWho"
    });
  }
  
  // Check which ones are missing
  const missing = [];
  for (let i = 1; i <= 7; i++) {
    if (!destroyedHorcruxes.includes(i)) missing.push(i);
  }
  
  res.status(404).json({
    error: "Not Found",
    message: "The tomb remains sealed. You are not yet worthy.",
    missingHorcruxes: missing
  });
});

// ===================================
// FINAL BATTLE - You-Know-Who
// ===================================
app.post('/hogwarts/YouKnowWho', (req, res) => {
  // Check if all 7 destroyed AND have wand
  if (destroyedHorcruxes.length !== 7) {
    return res.status(404).json({
      error: "Not Found",
      message: "The Dark Lord is hidden from you."
    });
  }
  
  if (!hasWand) {
    return res.json({
      success: false,
      message: "You face Voldemort, but without the Elder Wand, you stand no chance. Avada Kedavra! ... You die."
    });
  }
  
  const headers = req.headers;
  
  // Try Avada Kedavra (wrong spell)
  if (headers.spell === 'avada-kedavra') {
    return res.json({
      success: false,
      message: "AVADA KEDAVRA! The green light flashes... but it rebounds! Voldemort's curse hits you? No... wait... try again."
    });
  }
  
  // Check correct spell
  if (headers.user === 'Harry-Potter' && 
      headers.weapon === 'elder-wand' && 
      headers.spell === 'expelliarmus') {
    
    return res.json({
      success: true,
      message: "EXPELLIARMUS! Voldemort's Avada Kedavra rebounds! The Dark Lord crumbles to dust, his soul shattered forever.",
      flag: "HTB{the_boy_who_lived_to_conquer}",
      epilogue: "The Battle of Hogwarts is won. Peace returns to the wizarding world."
    });
  }
  
  // Wrong headers/spell
  res.json({
    success: false,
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
    success: true,
    message: "Progress reset. All horcruxes restored."
  });
});

// ===================================
// 404 - ALL OTHER ENDPOINTS
// ===================================
app.use('*', (req, res) => {
  res.status(404).json({
    error: "Not Found",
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