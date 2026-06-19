const PRODUCTS = [
  { id:1, 
  name:"Staples Standard Stapler",
  brand:"Staples", 
  cat:"Office Supplies", 
  price:850, 
  oldPrice:null, 
  badge:"Best Seller", 
  material:"Zinc Alloy", 
  img:"https://content.etilize.com/Out-of-Package/1034879069.jpg", 
  tags:["office","stapler","metal"], 
  summary:"Heavy-duty no-jam stapler handling up to 20 sheets. Top-load refill, ergonomic grip, built-in remover.", 
  doc:"staples-standard-stapler.docx", 
  specs:{
  Capacity:"20 sheets",
  Material:"Zinc Alloy",
  Staples:"26/6",
  Weight:"320g",
  Warranty:"2 Years"
} },

  { id:2, 
    name:"Staples Index Cards 4x6", 
    brand:"Staples", 
    cat:"Notebooks & Paper", 
    price:450, 
    oldPrice:550, 
    badge:"Sale", 
    material:"Card Stock", 
    img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyNsrHFZkl1klvXvvQ11D81NyBIWR59k0vUw&s", 
    tags:["cards","study","paper"], 
    summary:"200gsm heavy card stock index cards. Ruled one side, blank reverse. 100-pack. Available in white and neon sets.", 
    doc:"staples-index-cards.docx", 
    specs:{
    Size:"4x6 inches",
    Weight:"200 gsm",
    Pack:"100 cards",
    Colors:"White/Neon",
    Printable:"Yes"} },

  { id:3, 
    name:"Staples Mechanical Pencil 0.5mm", 
    brand:"Staples", 
    cat:"Writing Instruments", 
    price:280, 
    oldPrice:null, 
    badge:null, 
    material:"Plastic/Metal", 
    img:"https://content.etilize.com/500/11966725.jpg", 
    tags:["pencil","mechanical","writing"], 
    summary:"Side-advance 0.5mm mechanical pencil with rubberised grip, retractable tip, and built-in eraser cap.", 
    doc:null, 
    specs:{
      TipSize:"0.5mm",
      Leads:"HB included",
      Grip:"Rubberised",
      Eraser:"Built-in",
      Barrel:"ABS Plastic"
    } },
  
  { id:4, 
    name:"Staples Correction Tape Roller", 
    brand:"Staples", 
    cat:"Correction & Adhesive", 
    price:220, 
    oldPrice:null, 
    badge:null, 
    material:"Plastic",
    img:"https://m.media-amazon.com/images/I/7174JgYvD7L.jpg", 
    tags:["correction","tape","office"], 
    summary:"Smooth-feed correction tape with instant dry formula. 5mm x 8m tape on a comfortable side-grip dispenser.", 
    doc:null, 
    specs:{
      Width:"5mm",
      Length:"8m",
      DryTime:"Instant",
      Type:"Side-grip roller",
      Refillable:"No"
    } },
  
  { id:5, 
    name:"Staples Binder Clips Assorted", 
    brand:"Staples", 
    cat:"Office Supplies", 
    price:180, 
    oldPrice:null, 
    badge:null, 
    material:"Steel",
    img:"https://www.staples-3p.com/s7/is/image/Staples/s1215140_sc7?wid=512&hei=512", 
    tags:["clips","binder","office"], 
    summary:"Spring-steel binder clips in small, medium, and large sizes. Pack of 36 — colour-coded for easy sorting.", 
    doc:null, 
    specs:{
      Pack:"36 clips",
      Sizes:"Small/Med/Large",
      Material:"Spring Steel",
      Colors:"Black",
      Capacity:"up to 50 sheets (large)"
    } },
  
  { id:6, 
    name:"Staples Transparent Tape 3-Pack", 
    brand:"Staples", 
    cat:"Correction & Adhesive", 
    price:320, oldPrice:null, 
    badge:null, 
    material:"Polypropylene", 
    img:"https://m.media-amazon.com/images/I/61zUgSyWSNL._AC_UF894,1000_QL80_.jpg", 
    tags:["tape","adhesive","office"], 
    summary:"Crystal-clear Scotch-style tape. Acid-free formula won't yellow over time. 3 x 33m rolls included.", 
    doc:null, 
    specs:{
      Width:"19mm",
      Length:"33m per roll",
      Pack:"3 rolls",
      Adhesive:"Permanent acrylic",
      UV:"Resistant"
    } },
  
  { id:7, 
    name:"Staples Heavy-Duty Hole Punch", 
    brand:"Staples", 
    cat:"Office Supplies", 
    price:1200, 
    oldPrice:1500, 
    badge:"Sale", 
    material:"Steel", 
    img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSe61uFvG1G2FyIJeUWZQHQX2YCK8rlEB94Og&s", 
    tags:["hole punch","office","steel"], 
    summary:"Punches up to 30 sheets at once. Adjustable centering guide, built-in chip tray, solid steel construction.", 
    doc:null, 
    specs:{
      Capacity:"30 sheets",
      PunchCount:"2 holes",
      Guide:"Adjustable",
      Tray:"Removable",
      Material:"Steel body"
    } },
  
  { id:8, 
    name:"Staples Expanding File Folder", 
    brand:"Staples", 
    cat:"Filing & Organisation", 
    price:650, 
    oldPrice:null, 
    badge:null, 
    material:"Polypropylene", 
    img:"https://www.staples-3p.com/s7/is/image/Staples/ABAD08C6-47F9-4917-BBBCE447D4BF4473_sc7?wid=700&hei=700", 
    tags:["folder","filing","organisation"], 
    summary:"13-pocket expanding file with alphabetical and monthly tabs. Elastic closure, sturdy spine, label window.", 
    doc:null, 
    specs:{
      Pockets:"13",
      Tabs:"A-Z + Monthly",
      Closure:"Elastic band",
      Material:"Polypropylene",
      Size:"A4"
    } },



  { id:9, 
    name:"Faber-Castell 9000 Pencils (Set of 12)", 
    brand:"Faber-Castell", 
    cat:"Writing Instruments", 
    price:1200, 
    oldPrice:null, 
    badge:"Best Seller", 
    material:"Cedar Wood", 
    img:"https://cdn11.bigcommerce.com/s-1e5d9p00e3/images/stencil/1280x1280/products/5138/129699/faber-castell-9000-pencil-art-set-of-12__74213.1719611289.jpg?c=1", 
    tags:["pencil","graphite","art"], 
    summary:"Benchmark graphite pencils with SV break-resistant leads. 12 grades from 9H to 6B. PEFC-certified cedar wood.", 
    doc:"faber-castell-9000-pencils.docx", 
    specs:{
      Grades:"9H-6B",
      Wood:"PEFC Cedar",
      CoreDia:"2mm",
      Length:"17.5cm",
      Origin:"Germany"
    } },

  { id:10, 
    name:"Faber-Castell Grip 2001 Pencil HB", 
    brand:"Faber-Castell", 
    cat:"Writing Instruments", 
    price:180, 
    oldPrice:null, 
    badge:null, 
    material:"Cedar Wood", 
    img:"https://www.faber-castell.com/-/media/Products/Product-Repository/GRIP-2001-pencil/24-24-01-Pencil/117000-Graphite-pencil-GRIP-2001-HB/Images/117000_1_PM99,-d-,jpg.ashx?bc=ffffff&as=0&h=900&w=900&sc_lang=en-Glob&hash=2C91AA6B14AE909187139E92D077C082", 
    tags:["pencil","grip","hb"], 
    summary:"Ergonomic triangular HB pencil with patented soft-grip zones. Ideal for children and extended writing sessions.", 
    doc:null, 
    specs:{
      Grade:"HB",
      Shape:"Triangular",
      Grip:"Soft-touch zones",
      Length:"17cm",
      Eraser:"Not included"
    } },
  
  { id:11, 
    name:"Faber-Castell PITT Artist Pens (Set of 4)", 
    brand:"Faber-Castell", 
    cat:"Art & Drawing", 
    price:1800, oldPrice:2100, 
    badge:"Sale", 
    material:"India Ink", 
    img:"https://shoukatsons.pk/cdn/shop/products/fabercastellpittartistpenblack4pcs.png?v=1708576554&width=1946", 
    tags:["art","ink","drawing","pens"], 
    summary:"Brush, F, M, and B nibs. India ink — waterproof, permanent, lightfast. Used by professional illustrators worldwide.", 
    doc:null, 
    specs:{
      Nibs:"F, M, B, Brush",
      Ink:"India Ink",
      Waterproof:"Yes",
      Lightfast:"Yes",
      Refillable:"No"
    } },
  
  { id:12, 
    name:"Faber-Castell Watercolour Pencils (24)", 
    brand:"Faber-Castell", 
    cat:"Art & Drawing", 
    price:2400, 
    oldPrice:null, 
    badge:"New", 
    material:"Watercolour Pigment", 
    img:"https://paperclip.pk/wp-content/uploads/2025/12/Faber-Castell-24-Albrecht-durer-water-colour-pencils-117524Faber-Castell-24-Albrecht-durer-water-colour-pencils-117524.jpg", 
    tags:["watercolour","art","pencils"], 
    summary:"Vibrant, water-soluble pigment pencils. Excellent lightfastness, smooth lay-down. 24 colours in a tin.", 
    doc:null, 
    specs:{
    Colors:"24",
    Lightfast:"Excellent",
    Core:"3.8mm",
    Tin:"Included",
    Blend:"Water-soluble"
  } },
  
  { id:13, 
    name:"Faber-Castell Connector Felt Pens (33 colours)", 
    brand:"Faber-Castell", 
    cat:"Art & Drawing", 
    price:1100, 
    oldPrice:null, 
    badge:null, 
    material:"Water-based Ink", 
    img:"https://kolor-art.pl/image/cache/catalog/00FC/155538-1920x1080.png", 
    tags:["felt","colour","art","kids"], 
    summary:"Washable water-based ink. 33 vivid colours. Bullet-tip nibs. Safe for children, non-toxic certified.", 
    doc:null, 
    specs:{
      Colors:"33", 
      Ink:"Washable water-based",
      Tip:"Bullet 1mm",
      NonToxic:"Yes",
      Safety:"EN71 certified"
    } },
  
  { id:14, 
    name:"Faber-Castell Kneadable Eraser", 
    brand:"Faber-Castell", 
    cat:"Art & Drawing", 
    price:220, 
    oldPrice:null, 
    badge:null, 
    material:"Kneaded Rubber", 
    img:"https://stationers.pk/cdn/shop/products/FaberCastellKneadableEraser.jpg?v=1677837245", 
    tags:["eraser","art","kneadable"], 
    summary:"Pliable kneadable eraser that lifts graphite and charcoal without smearing. Mouldable for precision work.", 
    doc:null, 
    specs:{
      Material:"Kneaded rubber",
      Use:"Graphite, charcoal, pastel",
      Form:"Mouldable",
      PaperDamage:"None",
      Color:"Grey"
    } },
  
  { id:15, 
    name:"Faber-Castell Dust-Free Eraser", 
    brand:"Faber-Castell", 
    cat:"Writing Instruments", 
    price:120, 
    oldPrice:null, 
    badge:null, 
    material:"PVC-Free Rubber", 
    img:"https://www.faber-castell.com/-/media/Products/Product-Repository/Miscellaneous-DUST-FREE-eraser/24-24-22-Eraser/187171-Eraser-DUST-FREE-black/Images/187171_2_PM1,-d-,jpg.ashx?bc=ffffff&as=0&h=900&w=900&sc_lang=en-Glob&hash=62C85185BD5AB3F1FB2FCAB28B876BE9", 
    tags:["eraser","writing","clean"], 
    summary:"PVC-free eraser with minimal dust. Cleans thoroughly without tearing delicate paper surfaces.", 
    doc:null, 
    specs:{
      Material:"PVC-free",
      DustLevel:"Minimal",
      Size:"65x23x13mm",
      PaperSafe:"Yes",
      Wrapping:"Paper"
    } },

  
  
  { id:16, 
    name:"Pilot G2 Gel Pen 0.7mm Blue", 
    brand:"Pilot", 
    cat:"Writing Instruments",
    price:320, 
    oldPrice:null, 
    badge:"Best Seller", 
    material:"Polycarbonate", 
    img:"https://m.media-amazon.com/images/I/718RFGqS-uL.jpg", 
    tags:["pen","gel","pilot","blue"], 
    summary:"World's best-selling gel pen. Smooth, quick-dry, smear-resistant ink. Refillable retractable with comfort grip.", 
    doc:"pilot-g2-gel-pen.docx", 
    specs:{
      Tip:"0.7mm",
      Ink:"Gel",
      Barrel:"Polycarbonate",
      Refillable:"Yes",
      Origin:"Japan"
    } },
  
  { id:17, 
    name:"Pilot G2 Gel Pen 0.5mm Black", 
    brand:"Pilot", 
    cat:"Writing Instruments", 
    price:320, 
    oldPrice:null, 
    badge:null, 
    material:"Polycarbonate", 
    img:"https://media.officedepot.com/images/f_auto,q_auto,e_sharpen,h_450/products/203162/203162_o03_pilot_g2_gel_roller_pens/203162", 
    tags:["pen","gel","pilot","black"], 
    summary:"Fine 0.5mm tip for precision writing. Same smooth G2 formula. Ideal for official documents and detailed notes.", 
    doc:"pilot-g2-gel-pen.docx", 
    specs:{
      Tip:"0.5mm",
      Ink:"Gel",
      Barrel:"Polycarbonate",
      Refillable:"Yes",
      Origin:"Japan"
    } },
  
  { id:18, 
    name:"Pilot FriXion Ball Erasable Pen", 
    brand:"Pilot", 
    cat:"Writing Instruments", 
    price:450, 
    oldPrice:null, 
    badge:"New", 
    material:"Thermo-sensitive Ink", 
    img:"https://cultpens.com/cdn/shop/products/PL64578-BK_Pilot-Frixion-Erasable-Rollerball-Pen-Broad-BLFR10-Black_P3_1024x1024.jpg?v=1663689446", 
    tags:["pen","erasable","frixion"], 
    summary:"Writes like a gel pen, erases with friction heat — no residue. Ink reappears below 0°C (handy cold trick).", 
    doc:null, 
    specs:{
      Tip:"0.7mm",
      Ink:"Thermo-sensitive gel",
      Erasable:"Yes",
      Mechanism:"Friction heat",
      Origin:"Japan"
    } },
  
  { id:19, 
    name:"Pilot Hi-Techpoint V5 (Pack of 3)", 
    brand:"Pilot", 
    cat:"Writing Instruments", 
    price:680, 
    oldPrice:800, 
    badge:"Sale", 
    material:"Liquid Ink", 
    img:"https://m.media-amazon.com/images/I/61i0WoCqhRL._AC_UF1000,1000_QL80_.jpg", 
    tags:["pen","rollerball","pilot","liquid"], 
    summary:"Needle-point liquid ink rollerball. Ultra-smooth 0.5mm line. Visible ink level. Available in blue, black, red.", 
    doc:null, 
    specs:{
      Tip:"0.5mm",
      Ink:"Liquid rollerball",
      Pack:"3 pens",
      Colors:"Blue/Black/Red",
      InkWindow:"Yes"
    } },
  
  { id:20, 
    name:"Pilot Parallel Pen 3.8mm", 
    brand:"Pilot", 
    cat:"Art & Drawing", 
    price:1200, 
    oldPrice:null, 
    badge:"New", 
    material:"Metal Nib", 
    img:"https://thepapermind.com/cdn/shop/files/90052_FP338-SET.jpg?v=1704411687&width=823", 
    tags:["calligraphy","art","pen","pilot"], 
    summary:"Innovative parallel-plate nib system for crisp calligraphy. Includes 2 cartridges and a converter.", 
    doc:null, 
    specs:{
      Nib:"3.8mm parallel plate",
      Cartridges:"2 included",
      Converter:"Yes",
      Ink:"Dye-based",
      Use:"Calligraphy"
    } },
  
  { id:21, 
    name:"Pilot BPS-GP Ballpoint Pen (12-Pack)", 
    brand:"Pilot", 
    cat:"Writing Instruments", 
    price:960, 
    oldPrice:1100, 
    badge:"Sale", 
    material:"Stainless Tip", 
    img:"https://m.media-amazon.com/images/I/61IIufNI-gL.jpg", 
    tags:["ballpoint","pen","bulk","office"], 
    summary:"Reliable everyday ballpoint with medium 1mm tip. Smooth oil-based ink, comfortable grip, retractable mechanism.", 
    doc:null, specs:{
      Tip:"1.0mm",
      Ink:"Oil-based",
      Pack:"12 pens",
      Color:"Blue",
      Grip:"Rubberised"
    } },

  

  { id:22, 
    name:"Moleskine Classic Hardcover Large Ruled Notebook", 
    brand:"Moleskine", 
    cat:"Notebooks & Paper", 
    price:2800, oldPrice:null, 
    badge:"Best Seller", 
    material:"Cardboard Cover", 
    img:"https://penandink.com.au/cdn/shop/products/Moleskine-Classic-Hard-Cover-Large-Ruled-Black-Notebook_800x.jpg?v=1591700567", 
    tags:["notebook","journal","moleskine","ruled"], 
    summary:"240 pages of 70gsm acid-free paper. Elastic closure, bookmark ribbon, inner pocket, rounded corners.", 
    doc:"moleskine-classic-notebook.docx", 
    specs:{
    Pages:"240",
    Paper:"70 gsm acid-free",
    Size:"13x21cm",
    Cover:"Hard cardboard",
    Origin:"Italy"
  } },
  
  { id:23, 
    name:"Moleskine Dotted Large Journal", 
    brand:"Moleskine", 
    cat:"Notebooks & Paper", 
    price:2800, 
    oldPrice:null, 
    badge:null, 
    material:"Cardboard Cover", 
    img:"https://target.scene7.com/is/image/Target/GUEST_f2a11408-efd9-4013-bc0c-227fbf1cb520", 
    tags:["notebook","bullet","dotted","journal"], 
    summary:"Official Moleskine bullet journal with dotted grid. Pre-printed legend, future log, and key pages included.", 
    doc:null, 
    specs:{
      Pages:"240",
      Grid:"Dotted",
      Size:"13x21cm",
      Cover:"Hard cardboard",
      Extras:"Pre-printed layouts"
    } },
  
  { id:24, 
    name:"Moleskine Cahier Pocket Notebook (3-Pack)", 
    brand:"Moleskine", 
    cat:"Notebooks & Paper", 
    price:1400, 
    oldPrice:null, 
    badge:null, 
    material:"Cardboard", 
    img:"https://paperclip.pk/wp-content/uploads/2025/12/Moleskine-Cahiers-collection-Set-of-3-Ruled-Journals-914cm-3.55.5-inch.jpg", 
    tags:["notebook","pocket","travel"], 
    summary:"Lightweight pocket-sized notebooks with detachable back pages. 64 pages each. Ruled. Sold in sets of 3.", 
    doc:null, 
    specs:{
      Pages:"64 per book",
      Size:"9x14cm (Pocket)",
      Pack:"3 notebooks",
      Ruling:"Ruled",
      Cover:"Card"
    } },
  
  { 
    id:25, 
    name:"Moleskine Watercolour Album A4", 
    brand:"Moleskine", 
    cat:"Art & Drawing", 
    price:3200, 
    oldPrice:null, 
    badge:"New", 
    material:"300gsm Watercolour Paper", 
    img:"https://www.jacksonsart.com/cdn-cgi/image/quality=80,background=%23ffffff,fit=scale-down/media/catalog/product/p/m/pmkbf833.jpg", 
    tags:["art","watercolour","album","a4"], 
    summary:"60 pages of 300gsm acid-free cotton paper. Cold-pressed texture. Lay-flat accordion binding.", 
    doc:null, 
    specs:{
      Pages:"60",
      Weight:"300 gsm",
      Size:"A4",
      Texture:"Cold-pressed",
      Binding:"Accordion lay-flat"
    } },
  
  { id:26, 
    name:"Moleskine 18-Month Planner 2025-2026", 
    brand:"Moleskine", 
    cat:"Filing & Organisation", 
    price:2200, 
    oldPrice:null, 
    badge:null, 
    material:"Faux Leather", 
    img:"https://m.media-amazon.com/images/I/81IPMdLBZKL.jpg", 
    tags:["planner","diary","organiser"], 
    summary:"Weekly and daily views, address book, world time zones map. 18-month coverage. Elastic closure and ribbon.", 
    doc:null, 
    specs:{
      Coverage:"18 months",
      Size:"13x21cm",
      Views:"Weekly + Daily",
      Extras:"Address book, maps",
      Cover:"Faux leather"
    } },

  

  { id:27, 
    name:"Artline Drawing System Pens (Set of 6)", 
    brand:"Artline", 
    cat:"Art & Drawing", 
    price:1800, 
    oldPrice:2200, 
    badge:"Sale", 
    material:"Stainless Steel Nib", 
    img:"https://cdn11.bigcommerce.com/s-1i834776za/images/stencil/1280x1280/products/67488/268092/artline-drawing-system-pen-set-9239-black-ink-set-of-6-pens-upc-032507092394__80802.1729542967.jpg?c=1", 
    tags:["drawing","technical","art","pens"], 
    summary:"Archival pigment ink with stainless steel tubular nibs. Waterproof, lightfast. 6 nib sizes: 0.1-0.8mm.", 
    doc:"artline-drawing-system-pens.docx", 
    specs:{
      Nibs:"0.1-0.8mm (6 pens)",
      Ink:"Archival pigment",
      Waterproof:"Yes",
      Lightfast:"Yes",
      Refillable:"Yes"
    } },
  
  { id:28, 
    name:"Artline 210 Fineline Pen 0.6mm", 
    brand:"Artline", 
    cat:"Writing Instruments", 
    price:280, 
    oldPrice:null, 
    badge:null, 
    material:"Metal Tip", 
    img:"https://inkjetonline.com.au/wp-content/uploads/2024/09/Artline-210-Fineliner-Pen-0.6mm-Black-Box12-121001-300x300.webp", 
    tags:["fineline","pen","writing"], 
    summary:"Consistent 0.6mm metal tip for clean lines. Water-based ink suitable for forms, reports, and diagram labels.", 
    doc:null, 
    specs:{
      Tip:"0.6mm metal",
      Ink:"Water-based",
      Color:"Black",
      Cap:"Ventilated",
      Use:"Writing, labelling"
    } },
  
  { id:29, 
    name:"Artline Whiteboard Marker (Set of 4)", 
    brand:"Artline", 
    cat:"Office Supplies", 
    price:620, 
    oldPrice:null, 
    badge:null, 
    material:"Dry-Erase Ink", 
    img:"https://s3-ap-southeast-2.amazonaws.com/wc-prod-pim/JPEG_1000x1000/AR157944AS_artline_579_whiteboard_markers_chisel_assorted_4_pack.jpg", 
    tags:["whiteboard","marker","office"], 
    summary:"Low-odour dry-erase markers. Easily wiped with a dry cloth. Bullet tip. 4 colours: black, blue, red, green.", 
    doc:null, 
    specs:{
      Colors:"4 (assorted)",
      Tip:"Bullet 3mm",
      Ink:"Dry-erase low odour",
      Wipe:"Dry cloth",
      Cap:"Ventilated"
    } },
  
  { id:30, 
    name:"Artline Stix Brush Marker (Set of 12)", 
    brand:"Artline", 
    cat:"Art & Drawing", 
    price:1600, 
    oldPrice:null, 
    badge:"New", 
    material:"Brush Tip, Pigment Ink", 
    img:"https://beehappyph.com/cdn/shop/products/Artsitx-12_900x.jpg?v=1660406852", 
    tags:["brush","marker","art","lettering"], 
    summary:"Flexible brush nib for lettering and illustration. Water-based pigment, blendable and lightfast. 12-colour set.", 
    doc:null, specs:{Colors:"12",Tip:"Flexible brush",Ink:"Water-based pigment",Blendable:"Yes",Lightfast:"Yes"} },

  

  { id:31, 
    name:"Scotch Magic Tape 3-Pack", 
    brand:"Scotch", 
    cat:"Correction & Adhesive", 
    price:480, 
    oldPrice:null, 
    badge:null, 
    material:"Biaxially oriented polypropylene", 
    img:"https://m.media-amazon.com/images/I/71X2dEB5TIL.jpg", 
    tags:["tape","scotch","adhesive","office"], 
    summary:"Invisible when applied. Write on it with pen or pencil. Won't yellow. 3 x 33m rolls. Dispenser-ready core.", 
    doc:null, 
    specs:{
      Width:"19mm",
      Length:"33m per roll",
      Pack:"3 rolls",
      Finish:"Matte/invisible",
      UV:"Resistant"
    } },
  
  { id:32, 
    name:"Scotch Double-Sided Tape", 
    brand:"Scotch", 
    cat:"Correction & Adhesive", 
    price:350, 
    oldPrice:null, 
    badge:null, 
    material:"Polypropylene Film", 
    img:"https://m.media-amazon.com/images/I/71lJgcdtYRL.jpg", 
    tags:["double-sided","tape","craft"], 
    summary:"Clean double-sided mounting tape. Bonds paper, card, and lightweight materials. Photo-safe and acid-free.", 
    doc:null, 
    specs:{
      Width:"12mm",
      Length:"6.3m",
      Adhesive:"Both sides",
      PhotoSafe:"Yes",
      AcidFree:"Yes"
    } },
  
  { id:33, 
    name:"Scotch Thermal Laminator + 20 Pouches", 
    brand:"Scotch", 
    cat:"Office Supplies", 
    price:5800, 
    oldPrice:7000, 
    badge:"Sale", 
    material:"ABS Plastic", 
    img:"https://m.media-amazon.com/images/I/71luwI4FGKL._AC_UF894,1000_QL80_DpWeblab_.jpg", 
    tags:["laminator","office","machine"], 
    summary:"Compact personal laminator. Ready in 4 minutes, accepts A4 and A5 pouches. Includes 20 starter pouches.", 
    doc:null, 
    specs:{
      WarmUp:"4 minutes",
      PouchSizes:"A4, A5, ID",
      Pouches:"20 included",
      Speed:"350mm/min",
      Thickness:"3-5 mil"
    } },

  

  { id:34, 
    name:"Pentel GraphGear 1000 Mechanical Pencil", 
    brand:"Pentel", 
    cat:"Writing Instruments", 
    price:1800, 
    oldPrice:null, 
    badge:"Best Seller", 
    material:"Metal/Brass", 
    img:"https://media.officedepot.com/images/f_auto,q_auto,e_sharpen,h_450/products/782583/782583_p_pentel_graph_gear_1000_automatic_drafting_pencil_and_eraser_set/782583", 
    tags:["mechanical","pencil","premium","pentel"], 
    summary:"All-metal drafting pencil with auto-advancing lead mechanism. Retractable tip guard, zero-lead-break design.", 
    doc:null, 
    specs:{
      Tip:"0.5mm",
      Material:"Metal/Brass",
      Mechanism:"Auto-advance",
      LeadBreak:"Zero-break design",
      Include:"Extra leads + eraser"
    } },
  
  { id:35, 
    name:"Pentel EnerGel Liquid Gel Pen 0.7mm", 
    brand:"Pentel", 
    cat:"Writing Instruments", 
    price:380, 
    oldPrice:null, 
    badge:null, 
    material:"Liquid Gel Ink", 
    img:"https://media.officedepot.com/images/f_auto,q_auto,e_sharpen,h_450/products/1386442/1386442_p_pentel_energel_nv_liquid_gel_pen/1386442", 
    tags:["gel","pen","pentel","smooth"], 
    summary:"Hybrid liquid-gel ink dries faster than regular gel. Smooth flow, less pressure needed. Popular exam pen.", 
    doc:null, 
    specs:{
      Tip:"0.7mm",
      Ink:"Liquid gel",
      DryTime:"Fast",
      Grip:"Rubberised",
      Refillable:"Yes"
    } },
  
  { id:36, 
    name:"Pentel Colour Brush Pens (Set of 6)", 
    brand:"Pentel", 
    cat:"Art & Drawing", 
    price:1400, 
    oldPrice:null, 
    badge:null, 
    material:"Flexible Nylon Brush", 
    img:"https://paperwhisper.com/cdn/shop/files/pentel-fude-touch-brush-sign-pen-6-color-set-b-853896.jpg?v=1723237433", 
    tags:["brush","colour","art","calligraphy"], 
    summary:"Flexible nylon brush tip for calligraphy, illustration, and colouring. Dye-based, water-soluble, blendable.", 
    doc:null, 
    specs:{
      Colors:"6 (assorted)",
      Tip:"Flexible nylon brush",
      Ink:"Dye water-soluble",
      Blendable:"Yes",
      Pack:"6 pens"
    } },
  
  { id:37, 
    name:"Pentel Ain Stein Leads 0.5mm HB (Pack of 3)", 
    brand:"Pentel", 
    cat:"Writing Instruments", 
    price:240, 
    oldPrice:null, 
    badge:null, 
    material:"Polymer Graphite", 
    img:"https://cdn10.bigcommerce.com/s-ezzcv/products/2845/images/5075/4350__02108.1539631438.1280.1280.jpg", 
    tags:["leads","mechanical pencil","refill"], 
    summary:"High-polymer graphite leads. Extremely smooth, break-resistant formula. 3 tubes of 15 leads each.", 
    doc:null, 
    specs:{
      Diameter:"0.5mm",
      Grade:"HB",
      LeadsPerTube:"15",
      Tubes:"3",
      Material:"High-polymer graphite"
    } },



  { id:38, 
    name:"Maped Twist-n-Flex Geometry Set", 
    brand:"Maped", 
    cat:"Filing & Organisation", 
    price:850, 
    oldPrice:null, 
    badge:null, 
    material:"Transparent Plastic", 
    img:"https://www.toys-shop.gr/112118-large_default/twist-and-flex-the-original-geometry-set-20cm-4-pieces.jpg", 
    tags:["geometry","set","ruler","school"], 
    summary:"10-piece geometry set with flexible ruler, compass, protractor, set squares, and pencil. School essential.", 
    doc:null, 
    specs:{
      Pieces:"10",
      Compass:"Metal tip",
      Ruler:"Flexible 30cm",
      Material:"Shatter-resistant plastic",
      Storage:"Zipper case"
    } },

  { id:39, 
    name:"Maped Zenoa Fit Scissor", 
    brand:"Maped", 
    cat:"Office Supplies", 
    price:420, 
    oldPrice:null, 
    badge:null, 
    material:"Stainless Steel + Soft Grip", 
    img:"https://www.officechoice.com.au/images/ProductImages/2201247_2.jpg", 
    tags:["scissors","office","craft"], 
    summary:"Ergonomic soft-grip handle. Stainless steel micro-serrated blades for clean cuts on paper, card, and fabric.", 
    doc:null, 
    specs:{
      BladeLength:"17cm",
      Blade:"Stainless steel serrated",
      Handle:"Soft-touch ergonomic",
      RightHanded:"Yes",
      AmbidextrousModel:"Available"
    } },
  
  { id:40, 
    name:"Maped Helix Pencil Sharpener (Double Hole)", 
    brand:"Maped", 
    cat:"Office Supplies", 
    price:160, 
    oldPrice:null, 
    badge:null, 
    material:"ABS Plastic + Steel Blade", 
    img:"https://content.oppictures.com/Master_Images/Master_Variants/Variant_500/15076816.JPG", 
    tags:["sharpener","pencil","school"], 
    summary:"Dual-hole sharpener for standard and jumbo pencils. Auto-brake mechanism prevents over-sharpening.", 
    doc:null, 
    specs:{
      Holes:"2 (standard + jumbo)",
      Blade:"Steel",
      AutoBrake:"Yes",
      Material:"ABS Plastic",
      Use:"All pencil types"
    } },
  
  { id:41, 
    name:"Maped Folded Ruler 30cm", 
    brand:"Maped", 
    cat:"Filing & Organisation", 
    price:280, 
    oldPrice:null, 
    badge:null, 
    material:"Flexible Plastic", 
    img:"https://mapedhelix.co.uk/wp-content/uploads/sites/18/2024/02/281019_r01_LD.png", 
    tags:["ruler","school","flexible"], 
    summary:"Foldable 30cm ruler that fits in a pencil case. Metric and imperial scales. Transparent for diagram use.", 
    doc:null, 
    specs:{
      Length:"30cm",
      Scale:"Metric + Imperial",
      Material:"Flexible shatter-proof",
      Fold:"Yes — fits pencil case",
      Transparent:"Yes"
    } }
];


