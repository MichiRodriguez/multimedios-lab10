class Poster2 extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
    }

    connectedCallback() {
        this.shadowRoot.setHTMLUnsafe(/* html */`
            <style>
                :host {
                    display: block;
                    --poster-width:       320px;
                    --poster-margin:      40px 0;
                    --poster-bg:          #f4c542;
                    --poster-padding:     20px;
                    --poster-radius:      10px;
                    --color-azul:         #00aaff;
                    --color-blanco:       white;
                    --color-morado:       purple;
                    --animation-duration: 3s;
                }

                @keyframes mover {
                    0%, 100% { transform: translate(0); }
                    50%      { transform: translate(20px); }
                }

                .poster2 {
                    width:            var(--poster-width);
                    margin:           var(--poster-margin);
                    background-color: var(--poster-bg);
                    padding:          var(--poster-padding);
                    text-align:       center;
                    border-radius:    var(--poster-radius);
                    animation:        mover var(--animation-duration) alternate infinite;
                }

                .bloques { margin-bottom: 15px; }

                .bloque {
                    display:     inline-block;
                    padding:     5px 10px;
                    margin:      3px;
                    font-weight: bold;
                }

                .azul   { background-color: var(--color-azul);   color: white; }
                .blanco { background-color: var(--color-blanco);  color: black; }
                .morado { background-color: var(--color-morado);  color: white; }

                .mensaje {
                    margin:      15px 0;
                    font-weight: bold;
                }

                .texto-qr {
                    font-size:  12px;
                    margin-top: 10px;
                }

                .qr img {
                    width:  120px;
                    margin: 10px 0;
                }

                .personas img {
                    width:         100%;
                    height:        auto;
                    margin-top:    15px;
                    border-radius: 5px;
                }

                ::slotted(img) {
                    border-radius: 5px;
                }
            </style>

            <div class="poster2" part="poster">
                <div class="bloques" part="bloques">
                    <slot name="bloques">
                        <div class="bloque azul">LA SEDE</div>
                        <div class="bloque blanco">TE</div>
                        <div class="bloque morado">ACOMPAÑA</div>
                    </slot>
                </div>
                <div class="mensaje" part="mensaje">
                    <slot name="mensaje">
                        El respeto no se negocia<br>
                        ¡Pará ya de acosar!
                    </slot>
                </div>
                <div class="texto-qr" part="texto-qr">
                    <slot name="texto-qr">
                        Si necesitas ayuda,<br>
                        escanea este QR
                    </slot>
                </div>
                <div class="qr" part="qr">
                    <slot name="qr">
                        <img src="qr.png" alt="QR">
                    </slot>
                </div>
                <div class="personas" part="personas">
                    <slot name="personas">
                        <img src="stop.png" alt="Personas">
                    </slot>
                </div>
            </div>
        `);
    }
}

customElements.define("poster-2", Poster2);