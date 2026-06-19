function _xml(tag,attrs,inner){
  var a="";
  for(var k in attrs) a+=" "+k+'="'+attrs[k]+'"';
  return inner!==undefined?"<"+tag+a+">"+inner+"</"+tag+">":"<"+tag+a+"/>";
}

function _run(txt,bold,sz,color){
  var rpr="";
  if(bold) rpr+=_xml("w:b",{});
  if(sz)   rpr+=_xml("w:sz",{"w:val":String(sz)})+_xml("w:szCs",{"w:val":String(sz)});
  if(color) rpr+=_xml("w:color",{"w:val":color});
  var rprTag=rpr?_xml("w:rPr",{},rpr):"";
  var escaped=String(txt).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  return _xml("w:r",{},rprTag+_xml("w:t",{"xml:space":"preserve"},escaped));
}

function _para(children,pStyle,jc,spBefore,spAfter,shade){
  var ppr="";
  if(pStyle) ppr+=_xml("w:pStyle",{"w:val":pStyle});
  if(jc)     ppr+=_xml("w:jc",{"w:val":jc});
  var sp="";
  if(spBefore!=null) sp+=' w:before="'+spBefore+'"';
  if(spAfter!=null)  sp+=' w:after="'+spAfter+'"';
  if(sp) ppr+=_xml("w:spacing",{"w:before":String(spBefore||0),"w:after":String(spAfter||0)});
  if(shade) ppr+=_xml("w:shd",{"w:val":"clear","w:color":"auto","w:fill":shade});
  var pprTag=ppr?_xml("w:pPr",{},ppr):"";
  return _xml("w:p",{},(pprTag||"")+children);
}

function _cell(children,w,fill){
  var tcp=_xml("w:tcW",{"w:w":String(w),"w:type":"dxa"});
  var shd=fill?_xml("w:shd",{"w:val":"clear","w:color":"auto","w:fill":fill}):"";
  var margins=_xml("w:tcMar",{},
    _xml("w:top",   {"w:w":"80","w:type":"dxa"})+
    _xml("w:bottom",{"w:w":"80","w:type":"dxa"})+
    _xml("w:left",  {"w:w":"120","w:type":"dxa"})+
    _xml("w:right", {"w:w":"120","w:type":"dxa"})
  );
  var tcpr=_xml("w:tcPr",{},tcp+shd+margins);
  return _xml("w:tc",{},tcpr+children);
}

function _row(cells){ return _xml("w:tr",{},cells); }

function _table(rows){
  var tblPr=_xml("w:tblPr",{},
    _xml("w:tblStyle",{"w:val":"TableGrid"})+
    _xml("w:tblW",{"w:w":"9200","w:type":"dxa"})+
    _xml("w:tblBorders",{},
      ["top","left","bottom","right","insideH","insideV"].map(function(s){
        return _xml("w:"+s,{"w:val":"single","w:sz":"4","w:space":"0","w:color":"CCCCCC"});
      }).join("")
    )+
    _xml("w:tblLook",{"w:val":"04A0","w:firstRow":"1","w:lastRow":"0","w:firstColumn":"0","w:lastColumn":"0","w:noHBand":"0","w:noVBand":"1"})
  );
  var tblGrid=_xml("w:tblGrid",{},
    _xml("w:gridCol",{"w:w":"3200"})+
    _xml("w:gridCol",{"w:w":"6000"})
  );
  return _xml("w:tbl",{},tblPr+tblGrid+rows);
}