var activeBrand = "all";
var activeCat = "all";
var searchTerm = "";
var drawerOpen = false;
var filteredList = [];
var lbIndex = 0;


function applyTheme(isDark) {
  document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  localStorage.setItem("us-v2-theme", isDark ? "dark" : "light");
}
(function(){
  var saved = localStorage.getItem("us-v2-theme") || "dark";
  document.documentElement.setAttribute("data-theme", saved);
  var chk = document.getElementById("themeCheck");
  if(chk) chk.checked = saved === "dark";
})();


function toggleDrawer(){
  drawerOpen = !drawerOpen;
  document.getElementById("siteDrawer").classList.toggle("open", drawerOpen);
  document.getElementById("drawerOverlay").classList.toggle("open", drawerOpen);
  document.getElementById("menuTrigger").classList.toggle("open", drawerOpen);
  document.body.style.overflow = drawerOpen ? "hidden" : "";
}


var brandColors = {
  "Staples":"#e63946","Faber-Castell":"#2a9d8f","Pilot":"#457b9d",
  "Moleskine":"#8d6e63","Artline":"#6a4c93","Scotch":"#f4a261",
  "Pentel":"#e76f51","Maped":"#06d6a0"
};


function getFiltered(){
  return PRODUCTS.filter(function(p){
    var okBrand = activeBrand === "all" || p.brand === activeBrand;
    var okCat   = activeCat === "all" || p.cat === activeCat;
    var q = searchTerm.toLowerCase();
    var okSearch = !q || p.name.toLowerCase().indexOf(q) > -1 ||
      p.brand.toLowerCase().indexOf(q) > -1 ||
      p.cat.toLowerCase().indexOf(q) > -1 ||
      p.summary.toLowerCase().indexOf(q) > -1 ||
      p.tags.some(function(t){ return t.indexOf(q) > -1; });
    return okBrand && okCat && okSearch;
  });
}


