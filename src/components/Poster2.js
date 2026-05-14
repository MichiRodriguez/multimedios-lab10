class Poster2 extends HTMLElement {
    connectedCallback() {
        this.setHTMLUnsafe(/* html */`
            <style>
                @scope {
                    .poster2 {
                        width: 320px;
                        margin: 40px 0;
                        background-color: #f4c542;
                        padding: 20px;
                        text-align: center;
                        border-radius: 10px;
                        animation: mover 3s alternate infinite;
                    }
                    .bloques {
                        margin-bottom: 15px;
                    }
                    .bloque {
                        display: inline-block;
                        padding: 5px 10px;
                        margin: 3px;
                        font-weight: bold;
                    }
                    .azul   { background-color: #00aaff; color: white; }
                    .blanco { background-color: white;   color: black; }
                    .morado { background-color: purple;  color: white; }

                    .mensaje {
                        margin: 15px 0;
                        font-weight: bold;
                    }
                    .texto-qr {
                        font-size: 12px;
                        margin-top: 10px;
                    }
                    .qr img {
                        width: 120px;
                        margin: 10px 0;
                    }
                    .personas img {
                        width: 100%;
                        height: auto;
                        margin-top: 15px;
                        border-radius: 5px;
                    }
                }
            </style>
            <div class="poster2">
                <div class="bloques">
                    <div class="bloque azul">LA SEDE</div>
                    <div class="bloque blanco">TE</div>
                    <div class="bloque morado">ACOMPAÑA</div>
                </div>

                <div class="mensaje">
                    El respeto no se negocia<br>
                    ¡Pará ya de acosar!
                </div>

                <div class="texto-qr">
                    Si necesitas ayuda,<br>
                    escanea este QR
                </div>

                <div class="qr">
                    <img src="qr.png" alt="QR">
                </div>

                <div class="personas">
                    <img src="stop.png" alt="Personas">
                </div>
            </div>
        `);
    }
}

customElements.define("poster-2", Poster2);