function buildDocxXml(prod){
  var bodyContent="";

  
  bodyContent+=_para(
    _run("Universal Stationary  |  "+prod.brand,false,18,"888888"),
    null,"right",0,60
  );

  
  bodyContent+=_xml("w:p",{},
    _xml("w:pPr",{},_xml("w:pBdr",{},
      _xml("w:bottom",{"w:val":"single","w:sz":"12","w:space":"1","w:color":"F5C842"})
    ))
  );

  
  bodyContent+=_para(
    _run(prod.name,true,44,"1a1a22"),
    null,null,200,80
  );

  
  bodyContent+=_para(
    _run(prod.cat+" ",false,20,"6a4c93")+
    _run("   Rs. "+prod.price.toLocaleString()+(prod.oldPrice?" (was Rs. "+prod.oldPrice.toLocaleString()+")":""),false,20,"888888"),
    null,null,0,80
  );

  
  bodyContent+=_para(
    _run("Material: ",true,20,"333333")+_run(prod.material,false,20,"555555"),
    null,null,0,0
  );

  
  if(prod.badge){
    bodyContent+=_para(
      _run("Status: ",true,20,"333333")+_run(prod.badge,true,20,"22c55e"),
      null,null,40,120
    );
  }

  
  bodyContent+=_xml("w:p",{},_xml("w:pPr",{},_xml("w:spacing",{"w:before":"120","w:after":"120"})));

  
  bodyContent+=_para(
    _run("Product Description",true,24,"1a1a22"),
    null,null,160,80
  );

  
  bodyContent+=_para(
    _run(prod.summary,false,21,"444444"),
    null,null,0,160
  );
  

  if(prod.tags&&prod.tags.length){
    bodyContent+=_para(
      _run("Tags: ",true,19,"888888")+_run(prod.tags.join("  |  "),false,19,"999999"),
      null,null,0,160
    );
  }


  bodyContent+=_xml("w:p",{},
    _xml("w:pPr",{},_xml("w:pBdr",{},
      _xml("w:bottom",{"w:val":"single","w:sz":"6","w:space":"1","w:color":"DDDDDD"})
    ))
  );

  
  bodyContent+=_para(
    _run("Technical Specifications",true,24,"1a1a22"),
    null,null,200,100
  );

  
  var specKeys=Object.keys(prod.specs);
  var tableRows="";
  specKeys.forEach(function(k,i){
    var fill=i%2===0?"F8F8F8":"FFFFFF";
    var keyCell=_cell(
      _para(_run(k,true,20,"333333"),null,null,0,0),
      3200,fill
    );
    var valCell=_cell(
      _para(_run(prod.specs[k],false,20,"555555"),null,null,0,0),
      6000,fill
    );
    tableRows+=_row(keyCell+valCell);
  });
  bodyContent+=_table(tableRows);


  bodyContent+=_xml("w:p",{},_xml("w:pPr",{},_xml("w:spacing",{"w:before":"240","w:after":"0"})));

  
  bodyContent+=_xml("w:p",{},
    _xml("w:pPr",{},_xml("w:pBdr",{},
      _xml("w:top",{"w:val":"single","w:sz":"6","w:space":"1","w:color":"EEEEEE"})
    ))+
    _run("Universal Stationary Co.  |  Saddar, Karachi  |  hello@universalstationary.pk  |  +92 300 1234567",false,16,"AAAAAA")
  );

  var body='<w:body>'+bodyContent+_xml("w:sectPr",{},
    _xml("w:pgSz",{"w:w":"11906","w:h":"16838"})+
    _xml("w:pgMar",{"w:top":"1200","w:right":"1200","w:bottom":"1200","w:left":"1200","w:header":"709","w:footer":"709","w:gutter":"0"})
  )+"</w:body>";

  return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
    '<w:document xmlns:wpc="http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas" '+
    'xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006" '+
    'xmlns:o="urn:schemas-microsoft-com:office:office" '+
    'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" '+
    'xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math" '+
    'xmlns:v="urn:schemas-microsoft-com:vml" '+
    'xmlns:wp14="http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing" '+
    'xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" '+
    'xmlns:w10="urn:schemas-microsoft-com:office:word" '+
    'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" '+
    'xmlns:w14="http://schemas.microsoft.com/office/word/2010/wordml" '+
    'xmlns:wpg="http://schemas.microsoft.com/office/word/2010/wordprocessingGroup" '+
    'xmlns:wpi="http://schemas.microsoft.com/office/word/2010/wordprocessingInk" '+
    'xmlns:wne="http://schemas.microsoft.com/office/word/2006/wordml" '+
    'xmlns:wps="http://schemas.microsoft.com/office/word/2010/wordprocessingShape" '+
    'mc:Ignorable="w14 wp14">'+body+'</w:document>';
}

