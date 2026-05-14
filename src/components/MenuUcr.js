class MenuUcr extends HTMLElement {
    connectedCallback() {
        this.setHTMLUnsafe(/* html */`
            <style>
                @scope {
                    .contenedor {
                        width: 320px;
                        margin-top: 40px;
                        border-radius: 8px;
                        overflow: hidden;
                    }
                    .itemblanco {
                        background-color: white;
                        text-align: center;
                        padding: 10px;
                        font-weight: bold;
                    }
                }
            </style>
            <div class="contenedor">
                <items-azul label="Aulas 5, 6, 7"></items-azul>
                <items-azul label="Apoyo Informático"></items-azul>
                <items-azul label="Servidores"></items-azul>
                <items-azul label="Laboratorio 1 y 2"></items-azul>
                <items-azul label="Coordinación Informática Empresarial"></items-azul>
                <div class="itemblanco">
                    <p>UCR</p>
                </div>
            </div>
        `);
    }
}

customElements.define("menu-ucr", MenuUcr);