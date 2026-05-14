class ItemsAzul extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
    }

    connectedCallback() {
        this.shadowRoot.setHTMLUnsafe(/* html */`
            <style>
                :host {
                    display: block;
                    --item-bg:       #0d2a63;
                    --item-bg-hover: #1f4bb5;
                    --item-color:    white;
                    --item-padding:  12px;
                    --item-border:   rgba(255, 255, 255, 0.3);
                }

                .itemazul {
                    background-color: var(--item-bg);
                    color:            var(--item-color);
                    padding:          var(--item-padding);
                    border-bottom:    1px solid var(--item-border);
                    transition:       background-color 0.3s;
                    cursor:           pointer;
                }

                .itemazul:hover {
                    background-color: var(--item-bg-hover);
                }

                ::slotted(p) {
                    margin: 0;
                }
            </style>

            <div class="itemazul" part="item">
                <slot>Ítem</slot>
                <span part="arrow">➜</span>
            </div>
        `);
    }
}

customElements.define("items-azul", ItemsAzul);