function buildRels(){
  return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>'+
    '</Relationships>';
}

function buildStyles(){
  return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
    '<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" '+
    'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">'+
    '<w:docDefaults><w:rPrDefault><w:rPr>'+
    '<w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/>'+
    '<w:sz w:val="22"/><w:szCs w:val="22"/>'+
    '</w:rPr></w:rPrDefault></w:docDefaults>'+
    '<w:style w:type="table" w:styleId="TableGrid"><w:name w:val="Table Grid"/>'+
    '<w:tblPr><w:tblBorders>'+
    ['top','left','bottom','right','insideH','insideV'].map(function(s){
      return '<w:'+s+' w:val="single" w:sz="4" w:space="0" w:color="CCCCCC"/>';
    }).join('')+
    '</w:tblBorders></w:tblPr></w:style>'+
    '</w:styles>';
}

function buildContentTypes(){
  return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
    '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'+
    '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'+
    '<Default Extension="xml" ContentType="application/xml"/>'+
    '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>'+
    '<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>'+
    '</Types>';
}

function buildTopRels(){
  return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>'+
    '</Relationships>';
}

function downloadDoc(prodId){
  var prod=PRODUCTS.find(function(p){return p.id===prodId;});
  if(!prod) return;

  var btn=document.querySelector('[data-docid="'+prodId+'"]');
  if(btn){
    var orig=btn.innerHTML;
    btn.innerHTML="⏳";
    btn.style.opacity=".6";
    btn.disabled=true;
    setTimeout(function(){btn.innerHTML=orig;btn.style.opacity="";btn.disabled=false;},2200);
  }

  var zip=new JSZip();
  zip.file("[Content_Types].xml", buildContentTypes());
  zip.file("_rels/.rels",         buildTopRels());
  zip.file("word/document.xml",   buildDocxXml(prod));
  zip.file("word/styles.xml",     buildStyles());
  zip.file("word/_rels/document.xml.rels", buildRels());

  zip.generateAsync({type:"blob",mimeType:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"})
    .then(function(blob){
      var url=URL.createObjectURL(blob);
      var a=document.createElement("a");
      var fname=prod.name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"")+"-spec.docx";
      a.href=url; a.download=fname;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function(){URL.revokeObjectURL(url);},3000);
    });
}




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
    name:"Staples Index Cards 4*6", 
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
      Size:"4*6 inches",
      Weight:"200 gsm",
      Pack:"100 cards",
      Colors:"White/Neon",
      Printable:"Yes"
    } },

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
    summary:"Smooth-feed correction tape with instant dry formula. 5mm × 8m tape on a comfortable side-grip dispenser.",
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
   price:320, 
   oldPrice:null, 
   badge:null, 
   material:"Polypropylene", 
   img:"https://m.media-amazon.com/images/I/61zUgSyWSNL._AC_UF894,1000_QL80_.jpg", 
   tags:["tape","adhesive","office"], 
   summary:"Crystal-clear Scotch-style tape. Acid-free formula won't yellow over time. 3 × 33m rolls included.", 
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
   price:1800, 
   oldPrice:2100, 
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
    brand:"Pilot", cat:"Writing Instruments", 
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
    doc:null, 
    specs:{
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
    price:2800, 
    oldPrice:null, 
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
  
  { id:25, 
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
    doc:null, 
    specs:{
      Colors:"12",
      Tip:"Flexible brush",
      Ink:"Water-based pigment",
      Blendable:"Yes",
      Lightfast:"Yes"
    } },

  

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
    price:350, oldPrice:null, 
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

  //maped//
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


let activeBrand = "all";
let activeCat   = "all";
let searchTerm  = "";
let sortMode    = "default";
let compareList = [];
let drawerOpen  = false;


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


const brandColors = {
  "Staples":"#e63946","Faber-Castell":"#2a9d8f","Pilot":"#457b9d",
  "Moleskine":"#8d6e63","Artline":"#6a4c93","Scotch":"#f4a261",
  "Pentel":"#e76f51","Maped":"#06d6a0"
};


function getFiltered(){
  let list = PRODUCTS.filter(p => {
    const matchBrand = activeBrand === "all" || p.brand === activeBrand;
    const matchCat   = activeCat === "all" || p.cat === activeCat;
    const q = searchTerm.toLowerCase();
    const matchSearch = !q || p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) || p.tags.some(t=>t.includes(q));
    return matchBrand && matchCat && matchSearch;
  });
  if(sortMode==="price-asc")  list.sort((a,b)=>a.price-b.price);
  if(sortMode==="price-desc") list.sort((a,b)=>b.price-a.price);
  if(sortMode==="name-asc")   list.sort((a,b)=>a.name.localeCompare(b.name));
  if(sortMode==="name-desc")  list.sort((a,b)=>b.name.localeCompare(a.name));
  return list;
}


