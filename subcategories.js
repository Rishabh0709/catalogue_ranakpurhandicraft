/*
  SUB-CATEGORIES
  --------------
  The row of buttons on a category page ("Wall Art", "Clocks" and so on).
  Every product is placed in one of them by words in its name, so new products
  sort themselves. The buttons appear in the order of this list.

  words  The product's name is matched against these.
  rank   Which rule is tried first when a name matches several (1 = first), for
         example "Motorbike Metal Wall Clock" is a clock, not wall art.
  To place one product by hand, give it "type": "<slug>" in its own details.
*/
window.PRODUCT_TYPES = [
  { slug: 'wall-art', name: 'Wall Art & Frames', rank: 11, words: /wall (art|frame|d[ée]cor|statement|hanging)|metal (dancing lady )?art\b|musician metal wall|metal wall|painting|jharokha|head wall/i },
  { slug: 'mirrors-photo-frames', name: 'Mirrors, Jharokhas & Photo Frames', rank: 3, words: /mirror|jharokha|photo|collage/i },
  { slug: 'clocks', name: 'Clocks', rank: 2, words: /clock/i },
  { slug: 'figurines', name: 'Musicians & Figurines', rank: 13, words: /^(?!.*bells).*(musician|figurine|figures?\b|guard|sentry|darban|couple|women|ladies|lady|\bman\b|\bmen\b|players|band\b|drummer|mask|head on)/i },
  { slug: 'animals', name: 'Animals & Showpieces', rank: 14, words: /elephant|horse|camel|flamingo|deer|peacock|cow|showpiece|angel|bull/i },
  { slug: 'tlights', name: 'T-Light & Diya Holders', rank: 4, words: /t-light|tealight|tea light|diya/i },
  { slug: 'pooja', name: 'Pooja Thalis, Temples & Sinhasans', rank: 1, words: /pooja thali|temple|sinhasan|jhula|combo/i },
  { slug: 'key-holders', name: 'Key Holders & Hangers', rank: 5, words: /key holder|key cabinet|hanger|pocket holder/i },
  { slug: 'pen-stands', name: 'Pen Stands & Desk', rank: 6, words: /pen stand|desk organiser|magazine holder|spectacle|car metal holder|stick-figure/i },
  { slug: 'cabinets', name: 'Cabinets, Chests & Drawers', rank: 9, words: /^(?!.*(\bbox\b|showpiece)).*(cabinet|sideboard|chest|trunk|drawer|bedside)/i },
  { slug: 'stools-tables', name: 'Stools, Tables & Bajots', rank: 8, words: /^(?!.*couple).*(stool|\btable\b|bajot|chowki|bench)/i },
  { slug: 'trays-coasters', name: 'Trays & Coasters', rank: 7, words: /tray|coaster/i },
  { slug: 'boxes', name: 'Boxes & Storage', rank: 10, words: /box|organizer|jar\b/i },
  { slug: 'vases', name: 'Vases & Jugs', rank: 12, words: /vase|jug|surahi/i },
  { slug: 'gifts', name: 'Gifts & Décor', rank: 99, words: /./ }
];
