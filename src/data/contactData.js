export const contactsList = [
    {
        id: 1,
        nombre: "Juan Pérez",
        ultimaConexion: "10:45 min",
        mensajesSinVer: 2,
        telefono: "+54 9 11 1234-5678",
        info: "Disponible / En la facultad 📚",
        mail: "juan.perez@email.com",
        messages: [
            { id: 1, sendByMe: false, content: "hola!" },
            { id: 2, sendByMe: true, content: "Todo bien!" },
            { id: 3, sendByMe: false, content: "¿Te enteraste de lo que pasó en la facu?" },
            { id: 4, sendByMe: true, content: "No, ¿qué pasó? Contame." },
            { id: 5, sendByMe: false, content: "Cambiaron la fecha del examen para la semana que viene." },
            { id: 6, sendByMe: true, content: "¡Uh, menos mal que me avisaste! Me pongo a estudiar ya." }
        ]
    },
    {
        id: 2,
        nombre: "María Gómez",
        ultimaConexion: "Ayer",
        mensajesSinVer: 0,
        telefono: "+54 9 11 8765-4321",
        info: "Ocupada 🤫",
        mail: "maria.gomez@email.com",
        messages: [
            { id: 1, sendByMe: false, content: "¿Venís?" },
            { id: 2, sendByMe: true, content: "Sí, ya estoy saliendo para allá." },
            { id: 3, sendByMe: false, content: "Dale, genial. Traé algo para tomar si podés." },
            { id: 4, sendByMe: true, content: "Dale, compro unas gaseosas en el camino." },
            { id: 5, sendByMe: false, content: "Buenísimo, te esperamos acá con los chicos." }
        ]
    },
    {
        id: 3,
        nombre: "Carlos Ruiz",
        ultimaConexion: "En línea",
        mensajesSinVer: 5,
        telefono: "+54 9 11 5555-9988",
        info: "Solo llamadas de emergencia ⚽",
        mail: "carlos.ruiz@email.com",
        messages: [
            { id: 1, sendByMe: false, content: "Che, ¿viste el partido?" },
            { id: 2, sendByMe: true, content: "¡Sí, un partidazo!" },
            { id: 3, sendByMe: false, content: "Hacía un montón que no jugábamos así de bien." },
            { id: 4, sendByMe: true, content: "Totalmente, el segundo gol fue una locura." },
            { id: 5, sendByMe: false, content: "Olvidate, casi rompe el arco. ¿Nos juntamos a ver el próximo?" },
            { id: 6, sendByMe: true, content: "De una, arreglamos para el miércoles." }
        ]
    },
    {
        id: 4,
        nombre: "Lucía Fernández",
        ultimaConexion: "hace 2 horas",
        mensajesSinVer: 1,
        telefono: "+54 9 11 4433-2211",
        info: "En modo concentración 🎧",
        mail: "lucia.fernandez@email.com",
        messages: [
            { id: 1, sendByMe: false, content: "Hola, te dejé los apuntes de la clase." },
            { id: 2, sendByMe: true, content: "¡Muchas gracias, Lu! Me salvaste la vida." },
            { id: 3, sendByMe: false, content: "Jaja de nada, fijate si entendés la letra de la página 3." },
            { id: 4, sendByMe: true, content: "A ver... sí, se entiende perfecto, te pasaste." },
            { id: 5, sendByMe: false, content: "Cualquier duda que te quede avisame y lo vemos." }
        ]
    }
];