function groupByCategory(list){
  const cats = {};
  list.forEach(p => {
    if(!cats[p.cat]) cats[p.cat] = [];
    cats[p.cat].push(p);
  });
  return cats;
}


function render(){
  const filtered = getFiltered();
  const wrap = document.getElementById("storeWrap");
  const noRes = document.getElementById("noResults");


  wrap.querySelectorAll(".store-section").forEach(el => el.remove());

  if(filtered.length === 0){
    noRes.style.display = "block";
    return;
  }
  noRes.style.display = "none";

  const groups = groupByCategory(filtered);
  const catIcons = {
    "Writing Instruments":"","Notebooks & Paper":"",
    "Office Supplies":"","Art & Drawing":"",
    "Filing & Organisation":"","Correction & Adhesive":""
  };

  Object.entries(groups).forEach(([cat, prods]) => {
    const sec = document.createElement("div");
    sec.className = "store-section fade-up";
    sec.innerHTML = `
      <div class="section-heading">
        <div>
          <div class="sec-eyebrow">${catIcons[cat]||""} Category</div>
          <h2>${cat}</h2>
        </div>
        <span class="sec-count">${prods.length} item${prods.length>1?"s":""}</span>
      </div>
      <div class="prod-grid">
        ${prods.map(p => cardHTML(p)).join("")}
      </div>`;
    wrap.appendChild(sec);
  });

  
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add("in"); obs.unobserve(e.target); }});
  }, {threshold:0.08});
  wrap.querySelectorAll(".fade-up").forEach(el => obs.observe(el));

  
  wrap.querySelectorAll(".btn-cart").forEach(btn => {
    btn.addEventListener("click", function(e){
      e.stopPropagation();
      const id = parseInt(this.dataset.cartid);
      ckAddProduct(id);
      openCheckout();
      const t = this;
      t.textContent = "✓";
      t.style.background = "#22c55e";
      setTimeout(()=>{ t.textContent="🛒"; t.style.background=""; }, 1200);
    });
  });

  
  wrap.querySelectorAll(".compare-chk").forEach(chk => {
    chk.addEventListener("change", function(){
      const id = parseInt(this.dataset.id);
      if(this.checked){
        
        ckAddProduct(id);
  
        if(compareList.length < 4) compareList.push(id);
      } else {
      
        ckRemove(id);
        compareList = compareList.filter(x => x !== id);
      }
      updateCompareBar();
    });
  });
}


