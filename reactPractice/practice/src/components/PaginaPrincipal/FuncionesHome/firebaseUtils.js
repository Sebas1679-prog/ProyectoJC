import { db, storage } from '../../../firebaseConfig'; 

import { 
    collection, 
    addDoc, 
    serverTimestamp, 
    getDocs, 
    where,
    orderBy, 
    query,
    doc, 
    updateDoc, 
    deleteDoc 
} from 'firebase/firestore'; 

import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage'; 

const getUserId = () => {
    return "usuario_prueba_123"; 
};


// 1. Sube la imagen a Firebase Storage y devuelve su URL.
export async function uploadGameImage(imageFile, userId) {
    if (!imageFile) return null;

    const storageRef = ref(
        storage, 
        `portadas/${userId}/${Date.now()}_${imageFile.name}`
    );

    const snapshot = await uploadBytes(storageRef, imageFile);
    
    const imageUrl = await getDownloadURL(snapshot.ref);
    
    return imageUrl;
}


// 2. Guarda los datos del juego en Firestore.
export async function saveGameData(gameData) {
    const userId = getUserId(); 
    
    const gameDoc = {
        ...gameData,
        userId: userId, 
        createdAt: serverTimestamp(),
        status: 'Pendiente', 
        score: 0,
        hoursPlayed: 0, 
    };

    try {
        const docRef = await addDoc(collection(db, "juegos"), gameDoc);
        console.log("Documento escrito con ID: ", docRef.id);
        return docRef.id;
    } catch (e) {
        console.error("Error al añadir documento: ", e);
        throw new Error("No se pudo guardar el juego en Firestore.");
    }
}


// 3. Obtiene todos los juegos de Firestore.
export async function getGames() {
    try {
        const q = query(collection(db, "juegos"), orderBy("name", "asc"));
        const querySnapshot = await getDocs(q);
        const games = [];
        querySnapshot.forEach((doc) => {
            games.push({ id: doc.id, ...doc.data() });
        });
        return games;
    } catch (e) {
        console.error("Error al obtener los juegos:", e);
        throw new Error("No se pudo cargar la biblioteca de juegos.");
    }
}


// 4. Actualiza campos específicos de un juego existente en Firestore.
export const updateGameData = async (gameId, updatedData) => {
    if (!gameId) {
        console.error("Error: Se requiere gameId para actualizar.");
        return;
    }

    try {
        const gameRef = doc(db, "juegos", gameId); 
        await updateDoc(gameRef, updatedData);
        console.log("Documento actualizado con éxito! ID:", gameId, "Datos:", updatedData);

    } catch (error) {
        console.error("Error al actualizar el documento:", error);
        throw new Error("No se pudo actualizar el juego en Firestore.");
    }
};


//5. Elimina un juego (documento y su imagen de Storage)
export const deleteGame = async (gameId, imageUrl) => {
    if (!gameId) throw new Error("Se requiere gameId para eliminar.");

    try {
        if (imageUrl && imageUrl.includes('firebasestorage')) {
            try {
                const fileRef = ref(storage, imageUrl);
                await deleteObject(fileRef);
                console.log("Imagen de Storage eliminada con éxito.");
            } catch (e) {
                console.warn("Advertencia: No se pudo eliminar la imagen de Storage.", e);
            }
        }

        const gameDocRef = doc(db, "juegos", gameId);
        await deleteDoc(gameDocRef);
        console.log("Documento de juego eliminado con ID:", gameId);
        return true;

    } catch (error) {
        console.error("Error al eliminar el juego:", error);
        throw new Error("Ocurrió un error al intentar eliminar el juego de Firestore.");
    }
};


// ✅ 6. Guardar una reseña
export const saveReview = async (gameId, reviewData) => {
    if (!gameId) throw new Error("No se proporcionó ID del juego.");
    try {
        const reviewRef = collection(db, "reseñas");
        await addDoc(reviewRef, {
        ...reviewData,
        gameId,
        createdAt: serverTimestamp(),
        });
        console.log("✅ Reseña guardada correctamente");
    } catch (error) {
        console.error("Error al guardar reseña:", error);
        throw new Error("No se pudo guardar la reseña.");
    }
};


// 🆕 7. Obtener reseñas de un juego específico
export const getReviews = async (gameId) => {
    try {
        const q = query(collection(db, "reseñas"), where("gameId", "==", gameId));
        const snapshot = await getDocs(q);
        const reviews = [];
        snapshot.forEach((doc) => {
        reviews.push({ id: doc.id, ...doc.data() });
        });
        return reviews.sort(
        (a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0)
        );
    } catch (error) {
        console.error("Error al obtener reseñas:", error);
        throw new Error("No se pudieron cargar las reseñas.");
    }
};