function groupBy(list){
  var cats = {};
  list.forEach(function(p){
    if(!cats[p.cat]) cats[p.cat] = [];
    cats[p.cat].push(p);
  });
  return cats;
}


function render(){
  filteredList = getFiltered();
  var wrap = document.getElementById("galleryWrap");
  var noRes = document.getElementById("noResults");


  wrap.querySelectorAll(".gal-section").forEach(function(el){ el.remove(); });

  if(!filteredList.length){
    noRes.style.display = "block";
    return;
  }
  noRes.style.display = "none";

  var groups = groupBy(filteredList);

  Object.keys(groups).forEach(function(cat){
    var items = groups[cat];
    var sec = document.createElement("div");
    sec.className = "gal-section";

    var heading = document.createElement("div");
    heading.className = "section-heading";
    heading.innerHTML =
      '<div><div class="sec-eyebrow">Category</div><h2>' + cat + '</h2></div>' +
      '<span class="sec-count">' + items.length + ' item' + (items.length !== 1 ? "s" : "") + '</span>';
    sec.appendChild(heading);

    var grid = document.createElement("div");
    grid.className = "gal-grid";

    items.forEach(function(p){
      var idx = filteredList.indexOf(p);
      var badgeHtml = "";
      if(p.badge){
        var bc = p.badge.toLowerCase().replace(/\s/g,"-");
        badgeHtml = '<span class="gal-badge ' + bc + '">' + p.badge + '</span>';
      }
      var card = document.createElement("div");
      card.className = "gal-card fade-in";
      card.setAttribute("data-idx", idx);
      card.innerHTML =
        '<div class="gal-img-box">' +
          '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy" ' +
          'onerror="this.src=\'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22%3E%3Crect width=%22200%22 height=%22200%22 fill=%22%23333%22/%3E%3C/svg%3E\'"/>' +
          badgeHtml +
        '</div>' +
        '<div class="gal-body">' +
          '<div class="gal-brand" style="color:' + (brandColors[p.brand]||"var(--accent)") + '">' + p.brand + '</div>' +
          '<div class="gal-name">' + p.name + '</div>' +
        '</div>';
      card.addEventListener("click", function(){
        openLightbox(parseInt(this.getAttribute("data-idx")));
      });
      grid.appendChild(card);
    });

    sec.appendChild(grid);
    wrap.appendChild(sec);
  });


  setTimeout(function(){
    wrap.querySelectorAll(".fade-in").forEach(function(el, i){
      setTimeout(function(){ el.classList.add("visible"); }, i * 28);
    });
  }, 60);
}