function cardHTML(p){
  const color = brandColors[p.brand] || "#888";
  const checked = compareList.includes(p.id) ? "checked" : "";
  const inCart  = checkoutList.find(x=>x.id===p.id);
  const badge = p.badge ? `<span class="prod-badge ${p.badge==="New"?"new":p.badge==="Sale"?"sale":""}">${p.badge}</span>` : "";
  const oldPriceHTML = p.oldPrice ? `<div class="prod-old-price">Rs. ${p.oldPrice.toLocaleString()}</div>` : "";
  const docBtn = `<button class="btn-doc" data-docid="${p.id}" title="Download Spec Sheet" onclick="event.stopPropagation();downloadDoc(${p.id})">📄</button>`;
  return `
    <div class="prod-card">
      <div class="prod-card-inner">
        <div class="prod-img-wrap">
          <img src="${p.img}" alt="${p.name}" loading="lazy"/>
          ${badge}
          <div class="prod-compare-chk">
            <input type="checkbox" id="cmp${p.id}" class="compare-chk" data-id="${p.id}" ${checked}/>
            <label for="cmp${p.id}" title="Add to checkout list">☑</label>
          </div>
        </div>
        <div class="prod-body">
          <div class="prod-brand-tag" style="color:${color}">${p.brand}</div>
          <div class="prod-name">${p.name}</div>
          <div class="prod-summary">${p.summary}</div>
          <div class="prod-tags">
            ${p.tags.slice(0,3).map(t=>`<span class="ptag">${t}</span>`).join("")}
          </div>
          <div class="prod-footer">
            <div>
              <div class="prod-price">Rs. ${p.price.toLocaleString()}</div>
              ${oldPriceHTML}
            </div>
            <div class="prod-actions">
              ${docBtn}
              <button class="btn-cart" data-cartid="${p.id}" title="Add to cart">🛒</button>
            </div>
          </div>
        </div>
      </div>
    </div>`;
}


function updateCompareBar(){
  const bar = document.getElementById("compareBar");
  const slots = document.getElementById("compareSlots");
  const btn = document.getElementById("btnCompare");

  if(compareList.length === 0){ bar.classList.remove("visible"); return; }
  bar.classList.add("visible");

  const maxSlots = 4;
  let html = "";
  for(let i=0; i<maxSlots; i++){
    if(i < compareList.length){
      const p = PRODUCTS.find(x=>x.id===compareList[i]);
      html += `<div class="compare-slot"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${p.name}</span><button class="rm-btn" onclick="removeCompare(${p.id})">✕</button></div>`;
    } else {
      html += `<div class="compare-slot empty">+ Add product</div>`;
    }
  }
  slots.innerHTML = html;
  btn.disabled = compareList.length < 2;
}

function removeCompare(id){
  compareList = compareList.filter(x=>x!==id);
  const chk = document.getElementById("cmp"+id);
  if(chk) chk.checked = false;
  updateCompareBar();
}

function clearCompare(){
  compareList = [];
  document.querySelectorAll(".compare-chk").forEach(c=>c.checked=false);
  updateCompareBar();
}


