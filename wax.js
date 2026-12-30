// cotizar: true  -> muestra "COTIZAR PRECIO" y NO se vende al precio
// cotizar: false -> se muestra y se vende al precio, igual que los vapes
const listaProductosWax = [
    // ==================================================================================
    // ================================== SECCIÓN WAX ===================================
    // ==================================================================================
    
    // ========== PRODUCTOS WAX ACTIVOS ==========
    { id: 88, categoria: 'wax', activo: true, orden: 87, agotado: false, cotizar: false, nombre: "Paqueterías", modelo: "Coste de Envío", precio: 400, img: "img/vapes/paqueteria.jpeg", sabores: [] },
    { id: 89, categoria: 'wax', activo: true, orden: 88, agotado: false, cotizar: false, nombre: "Ace Ultra 2G", modelo: "2 Gramos", precio: 250, img: "img/wax/ace_ultra_2g.jpeg", sabores: [] },
    { id: 90, categoria: 'wax', activo: true, orden: 89, agotado: false, cotizar: false, nombre: "Ace Ultra X Packman 2G", modelo: "2 Gramos", precio: 250, img: "img/wax/ace_ultra_x_packman_2g.jpeg", sabores: [] },
    { id: 91, categoria: 'wax', activo: false, orden: 90, agotado: false, cotizar: false, nombre: "Cookies 2G", modelo: "2 Gramos", precio: 250, img: "img/wax/cookies_2g.jpeg", sabores: [] },
    { id: 92, categoria: 'wax', activo: true, orden: 91, agotado: false, cotizar: false, nombre: "Luigi 2G", modelo: "2 Gramos", precio: 250, img: "img/wax/luigi_2g.jpeg", sabores: [] },
    { id: 93, categoria: 'wax', activo: true, orden: 92, agotado: true, cotizar: false, nombre: "Packman 2G", modelo: "2 Gramos", precio: 250, img: "img/wax/packman_2g.jpeg", sabores: [] },
    { id: 94, categoria: 'wax', activo: false, orden: 93, agotado: false, cotizar: false, nombre: "Pack woods 2G", modelo: "2 Gramos", precio: 250, img: "img/wax/packwoods_2g.jpeg", sabores: [] },
    { id: 95, categoria: 'wax', activo: true, orden: 94, agotado: false, cotizar: false, nombre: "Big Chief", modelo: "2 Gramos", precio: 250, img: "img/wax/bigchief.webp", sabores: [] },
    { id: 96, categoria: 'wax', activo: true, orden: 95, agotado: false, cotizar: false, nombre: "Muhameds 3.5g", modelo: "3 Gramos", precio: 250, img: "img/wax/muhameds.webp", sabores: [] },
    { id: 97, categoria: 'wax', activo: true, orden: 96, agotado: false, cotizar: false, nombre: "Muhameds X Cookies", modelo: "2 Gramos", precio: 250, img: "img/wax/cookies_x_muhameds.webp", sabores: [] },
    { id: 98, categoria: 'wax', activo: false, orden: 97, agotado: false, cotizar: false, nombre: "Rick and Morty 2G", modelo: "2 Gramos", precio: 250, img: "img/wax/rick_and_morty.webp", sabores: [] },

        // ========== PRODUCTOS WAX NUEVOS ==========
    { id: 99, categoria: 'wax', activo: true, orden: 98, agotado: false, cotizar: false, nombre: "Escobars P&J 3G", modelo: "3 Gramos", precio: 150, img: "img/wax/escobars_p&j_3g.jpeg", sabores: [] },
    { id: 100, categoria: 'wax', activo: false, orden: 99, agotado: false, cotizar: false, nombre: "Luigi + Pre 2G", modelo: "2 Gramos", precio: 250, img: "img/wax/luigi_pre_2g.jpeg", sabores: [] },
    { id: 101, categoria: 'wax', activo: true, orden: 100, agotado: false, cotizar: false, nombre: "Cookies 1G", modelo: "1 Gramo", precio: 150, img: "img/wax/cookies_1g.jpeg", sabores: [] },
    { id: 102, categoria: 'wax', activo: true, orden: 101, agotado: false, cotizar: false, nombre: "Ace Ultra Rose 2G", modelo: "2 Gramos", precio: 250, img: "img/wax/ace_ultra_rose_2g.jpeg", sabores: [] },
    { id: 103, categoria: 'wax', activo: true, orden: 102, agotado: false, cotizar: false, nombre: "420 Turbo 12G", modelo: "12 Gramos", precio: 300, img: "img/wax/420_turbo_12g.jpeg", sabores: [] },
    { id: 104, categoria: 'wax', activo: true, orden: 103, agotado: false, cotizar: true, nombre: "Backpack Boyz X Runtz", modelo: "COTIZAR", precio: 250, img: "img/wax/backpack_x_runtz.jpeg", sabores: [] },
    { id: 105, categoria: 'wax', activo: true, orden: 104, agotado: false, cotizar: false, nombre: "Snooze Pillows 2G", modelo: "2 Gramos", precio: 250, img: "img/wax/snooze_pillows_2g.jpeg", sabores: [] },
    { id: 106, categoria: 'wax', activo: true, orden: 105, agotado: false, cotizar: false, nombre: "Push 2G", modelo: "2 Gramos", precio: 250, img: "img/wax/push_2g.jpeg", sabores: [] },
    { id: 107, categoria: 'wax', activo: true, orden: 106, agotado: false, cotizar: false, nombre: "Big Ripper 2G", modelo: "2 Gramos", precio: 250, img: "img/wax/big_ripper_2g.jpeg", sabores: [] },
    { id: 108, categoria: 'wax', activo: true, orden: 107, agotado: false, cotizar: false, nombre: "Whole Melt 2G", modelo: "2 Gramos", precio: 250, img: "img/wax/whole_melt_2g.jpeg", sabores: [] },
    { id: 109, categoria: 'wax', activo: true, orden: 108, agotado: false, cotizar: false, nombre: "Lebowski 2G", modelo: "2 Gramos", precio: 250, img: "img/wax/lebowski_2g.jpeg", sabores: [] },
    { id: 110, categoria: 'wax', activo: true, orden: 109, agotado: false, cotizar: false, nombre: "Pulse 5G", modelo: "5 Gramos", precio: 250, img: "img/wax/pulse_5g.jpeg", sabores: [] },
    { id: 111, categoria: 'wax', activo: true, orden: 110, agotado: false, cotizar: false, nombre: "Waka Monster 5G", modelo: "5 Gramos", precio: 275, img: "img/wax/waka_monster_5g.jpeg", sabores: [] }
];