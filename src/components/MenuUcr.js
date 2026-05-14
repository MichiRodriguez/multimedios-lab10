class MenuUcr extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
    }

    connectedCallback() {
        this.shadowRoot.setHTMLUnsafe(/* html */`
            <style>
                :host {
                    display: block;
                    --menu-width:      320px;
                    --menu-margin-top: 40px;
                    --menu-radius:     8px;
                    --footer-bg:       white;
                    --footer-color:    black;
                    --footer-padding:  10px;
                }

                .contenedor {
                    width:         var(--menu-width);
                    margin-top:    var(--menu-margin-top);
                    border-radius: var(--menu-radius);
                    overflow:      hidden;
                }

                .itemblanco {
                    background-color: var(--footer-bg);
                    color:            var(--footer-color);
                    text-align:       center;
                    padding:          var(--footer-padding);
                    font-weight:      bold;
                }
            </style>

            <div class="contenedor" part="contenedor">
                <slot></slot>
                <div class="itemblanco" part="footer">
                    <slot name="logo">UCR</slot>
                </div>
            </div>
        `);
    }
}

customElements.define("menu-ucr", MenuUcr);