function openCompareModal(){
  if(compareList.length < 2) return;
  const prods = compareList.map(id => PRODUCTS.find(p=>p.id===id));
  const allSpecKeys = [...new Set(prods.flatMap(p=>Object.keys(p.specs)))];

  let html = `<div style="overflow-x:auto"><table class="compare-table">`;
    
    html += `<tr><th>Feature</th>${prods.map(p=>`<th><div class="compare-product-name">${p.name}</div><div class="compare-product-brand" style="color:${brandColors[p.brand]||"var(--accent)"}">${p.brand}</div><div class="compare-product-price">Rs. ${p.price.toLocaleString()}</div></th>`).join("")}</tr>`;
    
  html += `<tr><td>Category</td>${prods.map(p=>`<td>${p.cat}</td>`).join("")}</tr>`;
  
  html += `<tr><td>Material</td>${prods.map(p=>`<td>${p.material}</td>`).join("")}</tr>`;
  
  allSpecKeys.forEach(key => {
    const vals = prods.map(p => p.specs[key] || "—");
    html += `<tr><td>${key}</td>${vals.map(v=>`<td>${v}</td>`).join("")}</tr>`;
  });
  
  const minPrice = Math.min(...prods.map(p=>p.price));
  html += `<tr><td>Price</td>${prods.map(p=>`<td class="${p.price===minPrice?"win-cell":""}">Rs. ${p.price.toLocaleString()}${p.price===minPrice?" ✅":""}</td>`).join("")}</tr>`;
  
  html += `<tr><td>Spec Sheet</td>${prods.map(p=>`<td><button onclick="downloadDoc(${p.id})" style="background:none;border:none;color:var(--accent);cursor:pointer;font-size:.82rem;padding:0;font-family:'Outfit',sans-serif;font-weight:600;">📄 Download</button></td>`).join("")}</tr>`;

  html += `</table></div>`;
  document.getElementById("compareModalBody").innerHTML = html;
  document.getElementById("compareModal").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCompareModal(){
  document.getElementById("compareModal").classList.remove("open");
  document.body.style.overflow = "";
}
document.getElementById("compareModal").addEventListener("click", function(e){
  if(e.target===this) closeCompareModal();
});


document.querySelectorAll(".brand-btn").forEach(btn => {
  btn.addEventListener("click", function(){
    document.querySelectorAll(".brand-btn").forEach(b=>b.classList.remove("active"));
    this.classList.add("active");
    activeBrand = this.dataset.brand;
    render();
  });
});


document.querySelectorAll(".pill").forEach(pill => {
  pill.addEventListener("click", function(){
    document.querySelectorAll(".pill").forEach(p=>p.classList.remove("active"));
    this.classList.add("active");
    activeCat = this.dataset.cat;
    render();
  });
});


document.getElementById("searchInput").addEventListener("input", function(){
  searchTerm = this.value;
  render();
});


document.getElementById("sortSel").addEventListener("change", function(){
  sortMode = this.value;
  render();
});


window.addEventListener("scroll", function(){
  document.getElementById("toTop").classList.toggle("show", scrollY > 450);
}, {passive:true});


function showToast(msg){
  let t = document.getElementById("toast");
  if(!t){
    t = document.createElement("div");
    t.id = "toast";
    t.style.cssText = "position:fixed;bottom:8rem;left:50%;transform:translateX(-50%);background:var(--surface);border:1px solid var(--accent);color:var(--text);padding:.6rem 1.4rem;border-radius:22px;font-size:.82rem;font-weight:600;z-index:2000;pointer-events:none;transition:opacity .3s";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.opacity = "1";
  clearTimeout(t._timer);
  t._timer = setTimeout(()=>{t.style.opacity="0"},2000);
}


const statObs = new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");statObs.unobserve(e.target);}});
},{threshold:.1});
document.querySelectorAll(".fade-up").forEach(el=>statObs.observe(el));


let checkoutList = []; 

