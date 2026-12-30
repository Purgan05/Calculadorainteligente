let listaProductos = [

    // ══════════════════════════════════════════════════
    //  PAQUETERÍAS — va de primeras (id 1, orden 0)
    // ══════════════════════════════════════════════════

    { id: 1, categoria: 'vapes', activo: true, orden: 0, agotado: false, nombre: "Paqueterías", modelo: "Coste de Envío", precio: 400, img: "img/vapes/paqueteria.jpeg", sabores: [
        { nombre: "Escoge tus sabores por WhatsApp", disponible: true }
    ]},

    // ══════════════════════════════════════════════════
    //  WAKA — ids 2 al 14, en su orden (de mayor a menor puffs)
    // ══════════════════════════════════════════════════

    { id: 2, categoria: 'vapes', activo: true, orden: 1, agotado: true, nombre: "Waka Optimus 100k", modelo: "100000 Puffs", precio: 295, img: "img/vapes/waka_100k.webp", sabores: [
        { nombre: "Cool Mint", disponible: true },
        { nombre: "Strawberry Kiwi", disponible: true },
        { nombre: "Mr Peach", disponible: true },
        { nombre: "Fresh Mint", disponible: true },
        { nombre: "Strawberry", disponible: true },
        { nombre: "Strawberry Grape", disponible: true },
        { nombre: "Watermelon", disponible: true },
        { nombre: "Grape Mint", disponible: true },
        { nombre: "Peach Blue Raspberry", disponible: true }
    ]},

    { id: 3, categoria: 'vapes', activo: true, orden: 2, agotado: true, nombre: "Waka Jupiter 50k", modelo: "50000 Puffs", precio: 250, img: "img/vapes/waka_jupiter_50k.webp", sabores: [
        { nombre: "Greape Gummy", disponible: true },
        { nombre: "Blueberry Rasphberry", disponible: true },
        { nombre: "Fresh Mint", disponible: true },
        { nombre: "Blue Razz Blackberry", disponible: true },
        { nombre: "Cranberry Grape", disponible: true },
        { nombre: "Watermelon Chill", disponible: true },
        { nombre: "Dark Cherry", disponible: true },
        { nombre: "Triple Berry", disponible: true },
        { nombre: "Strawberry Raspberry", disponible: true },
        { nombre: "Cranberry Lemon", disponible: true },
        { nombre: "Sour Watermelon Peach", disponible: true }
    ]},

    { id: 4, categoria: 'vapes', activo: true, orden: 3, agotado: true, nombre: "Waka Icon 50K", modelo: "50000 Puffs", precio: 245, img: "img/vapes/waka_50k.webp", sabores: [
        { nombre: "Kiwi Dragon Berry", disponible: true },
        { nombre: "Strawberry Guava", disponible: true },
        { nombre: "Peach Mango Watermelon", disponible: true },
        { nombre: "Cherry Watermelon", disponible: true },
        { nombre: "Fresh Mint", disponible: true },
        { nombre: "Strawberry Kiwi", disponible: true },
        { nombre: "Grape Strawberry", disponible: true },
        { nombre: "Watermelon Ice", disponible: true },
        { nombre: "Blueberry Mint", disponible: true },
        { nombre: "Cool Mint", disponible: true }
    ]},

    { id: 5, categoria: 'vapes', activo: true, orden: 4, agotado: false, nombre: "Waka Blast 50k", modelo: "50000 Puffs", precio: 250, img: "img/vapes/waka_blast_50k.webp", sabores: [
        { nombre: "Strawberry Kiwi", disponible: true },
        { nombre: "Mango Peach Watermelon", disponible: true },
        { nombre: "Blueberry Raspberry", disponible: true },
        { nombre: "Dark Cherry", disponible: true },
        { nombre: "Strawberry Watermelon", disponible: true },
        { nombre: "Strawberry Banana", disponible: true },
        { nombre: "Banana Ice", disponible: true },
        { nombre: "Watermelon Chill", disponible: true },
        { nombre: "Fresh Mint", disponible: true },
        { nombre: "Kiwi Passion Fruit Guava", disponible: true }
    ]},

    { id: 6, categoria: 'vapes', activo: false, orden: 5, agotado: false, nombre: "Waka 45k", modelo: "45000 Puffs", precio: 240, img: "img/vapes/waka_45k.webp", sabores: [
        { nombre: "Strawberry Watermelon", disponible: true },
        { nombre: "Passion Fruit Orange", disponible: true },
        { nombre: "Menthol", disponible: true },
        { nombre: "Black Cherry", disponible: true },
        { nombre: "Mixed Berries", disponible: true },
        { nombre: "Grape Candy", disponible: true },
        { nombre: "Sour Apple", disponible: true },
        { nombre: "Strawberry Kiwi", disponible: true },
        { nombre: "Blue Raspberry", disponible: true }
    ]},

    { id: 7, categoria: 'vapes', activo: true, orden: 6, agotado: false, nombre: "Waka Burst 36K", modelo: "36000 Puffs", precio: 240, img: "img/vapes/waka_burst_36k.webp", sabores: [
        { nombre: "Blue Razz Ice", disponible: true },
        { nombre: "Watermelon Ice", disponible: true },
        { nombre: "Strawberry Banana", disponible: true },
        { nombre: "Miami Mint", disponible: true },
        { nombre: "Blueberry Watermelon", disponible: true },
        { nombre: "Strawberry Kiwi", disponible: true },
        { nombre: "Cherry Bomb", disponible: true },
        { nombre: "Peach Mango Watermelon", disponible: true },
        { nombre: "Pink Lemonade", disponible: true },
        { nombre: "Grape Ice", disponible: true },
        { nombre: "Forest Berries", disponible: true },
        { nombre: "Tulum Mint", disponible: true },
        { nombre: "Strawberry Refresher", disponible: true },
        { nombre: "Mr. Blue", disponible: true },
        { nombre: "Blueberry Splash", disponible: true },
        { nombre: "Mexico Mango", disponible: true },
        { nombre: "Danonino Creamy", disponible: true }
    ]},

    { id: 8, categoria: 'vapes', activo: true, orden: 7, agotado: true, nombre: "Waka Blade 33K", modelo: "33000 Puffs", precio: 225, img: "img/vapes/waka_blade_33k.webp", sabores: [
        { nombre: "Skittles", disponible: false },
        { nombre: "Lychee Ice", disponible: true },
        { nombre: "Peach", disponible: true },
        { nombre: "Peach Blue Raspberry", disponible: true },
        { nombre: "Strawberry Mint", disponible: false },
        { nombre: "Blueberry Mint", disponible: false },
        { nombre: "Fresh Mint", disponible: false },
        { nombre: "Green Apple", disponible: false },
        { nombre: "Watermenlon Chill", disponible: false },
        { nombre: "Blue Razz", disponible: false },
        { nombre: "Cherry Peach", disponible: false },
        { nombre: "Coco Strawberry", disponible: false },
        { nombre: "Blueberry Splash", disponible: false },
        { nombre: "Watermelon Mint", disponible: false },
        { nombre: "Miami Mint", disponible: false },
        { nombre: "Kiwi Dragon Fruit", disponible: false },
        { nombre: "Passion Fruit", disponible: false }
    ]},

    { id: 9, categoria: 'vapes', activo: true, orden: 8, agotado: true, nombre: "Waka Pro 30k", modelo: "30000 Puffs", precio: 215, img: "img/vapes/waka_new_30k.webp", sabores: [
        { nombre: "Strawberry Watermelon", disponible: true },
        { nombre: "Cherry Watermelon Mint", disponible: true },
        { nombre: "Fresh Mint", disponible: true },
        { nombre: "Strawberry Grape", disponible: true },
        { nombre: "Peach Blue Raspberry", disponible: true },
        { nombre: "Strawberry Kiwi", disponible: true },
        { nombre: "Blueberry Splash", disponible: true },
        { nombre: "Strawberry Mint", disponible: true },
        { nombre: "Miami Mint", disponible: true },
        { nombre: "Coco Strawberry", disponible: true },
        { nombre: "Peach Mango Watermelon", disponible: true },
        { nombre: "Blueberry Mint", disponible: true },
        { nombre: "Strawberry Burst", disponible: true }
    ]},

    { id: 10, categoria: 'vapes', activo: true, orden: 9, agotado: true, nombre: "Waka Titan 30K", modelo: "30000 Puffs", precio: 215, img: "img/vapes/waka_titan_30k.webp", sabores: [
        { nombre: "Fresh Mint", disponible: false },
        { nombre: "Watermelon Ice", disponible: false },
        { nombre: "Peach Blue Raspberry Ice", disponible: false },
        { nombre: "Sour Blueberry Raspberry Ice", disponible: false },
        { nombre: "Strawberry Kiwi Ice", disponible: false },
        { nombre: "Strawberry Mango Ice", disponible: false },
        { nombre: "Juicy Grape Ice", disponible: false },
        { nombre: "Cool Mint", disponible: false },
        { nombre: "Cherry Soda Ice", disponible: true },
        { nombre: "Banana Berry Ice", disponible: true },
        { nombre: "Guava Raspberry Ice", disponible: true }
    ]},

    { id: 11, categoria: 'vapes', activo: true, orden: 10, agotado: true, nombre: "Waka 25K", modelo: "25000 Puffs", precio: 195, img: "img/vapes/waka_25k.webp", sabores: [
        { nombre: "Blue Razz Blackberry", disponible: true },
        { nombre: "Triple Mango", disponible: false },
        { nombre: "Strawberry Banana", disponible: false },
        { nombre: "Sea Salt Lemon", disponible: false },
        { nombre: "Cranberry Grape", disponible: false },
        { nombre: "Triple Berry", disponible: true },
        { nombre: "Sour Fruit Gummy", disponible: false },
        { nombre: "Kiwi Passion Guava", disponible: false },
        { nombre: "Dark Cherry", disponible: true },
        { nombre: "Strawberry Kiwi", disponible: true },
        { nombre: "Fresh Mint", disponible: true },
        { nombre: "Strawberry Raspberry", disponible: false },
        { nombre: "Sour Apple", disponible: false },
        { nombre: "Cappuccino", disponible: false },
        { nombre: "Blueberry Raspberry", disponible: true },
        { nombre: "Watermelon Chill", disponible: true }
    ]},

    { id: 12, categoria: 'vapes', activo: true, orden: 11, agotado: true, nombre: "Waka DM 15K", modelo: "15000 Puffs", precio: 175, img: "img/vapes/waka_15k.webp", sabores: [
        { nombre: "Fresh Mint", disponible: true },
        { nombre: "Peach Blue Raspberry", disponible: true },
        { nombre: "Cherry Berry", disponible: true },
        { nombre: "Strawberry Kiwi", disponible: true },
        { nombre: "Peach Mango Water", disponible: true },
        { nombre: "Kiwi Dragon Berry", disponible: true },
        { nombre: "Strawberry Burst", disponible: true },
        { nombre: "Cool Mint", disponible: true },
        { nombre: "Green Grape Ice", disponible: true },
        { nombre: "Strawberry Grape", disponible: true },
        { nombre: "Strawberry Banana", disponible: true },
        { nombre: "Watermelon Kiwi", disponible: true },
        { nombre: "Mojito Mint", disponible: true }
    ]},

    { id: 13, categoria: 'vapes', activo: true, orden: 12, agotado: true, nombre: "Waka Slim 12K", modelo: "12000 Puffs", precio: 145, img: "img/vapes/waka_slim_12k.webp", sabores: [
        { nombre: "Cool Mint", disponible: true },
        { nombre: "Grape Mint", disponible: true },
        { nombre: "Peach Ice", disponible: true },
        { nombre: "Blueberry Mint", disponible: true },
        { nombre: "Cherry Ice", disponible: true },
        { nombre: "Fresh Mint", disponible: true },
        { nombre: "Mango Ice", disponible: true },
        { nombre: "Mixed Berry Ice", disponible: true },
        { nombre: "Strawberry Mint", disponible: true },
        { nombre: "Watermelon Mint", disponible: true }
    ]},

    { id: 14, categoria: 'vapes', activo: true, orden: 13, agotado: true, nombre: "Waka Go 10K", modelo: "10000 Puffs", precio: 135, img: "img/vapes/waka_go_10k.webp", sabores: [
        { nombre: "Mr Peach", disponible: true },
        { nombre: "Lychee Burst", disponible: true },
        { nombre: "Piña colada", disponible: true },
        { nombre: "Grape Mint", disponible: true },
        { nombre: "Fresh Mint", disponible: true },
        { nombre: "Cool Mint", disponible: true },
        { nombre: "Strawberry coco", disponible: true },
        { nombre: "Peach Blue Raspberry", disponible: true },
        { nombre: "Blackberry", disponible: true },
        { nombre: "Double Mint", disponible: true },
        { nombre: "Strawberry Kiwi", disponible: true },
        { nombre: "Cherry Watermelon", disponible: true },
        { nombre: "Blueberry Mint", disponible: true }
    ]},

    // ══════════════════════════════════════════════════
    //  RESTO — en el orden de la lista de Iker
    // ══════════════════════════════════════════════════

    { id: 15, categoria: 'vapes', activo: true, orden: 14, agotado: false, nombre: "Maskking Extre 100K", modelo: "100000 Puffs", precio: 180, img: "img/vapes/maskking_100k.webp", sabores: [
        { nombre: "Banana Taffi Freeze", disponible: true },
        { nombre: "Wild Cherry Slush", disponible: true },
        { nombre: "Fruity Cool Strawberry", disponible: true },
        { nombre: "Mexico Mango", disponible: true },
        { nombre: "Watermelon Ice", disponible: true },
        { nombre: "Sour Apple Ice", disponible: true },
        { nombre: "Frozen Piña Colada", disponible: true },
        { nombre: "Miami Mint", disponible: true },
        { nombre: "Strawberry B-Burst", disponible: true },
        { nombre: "Strawberry Watermelon", disponible: true },
        { nombre: "Blue Razz Ice", disponible: true },
        { nombre: "Grape Slush", disponible: true },
        { nombre: "Juicy Peach Ice", disponible: true }
    ]},

    { id: 16, categoria: 'vapes', activo: true, orden: 15, agotado: false, nombre: "Geek Bar Somax", modelo: "80000 Puffs", precio: 250, img: "img/vapes/geek_somax_80k.webp", sabores: [
        { nombre: "Miami Mint", disponible: true },
        { nombre: "México Mango", disponible: true },
        { nombre: "Fcuking Fab", disponible: true },
        { nombre: "Strawberry Watermelon", disponible: true },
        { nombre: "Pina Colada Ice", disponible: true },
        { nombre: "Watermelon Ice", disponible: true },
        { nombre: "Mixed Berry", disponible: true },
        { nombre: "Blue Razz Ice", disponible: true }
    ]},

    { id: 17, categoria: 'vapes', activo: true, orden: 16, agotado: false, nombre: "METEOR 70k", modelo: "70000 Puffs", precio: 115, img: "img/vapes/meteor_70k.jpeg", sabores: [
        { nombre: "Sour Apple", disponible: true },
        { nombre: "Kiwi Guava Passion Fruit", disponible: true },
        { nombre: "Strawberry Kiwi", disponible: true },
        { nombre: "Triple Melon Mint", disponible: true }
    ]},

    { id: 18, categoria: 'vapes', activo: true, orden: 17, agotado: true, nombre: "Geek Bar 50k", modelo: "50000 Puffs", precio: 245, img: "img/vapes/geek_bar_50k.webp", sabores: [
        { nombre: "Watermelon BubbleGum", disponible: true },
        { nombre: "Grape Ice", disponible: true },
        { nombre: "Strawberry Ice", disponible: true },
        { nombre: "Mexico Mango", disponible: true },
        { nombre: "Cool Mint", disponible: true },
        { nombre: "Peach & Watermelon", disponible: true },
        { nombre: "Sour Apple Ice", disponible: true },
        { nombre: "Peach & Berries", disponible: true },
        { nombre: "Grape & Raspberry", disponible: true },
        { nombre: "Double Apple", disponible: true },
        { nombre: "Blueberry Raspberry", disponible: true },
        { nombre: "Mixed Berries", disponible: true },
        { nombre: "Sour Candy", disponible: true }
    ]},

    { id: 19, categoria: 'vapes', activo: true, orden: 18, agotado: false, nombre: "Elux Astra 50k", modelo: "50000 Puffs", precio: 140, img: "img/vapes/elux_50k.webp", sabores: [
        { nombre: "Mixed Fruit", disponible: true },
        { nombre: "Juicy Peach", disponible: true },
        { nombre: "Miami Mint", disponible: true },
        { nombre: "Pink Lemonade", disponible: true },
        { nombre: "Strawnana", disponible: true },
        { nombre: "Watermelon Ice", disponible: true },
        { nombre: "Tiger Blood", disponible: true },
        { nombre: "Gummy Bear", disponible: true },
        { nombre: "Strawberry Ice", disponible: true },
        { nombre: "Crazy Berry", disponible: true },
        { nombre: "Tobacco", disponible: true },
        { nombre: "Blue Razz ice", disponible: true },
        { nombre: "Sour Fcuking Fab", disponible: true },
        { nombre: "Sour Mango Pineapple", disponible: true },
        { nombre: "Strawberry Kiwi Ice", disponible: true }
    ]},

    { id: 20, categoria: 'vapes', activo: true, orden: 19, agotado: false, nombre: "Nexa Ultra 50k", modelo: "50000 Puffs", precio: 135, img: "img/vapes/nexa_ultra_50k.webp", sabores: [
        { nombre: "White Gummy Ice", disponible: true },
        { nombre: "Sour Apple Ice", disponible: true },
        { nombre: "Watermelon Ice", disponible: true },
        { nombre: "Fcuking FAB", disponible: true },
        { nombre: "Strawberry Colada", disponible: true },
        { nombre: "Guava Pinneaple Shake", disponible: true },
        { nombre: "Cool Mint", disponible: true },
        { nombre: "Winter Green", disponible: true },
        { nombre: "Georgia Peach Ice", disponible: true },
        { nombre: "Sour Watermelon", disponible: true },
        { nombre: "Strawberry Banana", disponible: true },
        { nombre: "Triple Berry", disponible: true }
    ]},

    { id: 21, categoria: 'vapes', activo: true, orden: 20, agotado: false, nombre: "Flavors BEATS 50k", modelo: "50000 Puffs", precio: 99, img: "img/vapes/flavor_beast_50k.jpeg", sabores: [
        { nombre: "Orange Soda", disponible: true },
        { nombre: "Wekeend Watermelon", disponible: true },
        { nombre: "Packin Peach Berry", disponible: true },
        { nombre: "Fcking Fab", disponible: true },
        { nombre: "Slaaming Sour Gummy", disponible: true },
        { nombre: "Lemon Lime Soda", disponible: true },
        { nombre: "Froot Licious.", disponible: true },
        { nombre: "Bussin Banana.", disponible: true }
    ]},

    { id: 22, categoria: 'vapes', activo: true, orden: 21, agotado: false, nombre: "Suonon 50k", modelo: "50000 Puffs", precio: 99, img: "img/vapes/suonon_50k.jpeg", sabores: [
        { nombre: "Miami Mint", disponible: true },
        { nombre: "Blue Razz Ice", disponible: true },
        { nombre: "Fcking Fab", disponible: true },
        { nombre: "Berry Crush", disponible: true },
        { nombre: "Sour Chill Apple", disponible: true },
        { nombre: "Dragon Melon", disponible: true },
        { nombre: "Freezy Pina Colada", disponible: true },
        { nombre: "Black Berry FAB", disponible: true },
        { nombre: "Watermelon Ice", disponible: true },
        { nombre: "The Mighty Peach", disponible: true },
        { nombre: "Blue Watermelon", disponible: true },
        { nombre: "The Mighty Straw", disponible: true },
        { nombre: "The Mighty Grape", disponible: true },
        { nombre: "B Burst", disponible: true },
        { nombre: "The Mighty Mango", disponible: true },
        { nombre: "Freezy Banana", disponible: true }
    ]},

    { id: 23, categoria: 'vapes', activo: true, orden: 22, agotado: false, nombre: "Lost Angel 50k", modelo: "50000 Puffs", precio: 99, img: "img/vapes/Lost_angel_50k.webp", sabores: [
        { nombre: "ICE MINTZ", disponible: true },
        { nombre: "TROPICAL BOOM", disponible: true },
        { nombre: "FCUKING FAB", disponible: true },
        { nombre: "FRAPPE", disponible: true },
        { nombre: "BLACKBERRY B-POP", disponible: true },
        { nombre: "STRAWBERRY ICE", disponible: true },
        { nombre: "WATERMELON ICE", disponible: true },
        { nombre: "BLUEBERRY WATERMELON", disponible: true },
        { nombre: "STRAWBERRY BANANA", disponible: true },
        { nombre: "MIAMI MINT", disponible: true },
        { nombre: "BLUE RAZZ ICE", disponible: true },
        { nombre: "BERRY BLIZZ", disponible: true }
    ]},

    { id: 24, categoria: 'vapes', activo: true, orden: 23, agotado: false, nombre: "Mk jumbo II", modelo: "50000 Puffs", precio: 25, img: "img/vapes/mk_jumbo_50k.webp", sabores: [
        { nombre: "Pure Tobacco", disponible: true }
    ]},

    { id: 25, categoria: 'vapes', activo: true, orden: 24, agotado: false, nombre: "Nexa Ultra II 50k", modelo: "50000 Puffs", precio: 135, img: "img/vapes/nexa_ultra2_50k.webp", sabores: [
        { nombre: "Miami Mint", disponible: true },
        { nombre: "Lemon Frozen", disponible: true },
        { nombre: "Sour Apple Ice", disponible: true },
        { nombre: "Blue Razz Ice", disponible: true },
        { nombre: "White Gummy", disponible: true },
        { nombre: "Strawberry Banana", disponible: true },
        { nombre: "Georgia Peach Ice", disponible: true },
        { nombre: "Strawberry Ice", disponible: true },
        { nombre: "Strawberry Mango", disponible: true },
        { nombre: "Strawberry Colada", disponible: true },
        { nombre: "Blueberry Watermelon", disponible: true },
        { nombre: "BP", disponible: true },
        { nombre: "Black Cherry", disponible: true },
        { nombre: "Fcuking Fab", disponible: true }
    ]},

    { id: 26, categoria: 'vapes', activo: true, orden: 25, agotado: false, nombre: "Tomoro 50k", modelo: "50000 Puffs", precio: 90, img: "img/vapes/tomoro_50k.jpeg", sabores: [
        { nombre: "Escoge tus sabores por WhatsApp", disponible: true }
    ]},

    { id: 27, categoria: 'vapes', activo: true, orden: 26, agotado: false, nombre: "Nimmbox 50k", modelo: "50000 Puffs", precio: 75, img: "img/vapes/nimmbox_50k.jpeg", sabores: [
        { nombre: "Escoge tus sabores por WhatsApp", disponible: true }
    ]},

    { id: 28, categoria: 'vapes', activo: true, orden: 27, agotado: true, nombre: "iPlay Burst 45K", modelo: "45000 Puffs", precio: 185, img: "img/vapes/iplay_burst_45k.webp", sabores: [
        { nombre: "Raspberry Watermelon", disponible: true },
        { nombre: "Cool Mint", disponible: true },
        { nombre: "Pineapple Mango", disponible: true },
        { nombre: "Blueberry Mint", disponible: true },
        { nombre: "Watermelon Bubblegum", disponible: true },
        { nombre: "Blueberry Ice", disponible: true },
        { nombre: "Kiwi Guava Passion", disponible: true },
        { nombre: "Peach Mint", disponible: true },
        { nombre: "Apple Pear", disponible: true },
        { nombre: "Grapefruit Berry", disponible: true },
        { nombre: "Juicy Grape", disponible: true },
        { nombre: "Strawberry Lychee", disponible: true }
    ]},

    { id: 29, categoria: 'vapes', activo: true, orden: 28, agotado: true, nombre: "Maskking Jumbo 40K", modelo: "40000 Puffs", precio: 230, img: "img/vapes/maskking_40k.webp", sabores: [
        { nombre: "Espreso velvet", disponible: true },
        { nombre: "Coffe gum blis", disponible: true },
        { nombre: "Miami Mint", disponible: true },
        { nombre: "Grape Strom", disponible: true },
        { nombre: "Apple zing", disponible: true },
        { nombre: "Gold Tabacco", disponible: true },
        { nombre: "Black cherry Peach", disponible: true },
        { nombre: "Strawberry Kiwi", disponible: true },
        { nombre: "Mixed Berries", disponible: true },
        { nombre: "Vainilla Ice Cream", disponible: true },
        { nombre: "Strawberry Watermelon", disponible: true },
        { nombre: "Zesty Grapefruit", disponible: true },
        { nombre: "Apple Pear Melody", disponible: true },
        { nombre: "Cucumber Grapefruit", disponible: true },
        { nombre: "Clear", disponible: true },
        { nombre: "Passion fruit mango", disponible: true }
    ]},

    { id: 30, categoria: 'vapes', activo: true, orden: 29, agotado: true, nombre: "NEXA x Wonder 40K", modelo: "40000 Puffs", precio: 195, img: "img/vapes/nexa_40k.webp", sabores: [
        { nombre: "Monster Claw", disponible: true },
        { nombre: "Strawberry Kiwi", disponible: true },
        { nombre: "Strawberry Rush", disponible: true },
        { nombre: "Strawberry Watermelon", disponible: true },
        { nombre: "Watermelon Shock", disponible: true },
        { nombre: "Blueberry Burst", disponible: true },
        { nombre: "Blackberry Storm", disponible: true },
        { nombre: "Grape Frost", disponible: true },
        { nombre: "Mango Blaze", disponible: true },
        { nombre: "Mint Chill", disponible: true }
    ]},

    { id: 31, categoria: 'vapes', activo: true, orden: 30, agotado: true, nombre: "Ijoy Uranus 40k", modelo: "40000 Puffs", precio: 145, img: "img/vapes/ijoy_uranus_40k.webp", sabores: [
        { nombre: "Pink Lemonade", disponible: true },
        { nombre: "Juicy Peach", disponible: true },
        { nombre: "Sour Apple", disponible: true },
        { nombre: "Omg Pop", disponible: true },
        { nombre: "Mexico Mango", disponible: true },
        { nombre: "Sabores mixtos", disponible: true }
    ]},

    { id: 32, categoria: 'vapes', activo: true, orden: 31, agotado: false, nombre: "EBCREATE BC PRO 2026", modelo: "40000 Puffs", precio: 99, img: "img/vapes/ebcreate_bc_pro_40k.webp", sabores: [
        { nombre: "Pink Lemonade", disponible: true },
        { nombre: "Strawberry Kiwi", disponible: true },
        { nombre: "Blue Razz Ice", disponible: true },
        { nombre: "Strawberry Rasphberry Frost", disponible: true },
        { nombre: "Triple Berry", disponible: true },
        { nombre: "Watermelon Peach Frost", disponible: true },
        { nombre: "Golden Berry", disponible: true },
        { nombre: "Aurora Berries", disponible: true },
        { nombre: "Sour Fcking Fab", disponible: true },
        { nombre: "Pineapple POM", disponible: true },
        { nombre: "Clear", disponible: true },
        { nombre: "Toasted Pineapple", disponible: true },
        { nombre: "Raspberry Mallo", disponible: true },
        { nombre: "Tropical Baja", disponible: true },
        { nombre: "Blackberry Grape", disponible: true },
        { nombre: "Winter Mint", disponible: true },
        { nombre: "Black Mint", disponible: true },
        { nombre: "Strawberry Blend", disponible: true },
        { nombre: "Sour Apple Ice", disponible: true },
        { nombre: "Watermelon ice", disponible: true }
    ]},

    { id: 33, categoria: 'vapes', activo: false, orden: 32, agotado: false, nombre: "Instabar BE40k", modelo: "40000 Puffs", precio: 99, img: "img/vapes/insta_bar_be_40k.webp", sabores: [
        { nombre: "Sakura Ice", disponible: true },
        { nombre: "Sour Apple Ice", disponible: true },
        { nombre: "Lemon Lime", disponible: true },
        { nombre: "Cherry Cola", disponible: true }
    ]},

    { id: 34, categoria: 'vapes', activo: true, orden: 33, agotado: false, nombre: "Extre Bar 40k", modelo: "40000 Puffs", precio: 99, img: "img/vapes/extrebar_40k.webp", sabores: [
        { nombre: "Pink & Blue", disponible: true },
        { nombre: "Miami Mint", disponible: true },
        { nombre: "Cool Mint", disponible: true },
        { nombre: "Sour Straws", disponible: true },
        { nombre: "Sour Apple Ice", disponible: true },
        { nombre: "Banana Taffy Freeze", disponible: true },
        { nombre: "Blue Razz Ice", disponible: true },
        { nombre: "Watermelon Ice", disponible: true },
        { nombre: "Blue Ranch Burst", disponible: true },
        { nombre: "Strawberry Watermelon", disponible: true },
        { nombre: "BlackBerry B-Burst", disponible: true },
        { nombre: "Strawberry B-Burst", disponible: true },
        { nombre: "Sour Fcuking Fab", disponible: true },
        { nombre: "Sour Mango Pineapple", disponible: true },
        { nombre: "Strawberry Kiwi Ice", disponible: true }
    ]},

    { id: 35, categoria: 'vapes', activo: true, orden: 34, agotado: true, nombre: "GEEK USA PULSE 40k", modelo: "40000 Puffs", precio: 99, img: "img/vapes/geek_usa_40k.jpeg", sabores: [
        { nombre: "Watermelon Ice", disponible: true },
        { nombre: "Peach Mango Watermelon", disponible: true },
        { nombre: "Sour Mango Pineapple", disponible: true },
        { nombre: "Hawaii Punch", disponible: true },
        { nombre: "Banana Toffee", disponible: true },
        { nombre: "Miami Mint", disponible: true },
        { nombre: "Sour Fcking Fab", disponible: true },
        { nombre: "Watermelon Peach Dragon Fruit", disponible: true }
    ]},

    { id: 36, categoria: 'vapes', activo: true, orden: 35, agotado: false, nombre: "Aura Vape 40k", modelo: "40000 Puffs", precio: 99, img: "img/vapes/aura_vape_40k.webp", sabores: [
        { nombre: "Blue Razz Ice", disponible: true },
        { nombre: "Blackberry B-BRUST", disponible: true },
        { nombre: "Peach Perfect Slush", disponible: true },
        { nombre: "Strawberry Kiwi", disponible: true },
        { nombre: "Sour Apple", disponible: true },
        { nombre: "Miami Mint", disponible: true },
        { nombre: "Cola Slush", disponible: true },
        { nombre: "Sour Mango Pineapple", disponible: true }
    ]},

    { id: 37, categoria: 'vapes', activo: true, orden: 36, agotado: false, nombre: "Rifbar 40k", modelo: "40000 Puffs", precio: 125, img: "img/vapes/rifbar_40k.webp", sabores: [
        { nombre: "Blue Razz Ice", disponible: true },
        { nombre: "Miami Mint", disponible: true },
        { nombre: "Blackberry Pop", disponible: true },
        { nombre: "White Gummy", disponible: true },
        { nombre: "Dragon Fruit Lemonade", disponible: true },
        { nombre: "Pineapple Lime", disponible: true },
        { nombre: "Blackberry Mint", disponible: true },
        { nombre: "Blueberry Pink Lemonade", disponible: true },
        { nombre: "Triple Berry Ice", disponible: true },
        { nombre: "Sour Apple Ice", disponible: true },
        { nombre: "Peach Mango Pineapple", disponible: true }
    ]},

    { id: 38, categoria: 'vapes', activo: true, orden: 37, agotado: false, nombre: "Luffbar 40k", modelo: "40000 Puffs", precio: 90, img: "img/vapes/luffbar_40k.webp", sabores: [
        { nombre: "Fruity Cool Strawberry", disponible: true },
        { nombre: "White Gummy", disponible: true },
        { nombre: "Straw B-Pop", disponible: true },
        { nombre: "Sour Apple Ice", disponible: true },
        { nombre: "Alaska Grape Ice", disponible: true },
        { nombre: "Strawberry Burst", disponible: true },
        { nombre: "Peach Ice", disponible: true },
        { nombre: "Fruity cool dragonfruit", disponible: true },
        { nombre: "Straw Nana", disponible: true },
        { nombre: "Alaska Watermelon Ice", disponible: true }
    ]},

    { id: 39, categoria: 'vapes', activo: true, orden: 38, agotado: false, nombre: "Geak Nexx 40k", modelo: "40000 Puffs", precio: 95, img: "img/vapes/geak_nexx_40k.jpeg", sabores: [
        { nombre: "Escoge tus sabores por WhatsApp", disponible: true }
    ]},

    { id: 40, categoria: 'vapes', activo: true, orden: 39, agotado: false, nombre: "Pillow Talk 40k", modelo: "40000 Puffs", precio: 75, img: "img/vapes/pillow_talk_40k.jpeg", sabores: [
        { nombre: "Escoge tus sabores por WhatsApp", disponible: true }
    ]},

    { id: 41, categoria: 'vapes', activo: true, orden: 40, agotado: false, nombre: "Off Stamp 26k", modelo: "26000 Puffs", precio: 85, img: "img/vapes/off_stamp_26k.jpeg", sabores: [
        { nombre: "Escoge tus sabores por WhatsApp", disponible: true }
    ]},

    { id: 42, categoria: 'vapes', activo: true, orden: 41, agotado: true, nombre: "Fasta 35K", modelo: "35000 Puffs", precio: 135, img: "img/vapes/fasta_35k.webp", sabores: [
        { nombre: "Fcuking Fab Soda", disponible: true },
        { nombre: "Matcha Frappuchino", disponible: true },
        { nombre: "Frozen Mexico Mango", disponible: true },
        { nombre: "Peach Mango Watermelon", disponible: true },
        { nombre: "Mexico Mango", disponible: true },
        { nombre: "Grape Soda", disponible: true },
        { nombre: "Sour Apple", disponible: true },
        { nombre: "Meta Moon Soda", disponible: true }
    ]},

    { id: 43, categoria: 'vapes', activo: false, orden: 42, agotado: true, nombre: "Lost Mary 35K", modelo: "35000 Puffs", precio: 155, img: "img/vapes/lost_mary_35k.webp", sabores: [
        { nombre: "Tigers Blood", disponible: true },
        { nombre: "White Gami", disponible: true },
        { nombre: "Pineapple Lime", disponible: true },
        { nombre: "Strawberry Watermelon", disponible: true },
        { nombre: "Pink Lemonade", disponible: true },
        { nombre: "Scary Berry", disponible: true },
        { nombre: "Blackberry Blueberry", disponible: true },
        { nombre: "Strawberry Kiwi", disponible: true },
        { nombre: "Black Mint", disponible: true }
    ]},

    { id: 44, categoria: 'vapes', activo: true, orden: 43, agotado: false, nombre: "Tomoro 35k", modelo: "35000 Puffs", precio: 95, img: "img/vapes/tomoro_30k.jpeg", sabores: [
        { nombre: "Mexico Mango", disponible: true },
        { nombre: "Blue Razz Ice", disponible: true },
        { nombre: "Strawberry Banana", disponible: true },
        { nombre: "Meta Moon", disponible: true },
        { nombre: "Watermelon Smash", disponible: true },
        { nombre: "Miami Mint", disponible: true },
        { nombre: "Sour Apple Ice", disponible: true },
        { nombre: "B-POP", disponible: true },
        { nombre: "Juicy Peach", disponible: true },
        { nombre: "Sour Fcking Fab", disponible: true }
    ]},

    { id: 45, categoria: 'vapes', activo: true, orden: 44, agotado: false, nombre: "Nexa Pix 35k", modelo: "35000 Puffs", precio: 85, img: "img/vapes/nexa_pix_35k.jpeg", sabores: [
        { nombre: "Escoge tus sabores por WhatsApp", disponible: true }
    ]},

    { id: 46, categoria: 'vapes', activo: true, orden: 45, agotado: true, nombre: "Flamingo 30K", modelo: "30000 Puffs", precio: 70, img: "img/vapes/flamingo_30k.webp", sabores: [
        { nombre: "Banana Coconut", disponible: true },
        { nombre: "Blue Raspberry Magic Cotton", disponible: true },
        { nombre: "Strawberry banana", disponible: true },
        { nombre: "Watermelon", disponible: true },
        { nombre: "Mamba", disponible: true }
    ]},

    { id: 47, categoria: 'vapes', activo: true, orden: 46, agotado: false, nombre: "Halo SYNIX 30K", modelo: "30000 Puffs", precio: 95, img: "img/vapes/halo_30k.webp", sabores: [
        { nombre: "Strawberry Kiwi", disponible: true },
        { nombre: "Watermelon Ice", disponible: true },
        { nombre: "Mexican Mango", disponible: true },
        { nombre: "Miami Mint", disponible: true }
    ]},

    { id: 48, categoria: 'vapes', activo: true, orden: 47, agotado: false, nombre: "fume pro 30k", modelo: "30000 Puffs", precio: 75, img: "img/vapes/fume_pro_30k.webp", sabores: [
        { nombre: "Dubai Chocolate", disponible: true },
        { nombre: "White Grape", disponible: true },
        { nombre: "Black Ice", disponible: true },
        { nombre: "Cherries Starzz", disponible: true },
        { nombre: "Triple Berry Ice", disponible: true },
        { nombre: "Baja Splash", disponible: true },
        { nombre: "Pinneaple Paradise", disponible: true },
        { nombre: "Fcuking Fab", disponible: true },
        { nombre: "Lush Ice", disponible: true },
        { nombre: "Mango Tango", disponible: true },
        { nombre: "Watermelon Wave", disponible: true },
        { nombre: "Texas Citrus Rush", disponible: true },
        { nombre: "Sour Apple", disponible: true },
        { nombre: "Peach Ice", disponible: true }
    ]},

    { id: 49, categoria: 'vapes', activo: true, orden: 48, agotado: false, nombre: "Funda iPhone 30k", modelo: "30000 Puffs", precio: 30, img: "img/vapes/funda_30k.jpeg", sabores: [
        { nombre: "Escoge tus sabores por WhatsApp", disponible: true }
    ]},

    { id: 50, categoria: 'vapes', activo: true, orden: 49, agotado: false, nombre: "LUFFBAR 30k ", modelo: "30000 Puffs", precio: 85, img: "img/vapes/luffbar_30k.jpeg", sabores: [
        { nombre: "Escoge tus sabores por WhatsApp", disponible: true }
    ]},

    { id: 51, categoria: 'vapes', activo: true, orden: 50, agotado: false, nombre: "G-WIN 30k", modelo: "30000 Puffs", precio: 80, img: "img/vapes/g-win.jpeg", sabores: [
        { nombre: "Escoge tus sabores por WhatsApp", disponible: true }
    ]},

    { id: 52, categoria: 'vapes', activo: true, orden: 51, agotado: true, nombre: "Fire Rose 25K", modelo: "25000 Puffs", precio: 45, img: "img/vapes/fire_rose_25k.webp", sabores: [
        { nombre: "Sour Apple", disponible: true },
        { nombre: "Sour Rainbow Candy", disponible: true },
        { nombre: "Watermelon Ice", disponible: true },
        { nombre: "Watermelon Peach", disponible: true },
        { nombre: "Dragon Stranana", disponible: true },
        { nombre: "Red Bom", disponible: true }
    ]},

    { id: 53, categoria: 'vapes', activo: true, orden: 52, agotado: true, nombre: "Velocity 25K", modelo: "25000 Puffs", precio: 45, img: "img/vapes/velocity_25k.webp", sabores: [
        { nombre: "Strawberry Kiwi", disponible: true },
        { nombre: "Blue Cotton Candy", disponible: true }
    ]},

    { id: 54, categoria: 'vapes', activo: true, orden: 53, agotado: false, nombre: "Crystal Mary 25k", modelo: "25000 Puffs", precio: 65, img: "img/vapes/crystal_mary_25k.jpeg", sabores: [
        { nombre: "Escoge tus sabores por WhatsApp", disponible: true }
    ]},

    { id: 55, categoria: 'vapes', activo: true, orden: 54, agotado: false, nombre: "Pachamama", modelo: "25000 Puffs", precio: 65, img: "img/vapes/pachamama_25k.jpeg", sabores: [
        { nombre: "Escoge tus sabores por WhatsApp", disponible: true }
    ]},

    { id: 56, categoria: 'vapes', activo: true, orden: 55, agotado: false, nombre: "Geek Bar USA 20k", modelo: "20000 Puffs", precio: 90, img: "img/vapes/Geekbar_usa_20k.jpeg", sabores: [
        { nombre: "Escoge tus sabores por WhatsApp", disponible: true }
    ]},

    { id: 57, categoria: 'vapes', activo: true, orden: 56, agotado: false, nombre: "Airfuze 20k", modelo: "20000 Puffs", precio: 45, img: "img/vapes/Airfuze.jpeg", sabores: [
        { nombre: "Escoge tus sabores por WhatsApp", disponible: true }
    ]},

    { id: 58, categoria: 'vapes', activo: true, orden: 57, agotado: true, nombre: "Elux Cyberover", modelo: "18000 Puffs", precio: 75, img: "img/vapes/elux_18k.webp", sabores: [
        { nombre: "Confusion", disponible: true }
    ]},

    { id: 59, categoria: 'vapes', activo: true, orden: 58, agotado: true, nombre: "Dominion 16K", modelo: "16000 Puffs", precio: 85, img: "img/vapes/dominion_16k.webp", sabores: [
        { nombre: "Watermelon Blow Pop", disponible: true },
        { nombre: "Watermelon Icy", disponible: true },
        { nombre: "Cherrry Lemon", disponible: true },
        { nombre: "Peach Mango Watermelon", disponible: true },
        { nombre: "Fcuking Awesome", disponible: true },
        { nombre: "Sour Blue Apple", disponible: true },
        { nombre: "Pink Burst", disponible: true },
        { nombre: "Strawberry Watermelon", disponible: true },
        { nombre: "Blueberry Raspberry", disponible: true },
        { nombre: "Cool Mint", disponible: true },
        { nombre: "Purple Rain", disponible: true },
        { nombre: "Strawberry Kiwi", disponible: true },
        { nombre: "Grape Mint", disponible: true },
        { nombre: "Orange Lime", disponible: true },
        { nombre: "Raspberry Grape", disponible: true }
    ]},

    { id: 60, categoria: 'vapes', activo: true, orden: 59, agotado: false, nombre: "Off Stamp 16k", modelo: "16000 Puffs", precio: 55, img: "img/vapes/off_stamp.jpeg", sabores: [
        { nombre: "Escoge tus sabores por WhatsApp", disponible: true }
    ]},

    { id: 61, categoria: 'vapes', activo: true, orden: 60, agotado: true, nombre: "iPlay Box Pro", modelo: "15000 Puffs", precio: 165, img: "img/vapes/iplay_boxpro_15k.webp", sabores: [
        { nombre: "Cherry Cranberry", disponible: true },
        { nombre: "Coco Strawberry", disponible: true },
        { nombre: "Cool Mint", disponible: true },
        { nombre: "Grape Strawberry", disponible: true },
        { nombre: "Kiwi Strawberry", disponible: true },
        { nombre: "Mamba", disponible: true },
        { nombre: "Pink Lemonade", disponible: true },
        { nombre: "Strawberry Watermelon", disponible: true },
        { nombre: "Tulum Mint", disponible: true }
    ]},

    { id: 62, categoria: 'vapes', activo: true, orden: 61, agotado: true, nombre: "RifBar 15K", modelo: "15000 Puffs", precio: 75, img: "img/vapes/rifbar_15k.webp", sabores: [
        { nombre: "Kiwi Passion Fruit Guava", disponible: true },
        { nombre: "Lush Ice", disponible: true },
        { nombre: "Blue Razz", disponible: true },
        { nombre: "Blueberry Mint", disponible: true },
        { nombre: "Sour Cranberry Grape", disponible: true },
        { nombre: "Double Apple", disponible: true },
        { nombre: "Black Ice", disponible: true }
    ]},

    { id: 63, categoria: 'vapes', activo: true, orden: 62, agotado: true, nombre: "Fume x Nicky Jam", modelo: "12000 Puffs", precio: 40, img: "img/vapes/fume_nicky_12k.webp", sabores: [
        { nombre: "Black Hat", disponible: true },
        { nombre: "Peach", disponible: true },
        { nombre: "Ojos Rojos", disponible: true },
        { nombre: "Fresh Wine", disponible: true },
        { nombre: "Sweet Gatas", disponible: true },
        { nombre: "Menta en la Disco", disponible: true },
        { nombre: "69 Banana", disponible: true },
        { nombre: "Lush Medellin", disponible: true },
        { nombre: "Blue Miami", disponible: true },
        { nombre: "Yellow Amanecer", disponible: true },
        { nombre: "Toy Mil", disponible: true },
        { nombre: "Crangri Bear", disponible: true },
        { nombre: "Fenix Beach", disponible: true },
        { nombre: "Caloe Juice", disponible: true },
        { nombre: "Fantasia Fume", disponible: true }
    ]},

    { id: 64, categoria: 'vapes', activo: false, orden: 63, agotado: false, nombre: "Fire Boost 12K", modelo: "12000 Puffs", precio: 18, img: "img/vapes/fire_boost_12k.webp", sabores: [
        { nombre: "Yummy Bear", disponible: true },
        { nombre: "Nana Taffy Ice", disponible: true },
        { nombre: "Prickly Pear Peach", disponible: true },
        { nombre: "Strawnana Freeze", disponible: true },
        { nombre: "Fuji Apple Freeze", disponible: true },
        { nombre: "Soul Mint", disponible: true },
        { nombre: "Watermelon Bubblegum", disponible: true },
        { nombre: "Aloe Grape", disponible: true },
        { nombre: "Melon Berry Ice", disponible: true },
        { nombre: "Black Ice", disponible: true }
    ]},

    { id: 65, categoria: 'vapes', activo: true, orden: 64, agotado: true, nombre: "Flonq Max 10K", modelo: "10000 Puffs", precio: 45, img: "img/vapes/flonq_max_10k.webp", sabores: [
        { nombre: "Cherry Peach Lemonade", disponible: true },
        { nombre: "Watermelon Ice", disponible: true },
        { nombre: "Blue Lemonade", disponible: true },
        { nombre: "Pink Lemonade", disponible: true },
        { nombre: "Yummy Bear", disponible: true },
        { nombre: "Strawberry Ice Cream", disponible: true }
    ]},

    { id: 66, categoria: 'vapes', activo: true, orden: 65, agotado: true, nombre: "Jooyo 10K", modelo: "10000 Puffs", precio: 30, img: "img/vapes/jooyo_10k.webp", sabores: [
        { nombre: "Mojito", disponible: true },
        { nombre: "Watermelon Ice", disponible: true },
        { nombre: "Kiwi Passion Fruit Guava", disponible: true },
        { nombre: "Lemon Tart", disponible: true },
        { nombre: "Strawberry Kiwi", disponible: true },
        { nombre: "Pineapple Coconut", disponible: true },
        { nombre: "Clear", disponible: true },
        { nombre: "Milk", disponible: true },
        { nombre: "Cherry Ice", disponible: true },
        { nombre: "Mango Peach Pineapple", disponible: true }
    ]},

    { id: 67, categoria: 'vapes', activo: true, orden: 66, agotado: true, nombre: "Rodman 9.1k", modelo: "9100 Puffs", precio: 45, img: "img/vapes/rodman_9k.webp", sabores: [
        { nombre: "Juicy Grape", disponible: true },
        { nombre: "Lush ice", disponible: true },
        { nombre: "Pineapple banana", disponible: true },
        { nombre: "Strawberry Passion", disponible: true },
        { nombre: "Acai berry", disponible: true },
        { nombre: "Blue razz", disponible: true }
    ]},

    { id: 68, categoria: 'vapes', activo: true, orden: 67, agotado: true, nombre: "Novo Bar AL9000", modelo: "9000 Puffs", precio: 37, img: "img/vapes/novo_bar_9k.webp", sabores: [
        { nombre: "Watermelon Ice", disponible: true },
        { nombre: "Blackberry Razz", disponible: true },
        { nombre: "Orange Peach", disponible: true },
        { nombre: "Honeydew Melon Mint", disponible: true },
        { nombre: "Polar Ice", disponible: true },
        { nombre: "Razz Banana", disponible: true },
        { nombre: "Straw Watermelon", disponible: true },
        { nombre: "Strawberry Kiwi", disponible: true }
    ]},

    { id: 69, categoria: 'vapes', activo: true, orden: 68, agotado: true, nombre: "Bugatti 9K", modelo: "9000 Puffs", precio: 45, img: "img/vapes/buggati_6k.webp", sabores: [
        { nombre: "Mint Ice", disponible: true },
        { nombre: "Black Ice", disponible: true },
        { nombre: "Coffee", disponible: true },
        { nombre: "Guava Ice", disponible: true },
        { nombre: "Peach Strawberry", disponible: true },
        { nombre: "Strawberry Banana", disponible: true },
        { nombre: "Lush Ice", disponible: true },
        { nombre: "Watermelon Peach", disponible: true },
        { nombre: "Strawberry Melon", disponible: true },
        { nombre: "Double Apple", disponible: true },
        { nombre: "Mango Peach", disponible: true }
    ]},

    { id: 70, categoria: 'vapes', activo: true, orden: 69, agotado: true, nombre: "Pillow Talk", modelo: "8500 Puffs", precio: 38, img: "img/vapes/pillow_talk_8.5k.webp", sabores: [
        { nombre: "Tango Mango", disponible: true },
        { nombre: "Toffee Nut", disponible: true },
        { nombre: "Peach Mango Pineapple", disponible: true },
        { nombre: "Sweet Mint", disponible: true },
        { nombre: "Strawnana", disponible: true },
        { nombre: "Pink Whip Cream", disponible: true }
    ]},

    { id: 71, categoria: 'vapes', activo: false, orden: 70, agotado: true, nombre: "Fuman Spirit 8K", modelo: "8000 Puffs", precio: 25, img: "img/vapes/fuman_spirit_8k.webp", sabores: [
        { nombre: "Wild Berries", disponible: true },
        { nombre: "Sweet Watermelon", disponible: true },
        { nombre: "Strawberry Mango Lime", disponible: true },
        { nombre: "Lemon Lime", disponible: true },
        { nombre: "Fresh Mint", disponible: true },
        { nombre: "Fruit Lollipops", disponible: true },
        { nombre: "Forest Strawberry", disponible: true },
        { nombre: "Cherry Lime", disponible: true },
        { nombre: "Blueberry Raspberry", disponible: true }
    ]},

    { id: 72, categoria: 'vapes', activo: true, orden: 71, agotado: true, nombre: "Ijoy Bar 8k", modelo: "8000 Puffs", precio: 32, img: "img/vapes/ijoy_ic_8k.webp", sabores: [
        { nombre: "Peach Blueberry", disponible: true },
        { nombre: "Pomelo Pear Grape", disponible: true },
        { nombre: "Peach Lemon", disponible: true },
        { nombre: "Blue Razz Ice", disponible: true },
        { nombre: "Sabores mixtos", disponible: true }
    ]},

    { id: 73, categoria: 'vapes', activo: true, orden: 72, agotado: true, nombre: "RifBar Astro 7.5K", modelo: "7500 Puffs", precio: 32, img: "img/vapes/rifbar_astro_7.5k.webp", sabores: [
        { nombre: "Mint Ice", disponible: true },
        { nombre: "Strazz", disponible: true },
        { nombre: "Double Apple", disponible: true },
        { nombre: "Malibu", disponible: true },
        { nombre: "Banana Ice", disponible: true },
        { nombre: "Lemonade", disponible: true },
        { nombre: "Mint Gum", disponible: true },
        { nombre: "Black Ice", disponible: true },
        { nombre: "Sunset", disponible: true },
        { nombre: "Triple Berry", disponible: true },
        { nombre: "Strawberry Mango", disponible: true },
        { nombre: "Blueberry Razz", disponible: true },
        { nombre: "Pineapple", disponible: true }
    ]},

    { id: 74, categoria: 'vapes', activo: true, orden: 73, agotado: true, nombre: "Lost Vape 7.5k", modelo: "7500 Puffs", precio: 25, img: "img/vapes/lost_vape_7.5k.webp", sabores: [
        { nombre: "Blue Mint", disponible: true },
        { nombre: "Watermelon Cream", disponible: true },
        { nombre: "Strawberry Kiwi", disponible: true },
        { nombre: "Blueberry Raspberry", disponible: true },
        { nombre: "Pineapple Peach", disponible: true },
        { nombre: "Triple Berries", disponible: true },
        { nombre: "Summer Peach", disponible: true },
        { nombre: "Pop", disponible: true },
        { nombre: "Peach Mix", disponible: true },
        { nombre: "Cherry Berries", disponible: true }
    ]},

    { id: 75, categoria: 'vapes', activo: false, orden: 74, agotado: false, nombre: "Tyson 2.0 7k", modelo: "7000 Puffs", precio: 40, img: "img/vapes/tyson_7k_2.0.webp", sabores: [
        { nombre: "Cherry Berry", disponible: true },
        { nombre: "Lush Lime", disponible: true },
        { nombre: "Pineapple Melon", disponible: true },
        { nombre: "Apple Peach", disponible: true },
        { nombre: "Watermelon Gummies", disponible: true },
        { nombre: "Strawberry Shortcake", disponible: true },
        { nombre: "Grape Razz", disponible: true },
        { nombre: "Frozen Grape", disponible: true },
        { nombre: "Strawberry Watermelon", disponible: true },
        { nombre: "Watermelon Bubblegum", disponible: true },
        { nombre: "Frozen Blueberry", disponible: true },
        { nombre: "Menthol", disponible: true },
        { nombre: "Coconut", disponible: true },
        { nombre: "Pineapple mangone", disponible: true }
    ]},

    { id: 76, categoria: 'vapes', activo: true, orden: 75, agotado: true, nombre: "Elf Ultra 7K", modelo: "7000 Puffs", precio: 20, img: "img/vapes/elf_ultra_7k.webp", sabores: [
        { nombre: "Mixed Berry", disponible: true },
        { nombre: "Pineapple Strawnana", disponible: true },
        { nombre: "Tropical Rainbow Blast", disponible: true },
        { nombre: "Rainbow Candy", disponible: true },
        { nombre: "Strazz", disponible: true },
        { nombre: "Triple Berry Ice", disponible: true },
        { nombre: "Watermelon Cantaloupe Honeydew", disponible: true },
        { nombre: "Black Ice", disponible: true },
        { nombre: "Pineapple Coconut", disponible: true },
        { nombre: "Lemon Mint", disponible: true },
        { nombre: "Strawberry Ice Cream", disponible: true },
        { nombre: "Peach Ice", disponible: true },
        { nombre: "Watermelon Bubblegum", disponible: true }
    ]},

    { id: 77, categoria: 'vapes', activo: true, orden: 76, agotado: false, nombre: "Death Row 7000", modelo: "7000 Puffs", precio: 25, img: "img/vapes/death_row_7k.webp", sabores: [
        { nombre: "Apple Ice", disponible: true },
        { nombre: "Banana Ice", disponible: true },
        { nombre: "Black Ice", disponible: true },
        { nombre: "Blue Berry Mint", disponible: true },
        { nombre: "Blue Razz", disponible: true },
        { nombre: "Candy", disponible: true },
        { nombre: "Clear", disponible: true },
        { nombre: "Cherry Ice", disponible: true },
        { nombre: "Fruit Punch", disponible: true },
        { nombre: "Luscious Watermelon", disponible: true },
        { nombre: "Mango Lychee", disponible: true },
        { nombre: "Mint", disponible: true },
        { nombre: "Mixed Berry", disponible: true },
        { nombre: "Mixed Fruit", disponible: true },
        { nombre: "Peach Grape", disponible: true },
        { nombre: "Peach Ice", disponible: true },
        { nombre: "Pine Apple Jam", disponible: true },
        { nombre: "Rainbow Pop", disponible: true },
        { nombre: "Strawberry Watermelon", disponible: true },
        { nombre: "Tabacco", disponible: true }
    ]},

    { id: 78, categoria: 'vapes', activo: false, orden: 77, agotado: false, nombre: "Frozeen 7K", modelo: "7000 Puffs", precio: 20, img: "img/vapes/frozeen_7k.webp", sabores: [
        { nombre: "Lush Ice", disponible: true },
        { nombre: "Red Apple", disponible: true },
        { nombre: "Strawberry Banana", disponible: true },
        { nombre: "Rainbow Candy", disponible: true },
        { nombre: "Strawberry Kiwi", disponible: true },
        { nombre: "Strawberry Watermelon", disponible: true },
        { nombre: "Watermelon Bubblegum", disponible: true },
        { nombre: "Sour Apple", disponible: true },
        { nombre: "Clear", disponible: true }
    ]},

    { id: 79, categoria: 'vapes', activo: true, orden: 78, agotado: false, nombre: "EB Design TE6000", modelo: "6000 Puffs", precio: 14, img: "img/vapes/ebdesing_te_6k.webp", sabores: [
        { nombre: "Ice Mint", disponible: true },
        { nombre: "Juicy Peach", disponible: true },
        { nombre: "Key West", disponible: true },
        { nombre: "Lemon Drop", disponible: true },
        { nombre: "Strawberry Ice", disponible: true },
        { nombre: "Watermelon Ice", disponible: true },
        { nombre: "Apple Peach", disponible: true },
        { nombre: "Autum", disponible: true },
        { nombre: "Blue Razz Ice", disponible: true },
        { nombre: "Clear", disponible: true },
        { nombre: "Hawaii Punch", disponible: true }
    ]},

    { id: 80, categoria: 'vapes', activo: true, orden: 79, agotado: true, nombre: "Fire XL 6K", modelo: "6000 Puffs", precio: 15, img: "img/vapes/fire_XL_6k.webp", sabores: [
        { nombre: "Juice Orange", disponible: true },
        { nombre: "Green Apple", disponible: true },
        { nombre: "Soul Mint", disponible: true }
    ]},

    { id: 81, categoria: 'vapes', activo: true, orden: 80, agotado: true, nombre: "Core 6k", modelo: "6000 Puffs", precio: 45, img: "img/vapes/core_6k.webp", sabores: [
        { nombre: "Strawberry Raspberry Cherry Ice", disponible: true },
        { nombre: "Strawberry Bubblegum", disponible: true },
        { nombre: "Pacific Cooler", disponible: true },
        { nombre: "Mint Berry", disponible: true },
        { nombre: "Summer Drink", disponible: true },
        { nombre: "Fabilicious", disponible: true },
        { nombre: "Peach Strawberry", disponible: true },
        { nombre: "Mexican Mango", disponible: true },
        { nombre: "Kiwi Dragon Berry Ice", disponible: true },
        { nombre: "Blue Razz Pomo", disponible: true },
        { nombre: "Strawberry Mint", disponible: true },
        { nombre: "Strawberry Kiwi", disponible: true }
    ]},

    { id: 82, categoria: 'vapes', activo: true, orden: 81, agotado: true, nombre: "Caliburn GK3 6K", modelo: "6000 Puffs", precio: 25, img: "img/vapes/calibur_6k.webp", sabores: [
        { nombre: "Grape Ice", disponible: true },
        { nombre: "Miami Mint", disponible: true },
        { nombre: "Double Apple", disponible: true },
        { nombre: "Dragon Fruit Berry", disponible: true },
        { nombre: "Strawberry Kiwi", disponible: true },
        { nombre: "Mango Honeydew", disponible: true },
        { nombre: "White Gummy", disponible: true },
        { nombre: "Blue Razz", disponible: true },
        { nombre: "Peach Watermelon", disponible: true },
        { nombre: "Mixed Berries", disponible: true },
        { nombre: "Crazy Berry", disponible: true }
    ]},

    { id: 83, categoria: 'vapes', activo: true, orden: 82, agotado: true, nombre: "Novo Bar AL6000", modelo: "6000 Puffs", precio: 25, img: "img/vapes/novo_bar_6k.webp", sabores: [
        { nombre: "Cranberry Grape", disponible: true },
        { nombre: "Passion Fruit Lemonade", disponible: true },
        { nombre: "Cherry Cola", disponible: true }
    ]},

    { id: 84, categoria: 'vapes', activo: false, orden: 83, agotado: true, nombre: "Fly Jumbo 5K", modelo: "5000 Puffs", precio: 40, img: "img/vapes/Fly_jumbo_5k.webp", sabores: [
        { nombre: "Mixed Berries", disponible: true },
        { nombre: "Lush Ice", disponible: true },
        { nombre: "Blueberry Ice", disponible: true },
        { nombre: "Coconut Ice", disponible: true },
        { nombre: "Grape Ice", disponible: true },
        { nombre: "Peach Ice", disponible: true },
        { nombre: "Strawberry Watermelon Bubblegum", disponible: true },
        { nombre: "Cinnamon Mint", disponible: true },
        { nombre: "Mango Peach Watermelon", disponible: true }
    ]},

    { id: 85, categoria: 'vapes', activo: true, orden: 84, agotado: false, nombre: "Death Row 5K", modelo: "5000 Puffs", precio: 25, img: "img/vapes/death_row_5k.webp", sabores: [
        { nombre: "Blue Razz", disponible: true },
        { nombre: "Mango Grape", disponible: true },
        { nombre: "Cherry Ice", disponible: true },
        { nombre: "Mint", disponible: true },
        { nombre: "Tobacco", disponible: true },
        { nombre: "Ice Cola", disponible: true },
        { nombre: "Strawberry Slush", disponible: true },
        { nombre: "Clear", disponible: true },
        { nombre: "Kiwi Strawberry", disponible: true },
        { nombre: "Tangerine Bomb", disponible: true },
        { nombre: "Blueberry Mint", disponible: true },
        { nombre: "Apple Watermelon", disponible: true },
        { nombre: "Rainbow Pop", disponible: true },
        { nombre: "Strawberry Banana", disponible: true },
        { nombre: "Strawberry Peach", disponible: true },
        { nombre: "Candy", disponible: true },
        { nombre: "Strawberry Melon", disponible: true },
        { nombre: "Peach Grape", disponible: true },
        { nombre: "Mango Peach Watermelon", disponible: true },
        { nombre: "Honeydew Pineapple", disponible: true },
        { nombre: "Wild Berries", disponible: true },
        { nombre: "Black Ice", disponible: true },
        { nombre: "Lush Ice", disponible: true }
    ]},

    { id: 86, categoria: 'vapes', activo: false, orden: 85, agotado: true, nombre: "Flask 4999", modelo: "5000 Puffs", precio: 30, img: "img/vapes/flask_5k.webp", sabores: [
        { nombre: "Rainbow Burst", disponible: true },
        { nombre: "Espresso Coffee", disponible: true },
        { nombre: "Energy Drink", disponible: true },
        { nombre: "Frozen Apple Berry", disponible: true },
        { nombre: "Blueberry Ice", disponible: true },
        { nombre: "Vodka", disponible: true },
        { nombre: "Strawberry Watermelon Ice", disponible: true },
        { nombre: "Gummy Ice", disponible: true },
        { nombre: "Sabores Mixtos", disponible: true }
    ]},

    { id: 87, categoria: 'vapes', activo: true, orden: 86, agotado: false, nombre: "NDKMAX 4.5k", modelo: "4500 Puffs", precio: 13, img: "img/vapes/ndk_max_4.5k.jpeg", sabores: [
        { nombre: "Cherry Lemon", disponible: true },
        { nombre: "Sour Apple", disponible: true },
        { nombre: "Peach Mango", disponible: true },
        { nombre: "Grape", disponible: true },
        { nombre: "Guava Berries", disponible: true },
        { nombre: "Artic", disponible: true },
        { nombre: "Blue Lemium", disponible: true }
    ]},
    { id: 9001, categoria: 'vapes', activo: true, orden: 9001, agotado: false, nombre: "Producto Desechable QA v002", modelo: "QA", precio: 1, img: "img/iconos/wakavapes_icono.webp", sabores: [
        { nombre: "QA Test", disponible: true }
    ]},
];
