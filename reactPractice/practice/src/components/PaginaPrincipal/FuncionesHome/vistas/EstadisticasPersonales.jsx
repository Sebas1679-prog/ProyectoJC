import React from "react";
import "./EstadisticasPersonales.css";

function EstadisticasPersonales() {
  return (
    <div className="vista-estadisticas">
      <div className="perfil-header">
        <div className="perfil-imagen">
          <img src="https://preview.redd.it/miyabi-pfp-hd-v0-q2ndthukphye1.png?auto=webp&s=1b4b02c4827a22460e734818695899ad1c93697d" alt="Foto de Alex" />
        </div>

        <div className="perfil-info">
          <h2 className="nombre">Alex (Sebas)</h2>
          <p className="nickname">⚡ Alias: <strong>“Alex”</strong></p>
          <p className="descripcion">
            Gamer apasionado del universo digital 🎮 — explorador de mundos, coleccionista de personajes
            y experto en títulos de acción, estrategia y aventura.
          </p>
        </div>
      </div>

      <div className="seccion">
        <h3>🎮 Juegos Favoritos</h3>
        <div className="juegos-favoritos">
          <div className="juego-card">
            <img src="https://image.api.playstation.com/vulcan/ap/rnd/202508/2602/30935168a0f21b6710dc2bd7bb37c23ed937fb9fa747d84c.png" alt="Genshin Impact" />
            <p>Genshin Impact</p>
          </div>
          <div className="juego-card">
            <img src="https://image.api.playstation.com/vulcan/ap/rnd/202308/1103/8c3ce3611a4bb187418bb5e24924a055ba33d3046a7aaacb.png" alt="Honkai Star Rail" />
            <p>Honkai: Star Rail</p>
          </div>
          <div className="juego-card">
            <img src="https://fastcdn.hoyoverse.com/content-v2/plat/124392/3ba9a74bbed3272ff0a14e861e1e8418_8660564063196114626.png" alt="Zenless Zone Zero" />
            <p>Zenless Zone Zero</p>
          </div>
          <div className="juego-card">
            <img src="https://store-images.s-microsoft.com/image/apps.46998.63381296256995371.e2f132e0-76e5-4e3e-b878-7731b5ee63c0.9b0aceef-dc7b-40fc-8d29-6b8992c06fd3" alt="War Thunder" />
            <p>War Thunder</p>
          </div>
        </div>
      </div>
      
      <div className="seccion">
        <h3>🏆 Logros & Experiencia</h3>
        <ul className="logros-lista">
          <li>🔥 Experto en exploración y combate multijugador</li>
          <li>💥 Participante de BlitzCup 2022</li>
          <li>🕹️ Nivel de dedicación: Vicioso máximo</li>
          <li>⚙️ Dominio técnico en sistemas, soporte y diseño</li>
        </ul>
      </div>
    </div>
  );
}

export default EstadisticasPersonales;