function openCheckout(){
  document.getElementById("ckOverlay").classList.add("open");
  document.getElementById("ckPanel").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeCheckout(){
  document.getElementById("ckOverlay").classList.remove("open");
  document.getElementById("ckPanel").classList.remove("open");
  document.body.style.overflow = "";
}

function ckUpdateNav(){
  const total = checkoutList.reduce((s,x)=>s+x.qty,0);
  document.getElementById("ckBadge").textContent = total;
  const dot = document.getElementById("ckTriggerDot");
  dot.classList.toggle("show", total > 0);
}

function ckRender(){
  const body   = document.getElementById("ckBody");
  const empty  = document.getElementById("ckEmpty");
  const foot   = document.getElementById("ckFoot");
  const summary= document.getElementById("ckSummary");
  const badge  = document.getElementById("ckBadge");

  const total = checkoutList.reduce((s,x)=>s+x.qty,0);
  badge.textContent = total;
  ckUpdateNav();

  
  body.querySelectorAll(".ck-item").forEach(el=>el.remove());

  if(checkoutList.length===0){
    empty.style.display="flex";
    foot.style.display="none";
    return;
  }
  empty.style.display="none";
  foot.style.display="flex";

  let subtotal=0, itemCount=0;

  checkoutList.forEach(entry=>{
    const p = PRODUCTS.find(x=>x.id===entry.id);
    if(!p) return;
    const lineTotal = p.price * entry.qty;
    subtotal += lineTotal;
    itemCount += entry.qty;
    const color = brandColors[p.brand]||"var(--accent)";

    const row = document.createElement("div");
    row.className = "ck-item";
    row.innerHTML = `
      <img class="ck-item-img" src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2256%22 height=%2256%22%3E%3Crect width=%2256%22 height=%2256%22 fill=%22%23333%22/%3E%3C/svg%3E'"/>
      <div class="ck-item-info">
        <div class="ck-item-brand" style="color:${color}">${p.brand}</div>
        <div class="ck-item-name" title="${p.name}">${p.name}</div>
        <div class="ck-item-cat">${p.cat}</div>
      </div>
      <div class="ck-item-right">
        <div class="ck-item-price">Rs. ${lineTotal.toLocaleString()}</div>
        <div class="ck-qty">
          <button class="ck-qty-btn" onclick="ckChangeQty(${p.id},-1)" title="Decrease">−</button>
          <span class="ck-qty-val">${entry.qty}</span>
          <button class="ck-qty-btn" onclick="ckChangeQty(${p.id},1)" title="Increase">+</button>
        </div>
        <button class="ck-rm" onclick="ckRemove(${p.id})" title="Remove">✕</button>
      </div>`;
    body.appendChild(row);
  });

  
  const shipping = subtotal >= 2000 ? 0 : 200;
  const grandTotal = subtotal + shipping;
  summary.innerHTML = `
    <div class="ck-summary-row"><span>${itemCount} item${itemCount!==1?"s":""}</span><span>Rs. ${subtotal.toLocaleString()}</span></div>
    <div class="ck-summary-row"><span>Shipping</span><span>${shipping===0?'<span style="color:#22c55e;font-weight:700">Free</span>':'Rs. '+shipping}</span></div>
    <div class="ck-summary-row total"><span>Total</span><span>Rs. ${grandTotal.toLocaleString()}</span></div>
    ${subtotal>0&&subtotal<2000?`<div style="font-size:.68rem;color:var(--text3);text-align:right;margin-top:.1rem">Spend Rs. ${(2000-subtotal).toLocaleString()} more for free shipping</div>`:''}`;
}

function ckAddProduct(id){
  const existing = checkoutList.find(x=>x.id===id);
  if(existing){ existing.qty++; }
  else{ checkoutList.push({id,qty:1}); }
  ckRender();
}

function ckChangeQty(id, delta){
  const entry = checkoutList.find(x=>x.id===id);
  if(!entry) return;
  entry.qty = Math.max(1, entry.qty + delta);
  ckRender();
}

function ckRemove(id){
  checkoutList = checkoutList.filter(x=>x.id!==id);
  // uncheck the compare checkbox if still on page
  const chk = document.getElementById("cmp"+id);
  if(chk){ chk.checked = false; }
  // also remove from compareList if there
  compareList = compareList.filter(x=>x!==id);
  updateCompareBar();
  ckRender();
}

function clearCheckout(){
  checkoutList.forEach(entry=>{
    const chk = document.getElementById("cmp"+entry.id);
    if(chk) chk.checked = false;
  });
  checkoutList = [];
  compareList = compareList.filter(id=>!checkoutList.find(x=>x.id===id));
  updateCompareBar();
  ckRender();
}

function placeOrder(){
  if(checkoutList.length===0) return;
  const names = checkoutList.map(e=>{
    const p=PRODUCTS.find(x=>x.id===e.id);
    return p?`${p.name} ×${e.qty}`:"";
  }).filter(Boolean).join(", ");
  showToast("Order placed! Thank you 🎉");
  setTimeout(()=>{
    checkoutList=[];
    document.querySelectorAll(".compare-chk").forEach(c=>c.checked=false);
    compareList=[];
    updateCompareBar();
    ckRender();
    closeCheckout();
  },1400);
}



render();