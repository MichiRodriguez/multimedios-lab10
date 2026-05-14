class ItemsAzul extends HTMLElement {
    connectedCallback() {
        const label = this.getAttribute("label") ?? "";

        this.setHTMLUnsafe(/* html */`
            <style>
                @scope {
                    .itemazul {
                        background-color: #0d2a63;
                        color: white;
                        padding: 12px;
                        border-bottom: 1px solid rgba(255,255,255,0.3);
                        transition: background-color 0.3s;
                        cursor: pointer;
                    }
                    .itemazul:hover {
                        background-color: #1f4bb5;
                    }
                }
            </style>
            <div class="itemazul">
                <p>${label} ➜</p>
            </div>
        `);
    }
}

customElements.define("items-azul", ItemsAzul);