function openLightbox(idx){
  lbIndex = idx;
  populateLightbox(idx);
  document.getElementById("lbOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeLightbox(){
  document.getElementById("lbOverlay").classList.remove("open");
  document.body.style.overflow = "";
}

function lbClickOutside(e){
  if(e.target === document.getElementById("lbOverlay")) closeLightbox();
}

function lbNavigate(dir){
  var next = lbIndex + dir;
  if(next < 0 || next >= filteredList.length) return;
  lbIndex = next;
  populateLightbox(lbIndex);
}

function populateLightbox(idx){
  var p = filteredList[idx];
  if(!p) return;

  document.getElementById("lbBrand").textContent = p.brand;
  document.getElementById("lbName").textContent = p.name;
  document.getElementById("lbImg").src = p.img;
  document.getElementById("lbImg").alt = p.name;
  document.getElementById("lbPrice").textContent = "Rs. " + p.price.toLocaleString();

  var oldEl = document.getElementById("lbOldPrice");
  oldEl.textContent = p.oldPrice ? "Rs. " + p.oldPrice.toLocaleString() : "";

  document.getElementById("lbSummary").textContent = p.summary;

  var tbl = document.getElementById("lbSpecsTable");
  tbl.innerHTML = "";
  Object.keys(p.specs).forEach(function(k){
    var tr = document.createElement("tr");
    tr.innerHTML = "<td>" + k + "</td><td>" + p.specs[k] + "</td>";
    tbl.appendChild(tr);
  });

  var tagsEl = document.getElementById("lbTags");
  tagsEl.innerHTML = "";
  p.tags.forEach(function(t){
    var span = document.createElement("span");
    span.className = "lb-tag";
    span.textContent = t;
    tagsEl.appendChild(span);
  });

  document.getElementById("lbPrev").disabled = idx === 0;
  document.getElementById("lbNext").disabled = idx === filteredList.length - 1;
  document.getElementById("lbCounter").textContent = (idx + 1) + " / " + filteredList.length;
}


document.addEventListener("keydown", function(e){
  if(!document.getElementById("lbOverlay").classList.contains("open")) return;
  if(e.key === "ArrowLeft")  lbNavigate(-1);
  if(e.key === "ArrowRight") lbNavigate(1);
  if(e.key === "Escape")     closeLightbox();
});


document.getElementById("brandBar").querySelectorAll(".brand-btn").forEach(function(btn){
  btn.addEventListener("click", function(){
    document.querySelectorAll(".brand-btn").forEach(function(b){ b.classList.remove("active"); });
    this.classList.add("active");
    activeBrand = this.getAttribute("data-brand");
    render();
  });
});


document.querySelectorAll(".pill").forEach(function(pill){
  pill.addEventListener("click", function(){
    document.querySelectorAll(".pill").forEach(function(p){ p.classList.remove("active"); });
    this.classList.add("active");
    activeCat = this.getAttribute("data-cat");
    render();
  });
});



window.addEventListener("scroll", function(){
  document.getElementById("toTop").classList.toggle("show", window.scrollY > 500);
});


render();